/** @jest-environment node */
import { POST } from '@/app/api/submit-website/route';

const valid = {
  name: 'Example',
  url: 'https://example.com',
  hackerTxtUrl: 'https://example.com/hacker.txt',
  description: 'An example',
  contactName: 'Sam',
  contactEmail: 'sam@example.com',
};
const send = (body: unknown, ip = String(Math.random())) =>
  POST(
    new Request('http://localhost/api/submit-website', {
      method: 'POST',
      headers: { 'x-real-ip': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );
const webhook = jest.fn();

beforeEach(() => {
  process.env.DISCORD_WEBHOOK_URL = 'https://webhook.invalid';
  webhook.mockReset().mockResolvedValue({ ok: true });
  global.fetch = webhook;
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  delete process.env.DISCORD_WEBHOOK_URL;
  jest.restoreAllMocks();
});

it('forwards a valid submission', async () => {
  expect((await send(valid)).status).toBe(200);
  const { embeds } = JSON.parse(webhook.mock.calls[0][1].body);
  expect(embeds[0].fields.map((f: { value: string }) => f.value)).toContain(
    'https://example.com/hacker.txt',
  );
});

it.each([
  ['malformed JSON', '{bad'],
  ['null', null],
  ['a missing field', { ...valid, name: undefined }],
  ['a blank field', { ...valid, name: '  ' }],
  ['a non-text field', { ...valid, description: { a: 1 } }],
  ['a script URL', { ...valid, url: 'javascript:alert(1)' }],
  ['an invalid email', { ...valid, contactEmail: 'nope' }],
  ['a filled hidden field', { ...valid, leaveBlank: 'spam' }],
  ['text Discord would refuse', { ...valid, description: 'x'.repeat(1025) }],
])('rejects %s as a client error', async (_, body) => {
  const response = await send(body);
  expect(response.status).toBe(400);
  expect((await response.json()).error).toBeTruthy();
  expect(webhook).not.toHaveBeenCalled();
});

it('reports delivery failures and missing configuration as server errors', async () => {
  webhook.mockResolvedValue({ ok: false });
  expect((await send(valid)).status).toBe(500);
  delete process.env.DISCORD_WEBHOOK_URL;
  expect((await send(valid)).status).toBe(500);
});

it('limits repeated submissions per sender and recovers after an hour', async () => {
  const now = jest.spyOn(Date, 'now').mockReturnValue(1_000_000);
  for (let i = 0; i < 5; i++)
    expect((await send(valid, '192.0.2.1')).status).toBe(200);
  const refused = await send(valid, '192.0.2.1');
  expect(refused.status).toBe(429);
  expect(refused.headers.get('Retry-After')).toBe('3600');
  expect(webhook).toHaveBeenCalledTimes(5);
  expect((await send(valid, '192.0.2.2')).status).toBe(200);
  now.mockReturnValue(1_000_000 + 60 * 60 * 1000);
  expect((await send(valid, '192.0.2.1')).status).toBe(200);
});

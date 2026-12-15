import { parseHackerTxt } from '@/lib/parser';
import { isDomain, policyLines } from '@/lib/policy';

it.each(['yes', 'no'])(
  'preserves contact and permission on %s import and export',
  (permission) => {
    const contact = 'hello@example.com';
    const file = policyLines(permission, 'example.com', contact).join('\n');
    const parsed = parseHackerTxt(file);
    expect(parsed.securityContact).toBe(contact);
    expect(parsed.testingScope).toBe(
      permission === 'yes' ? 'example.com' : undefined,
    );
    expect(
      policyLines(
        parsed.allowPentesting,
        parsed.testingScope,
        parsed.securityContact,
      ).join('\n'),
    ).toBe(file);
  },
);

it.each([
  '...',
  '-',
  'a..com',
  '-a.com',
  'a-.com',
  'https://example.com',
  'a'.repeat(64) + '.net',
])('rejects %s', (value) => {
  expect(isDomain(value)).toBe(false);
});

it('allows a subdomain', () =>
  expect(isDomain('my-app.example.com')).toBe(true));

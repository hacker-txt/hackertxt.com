import { readFileSync } from 'fs';
import { parseHackerTxt } from '@/lib/parser';

it('publishes a hacker.txt that its own importer accepts', () => {
  expect(parseHackerTxt(readFileSync('public/hacker.txt', 'utf8'))).toMatchObject({
    allowPentesting: 'no',
    securityContact: 'security@ulties.com',
  });
});

it('publishes the security.txt fields RFC 9116 requires', () => {
  const file = readFileSync('public/.well-known/security.txt', 'utf8');
  expect(file).toMatch(/^Contact: mailto:security@ulties\.com$/m);
  expect(file.match(/^Expires: \d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/gm)).toHaveLength(1);
});

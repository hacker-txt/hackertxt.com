import schema from '@/lib/generator-schema.json';
import { parseHackerTxt } from '@/lib/parser';
import { isDomain, policyLines, reportingError } from '@/lib/policy';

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

it('round trips optional disclosure fields as single lines', () => {
  const file = policyLines('no', '', 'hello@example.com', {
    days: 90,
    notice: 'Private: please\ncontact us first.',
  }).join('\n');
  expect(parseHackerTxt(file)).toMatchObject({
    responsibleDisclosure: 90,
    legalNotice: 'Private: please contact us first.',
  });
});
it('omits empty and invalid reporting fields', () => {
  expect(policyLines('no', '', '', { days: -1, notice: ' ' })).toEqual(
    policyLines('no'),
  );
});

it('starts with no permission or implied disclosure commitments', () => {
  const fields = schema.sections.flatMap((section) => section.fields);
  const defaults = Object.fromEntries(
    fields.map((field) => [
      field.name,
      'default' in field ? field.default : undefined,
    ]),
  );
  expect(defaults.allowPentesting).toBe('no');
  expect(defaults.responsibleDisclosure).toBeUndefined();
  expect(defaults.legalNotice).toBeUndefined();
  expect(defaults.securityContact).toBeUndefined();
});

it.each(['3.5', '90 weeks', '7junk', '0'])(
  'rejects invalid disclosure period %s',
  (value) => {
    expect(() =>
      parseHackerTxt('Allow-Pentesting: no\nResponsible-Disclosure: ' + value),
    ).toThrow();
  },
);
it('reads legacy days suffix', () => {
  expect(
    parseHackerTxt('Allow-Pentesting: no\nResponsible-Disclosure: 90 days')
      .responsibleDisclosure,
  ).toBe(90);
});

it('requires a valid reporting contact and leaves other terms optional', () => {
  expect(reportingError()).toBeTruthy();
  expect(reportingError('invalid')).toBeTruthy();
  expect(reportingError('security@example.com')).toBeUndefined();
  expect(reportingError('security@example.com', '1.5')).toBeTruthy();
  expect(
    reportingError('security@example.com', 90, 'http://example.com'),
  ).toBeTruthy();
});

it.each(['no', 'yes'])(
  'inherits the global %s setting when a domain omits permission',
  (value) => {
    const file = 'Allow-Pentesting: ' + value + '\nRules: example.com';
    expect(parseHackerTxt(file).domainRules?.[0].allowPentesting).toBe(value);
  },
);

it.each([
  'Security-Contact',
  'Legal-Notice',
  'Responsible-Disclosure',
  'Bug-Bounty',
])('rejects misplaced %s instead of silently losing it', (directive) => {
  expect(() =>
    parseHackerTxt(
      'Allow-Pentesting: no\nRules: example.com\n' + directive + ': value',
    ),
  ).toThrow(/global/);
});

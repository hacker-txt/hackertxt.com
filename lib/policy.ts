import { z } from 'zod';

export function reportingError(
  contact = '',
  days: string | number = '',
  bounty = '',
) {
  if (!z.string().email().safeParse(contact.trim()).success)
    return 'Enter a valid contact email.';
  if (
    days !== '' &&
    (!/^\d+$/.test(String(days)) ||
      !Number.isSafeInteger(Number(days)) ||
      Number(days) < 1)
  )
    return 'Enter a positive whole number of days or leave the disclosure period blank.';
  if (
    bounty &&
    (!/^https:\/\//i.test(bounty) ||
      !z.string().url().safeParse(bounty).success)
  )
    return 'Use an HTTPS address for the bounty program.';
}

export function isDomain(value: string) {
  const labels = value.split('.');
  return (
    value.length <= 253 &&
    labels.length > 1 &&
    labels.every((label) =>
      /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
    ) &&
    !/^\d+$/.test(labels[labels.length - 1])
  );
}

export function policyLines(
  permission: string,
  scope?: string,
  contact?: string,
  reporting?: { days?: number; notice?: string },
) {
  const lines = ['Allow-Pentesting: ' + permission];
  if (permission === 'yes' && scope) lines.push('Testing-Scope: ' + scope);
  if (contact) lines.push('Security-Contact: ' + contact);
  if (
    reporting?.days &&
    Number.isSafeInteger(reporting.days) &&
    reporting.days > 0
  )
    lines.push('Responsible-Disclosure: ' + reporting.days);
  const notice = reporting?.notice?.replace(/[\r\n\u2028\u2029]+/g, ' ').trim();
  if (notice) lines.push('Legal-Notice: ' + notice);
  return lines;
}

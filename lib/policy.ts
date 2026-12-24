import { z } from 'zod';
import type { HackerTxtConfig } from './parser';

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

function testingTypes(config: Record<string, string> = {}) {
  return Object.entries(config)
    .filter(([, status]) => status === 'allowed' || status === 'disallowed')
    .map(([type, status]) => (status === 'allowed' ? type : '-' + type))
    .join(', ');
}

// The complete directive list. Domain rules state only what they override, so a
// setting left undefined keeps following the global one.
export function policyFile(config: HackerTxtConfig) {
  const rules = config.domainRules ?? [];
  const lines = policyLines(
    config.allowPentesting,
    config.testingScope,
    config.securityContact?.trim(),
    {
      days: Number(config.responsibleDisclosure),
      notice: config.legalNotice,
    },
  );
  if (config.bugBounty) lines.push('Bug-Bounty: ' + config.bugBounty);
  if (config.allowPentesting !== 'yes' && !rules.length) return lines;

  // A rule can permit testing while it is off globally, and inherits these.
  if (config.allowPentesting !== 'yes' && config.testingScope)
    lines.splice(1, 0, 'Testing-Scope: ' + config.testingScope);
  if (config.testingWindow)
    lines.push('Testing-Window: ' + config.testingWindow);
  const types = testingTypes(config.testingTypesConfig);
  if (types) lines.push('Testing-Types: ' + types);

  if (rules.length) lines.push('\n# Domain-specific rules');
  for (const rule of rules) {
    lines.push('\nRules: ' + rule.domains);
    if (rule.allowPentesting)
      lines.push('Allow-Pentesting: ' + rule.allowPentesting);
    if (rule.testingWindow) lines.push('Testing-Window: ' + rule.testingWindow);
    const ruleTypes = testingTypes(rule.testingTypesConfig);
    if (ruleTypes) lines.push('Testing-Types: ' + ruleTypes);
  }
  return lines;
}

export function ruleError(rules: HackerTxtConfig['domainRules'] = []) {
  const index = rules.findIndex((rule) => !rule.domains.trim());
  if (index >= 0)
    return `Add a domain to domain rule ${index + 1}, or remove the rule.`;
}

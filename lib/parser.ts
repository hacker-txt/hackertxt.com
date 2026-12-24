import { z } from 'zod';

const hackerTxtSchema = z.object({
  allowPentesting: z.enum(['yes', 'no']),
  testingScope: z.string().optional(),
  testingWindow: z.string().optional(),
  testingTypesConfig: z.record(z.enum(['allowed', 'disallowed', 'undefined'])).optional(),
  securityContact: z.string().email().optional(),
  bugBounty: z.string().url().optional(),
  responsibleDisclosure: z.number().int().positive().optional(),
  legalNotice: z.string().optional(),
  domainRules: z.array(z.object({
    domains: z.string(),
    // Undefined settings inherit the global value.
    allowPentesting: z.enum(['yes', 'no']).optional(),
    testingWindow: z.string().optional(),
    testingTypesConfig: z.record(z.enum(['allowed', 'disallowed', 'undefined'])).default({})
  })).optional()
});

export type HackerTxtConfig = z.infer<typeof hackerTxtSchema>;

// The message is safe to show to the person importing the file.
export class PolicyImportError extends Error {}

export class ReportingPlacementError extends PolicyImportError {}

const directiveNames: Record<string, string> = {
  allowPentesting: 'Allow-Pentesting',
  securityContact: 'Security-Contact',
  bugBounty: 'Bug-Bounty',
  responsibleDisclosure: 'Responsible-Disclosure',
};

// Drop comments and blank lines, and rejoin testing types that wrap after a
// comma onto an indented next line.
function directiveLines(content: string) {
  const lines: string[] = [];
  let wraps = false;
  for (const raw of content.split('\n')) {
    const line = raw.trim();
    if (wraps && /^\s/.test(raw) && line && !/[:#]/.test(line)) {
      lines[lines.length - 1] += ' ' + line;
    } else if (line && !line.startsWith('#')) {
      lines.push(line);
    } else {
      wraps = false;
      continue;
    }
    wraps = /^Testing-Types:.*,$/.test(lines[lines.length - 1]);
  }
  return lines;
}

export function parseHackerTxt(content: string): HackerTxtConfig {
  let currentSection: 'global' | 'rule' = 'global';
  let currentRule: any = null;
  const config: any = {
    testingTypesConfig: {},
    domainRules: []
  };

  let seen = new Set<string>();

  const parseTestingTypes = (types: string) => {
    const config: Record<string, 'allowed' | 'disallowed'> = {};
    types.split(',').map(t => t.trim()).filter(Boolean).forEach(type => {
      const forbidden = type.startsWith('-');
      const name = forbidden ? type.slice(1).trim() : type;
      const status = forbidden ? 'disallowed' : 'allowed';
      if (config[name] && config[name] !== status) {
        throw new PolicyImportError(`${name} is both allowed and disallowed.`);
      }
      config[name] = status;
    });
    return config;
  };

  for (const trimmedLine of directiveLines(content)) {
    // Check for section change
    if (trimmedLine.startsWith('Rules:')) {
      if (currentRule) {
        config.domainRules.push(currentRule);
      }
      currentSection = 'rule';
      seen = new Set();
      currentRule = {
        domains: trimmedLine.slice(6).trim(),
        testingTypesConfig: {}
      };
      continue;
    }

    // Parse directive
    const [directive, ...valueParts] = trimmedLine.split(':');
    const value = valueParts.join(':').trim();

    // Keeping only one of two values could drop a restriction.
    if (seen.has(directive)) {
      throw new PolicyImportError(`${directive} appears more than once in the same section.`);
    }
    seen.add(directive);

    if (currentSection === 'global') {
      switch (directive) {
        case 'Allow-Pentesting':
          config.allowPentesting = value;
          break;
        case 'Testing-Scope':
          config.testingScope = value;
          break;
        case 'Testing-Window':
          config.testingWindow = value;
          break;
        case 'Testing-Types':
          config.testingTypesConfig = parseTestingTypes(value);
          break;
        case 'Security-Contact':
          config.securityContact = value;
          break;
        case 'Bug-Bounty':
          config.bugBounty = value;
          break;
        case 'Responsible-Disclosure':
          const period = /^(\d+)(?:\s+days?)?$/i.exec(value);
          if (!period || !Number.isSafeInteger(Number(period[1]))) throw new PolicyImportError('Responsible-Disclosure must be a whole number of days.');
          config.responsibleDisclosure = Number(period[1]);
          break;
        case 'Legal-Notice':
          config.legalNotice = value;
          break;
        default:
          throw new PolicyImportError(`Unrecognized line: ${trimmedLine}`);
      }
    } else if (currentSection === 'rule' && currentRule) {
      switch (directive) {
        case 'Security-Contact':
        case 'Bug-Bounty':
        case 'Responsible-Disclosure':
        case 'Legal-Notice':
          throw new ReportingPlacementError(`${directive} is global. Place it before the first Rules section.`);
        case 'Allow-Pentesting':
          currentRule.allowPentesting = value;
          break;
        case 'Testing-Window':
          currentRule.testingWindow = value;
          break;
        case 'Testing-Types':
          currentRule.testingTypesConfig = parseTestingTypes(value);
          break;
        default:
          throw new PolicyImportError(`Not supported in a Rules section: ${trimmedLine}`);
      }
    }
  }

  // Add last rule if exists
  if (currentRule) {
    config.domainRules.push(currentRule);
  }

  const parsed = hackerTxtSchema.safeParse(config);
  if (!parsed.success) {
    const { path } = parsed.error.issues[0];
    const name = directiveNames[path[path.length - 1]];
    throw new PolicyImportError(name ? `${name} is missing or has an invalid value.` : 'Invalid hacker.txt file format');
  }
  return parsed.data;
}
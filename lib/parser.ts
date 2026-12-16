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
    allowPentesting: z.enum(['yes', 'no']).default('no'),
    testingWindow: z.string().default('anytime'),
    testingTypesConfig: z.record(z.enum(['allowed', 'disallowed', 'undefined'])).default({})
  })).optional()
});

export type HackerTxtConfig = z.infer<typeof hackerTxtSchema>;

export class ReportingPlacementError extends Error {}

export function parseHackerTxt(content: string): HackerTxtConfig {
  const lines = content.split('\n');
  let currentSection: 'global' | 'rule' = 'global';
  let currentRule: any = null;
  const config: any = {
    testingTypesConfig: {},
    domainRules: []
  };

  const parseTestingTypes = (types: string) => {
    const config: Record<string, 'allowed' | 'disallowed'> = {};
    types.split(',').map(t => t.trim()).forEach(type => {
      if (type.startsWith('-')) {
        config[type.slice(1)] = 'disallowed';
      } else {
        config[type] = 'allowed';
      }
    });
    return config;
  };

  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Skip comments and empty lines
    if (trimmedLine.startsWith('#') || !trimmedLine) continue;

    // Check for section change
    if (trimmedLine.startsWith('Rules:')) {
      if (currentRule) {
        config.domainRules.push(currentRule);
      }
      currentSection = 'rule';
      currentRule = {
        domains: trimmedLine.slice(6).trim(),
        allowPentesting: config.allowPentesting ?? 'no',
        testingWindow: 'anytime',
        testingTypesConfig: {}
      };
      continue;
    }

    // Parse directive
    const [directive, ...valueParts] = trimmedLine.split(':');
    const value = valueParts.join(':').trim();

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
          if (!period || !Number.isSafeInteger(Number(period[1]))) throw new Error('Invalid disclosure period');
          config.responsibleDisclosure = Number(period[1]);
          break;
        case 'Legal-Notice':
          config.legalNotice = value;
          break;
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
      }
    }
  }

  // Add last rule if exists
  if (currentRule) {
    config.domainRules.push(currentRule);
  }

  return hackerTxtSchema.parse(config);
}
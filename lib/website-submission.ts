import { z } from 'zod';

// Discord refuses embed field values longer than 1024 characters.
export const submissionLimits = {
  name: 200,
  url: 1024,
  hackerTxtUrl: 1024,
  description: 1024,
  contactName: 200,
  contactEmail: 254,
};

const text = (label: string, max: number) =>
  z
    .string({
      required_error: `${label} is required.`,
      invalid_type_error: `${label} must be text.`,
    })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const webAddress = (label: string, max: number) =>
  text(label, max)
    .url(`${label} must be a full web address.`)
    .regex(/^https?:\/\//i, `${label} must start with http:// or https://.`);

export const websiteSubmission = z.object({
  name: text('Website name', submissionLimits.name),
  url: webAddress('Website URL', submissionLimits.url),
  hackerTxtUrl: webAddress('hacker.txt URL', submissionLimits.hackerTxtUrl),
  description: text('Description', submissionLimits.description),
  contactName: text('Your name', submissionLimits.contactName),
  contactEmail: text('Your email', submissionLimits.contactEmail).email(
    'Enter a valid email address.',
  ),
  // Hidden from people, so only automated senders fill it in.
  leaveBlank: z.string().max(0, 'Leave the hidden field blank.').optional(),
}, { invalid_type_error: 'Submit the website details as a JSON object.' });

export type WebsiteSubmission = z.infer<typeof websiteSubmission>;

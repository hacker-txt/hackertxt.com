import { NextResponse } from 'next/server';
import { websiteSubmission } from '@/lib/website-submission';
import { submissionWait } from '@/lib/submission-limit';

export async function POST(request: Request) {
  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    
    if (!webhookUrl) {
      return NextResponse.json(
        { error: 'Discord webhook not configured' },
        { status: 500 }
      );
    }

    const parsed = websiteSubmission.safeParse(
      await request.json().catch(() => null)
    );

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }
    const submission = parsed.data;

    // Vercel sets this header itself, so a sender cannot choose its value.
    const wait = submissionWait(request.headers.get('x-real-ip') ?? 'unknown');
    if (wait) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(wait) } }
      );
    }

    // Create Discord message
    const message = {
      embeds: [{
        title: '🌐 New Website Submission',
        color: 0x10B981, // Emerald color
        fields: [
          {
            name: 'Website Name',
            value: submission.name,
          },
          {
            name: 'Website URL',
            value: submission.url,
          },
          {
            name: 'hacker.txt URL',
            value: submission.hackerTxtUrl,
          },
          {
            name: 'Description',
            value: submission.description,
          },
          {
            name: 'Contact Information',
            value: `**Name:** ${submission.contactName}\n**Email:** ${submission.contactEmail}`,
          },
        ],
        timestamp: new Date().toISOString(),
      }],
    };

    // Send to Discord
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });

    if (!response.ok) {
      throw new Error('Failed to send to Discord');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error submitting website:', error);
    return NextResponse.json(
      { error: 'Failed to submit website' },
      { status: 500 }
    );
  }
}
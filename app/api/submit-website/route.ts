import { NextResponse } from 'next/server';

interface WebsiteSubmission {
  name: string;
  url: string;
  hackerTxtUrl: string;
  description: string;
  contactName: string;
  contactEmail: string;
}

export async function POST(request: Request) {
  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    
    if (!webhookUrl) {
      return NextResponse.json(
        { error: 'Discord webhook not configured' },
        { status: 500 }
      );
    }

    const submission: WebsiteSubmission = await request.json();

    // Validate submission
    if (!submission.name || !submission.url || !submission.hackerTxtUrl || 
        !submission.description || !submission.contactName || !submission.contactEmail) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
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
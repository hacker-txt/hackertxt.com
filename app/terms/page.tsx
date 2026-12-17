export const metadata = {
  title: 'Terms of service — HackerTXT',
  description: 'Read the terms for using HackerTXT and its tools.',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto prose prose-invert prose-blue">
        <h1>Terms of Service</h1>
        
        <p className="lead">
          By using hacker.txt, you agree to these terms. Please read them carefully.
        </p>

        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using our services, you agree to be bound by these Terms of Service and our Privacy Policy.
        </p>

        <h2>Use of Services</h2>
        <p>
          Our services are provided for:
        </p>
        <ul>
          <li>Defining security testing boundaries</li>
          <li>Generating and validating hacker.txt files</li>
          <li>Accessing documentation and resources</li>
        </ul>

        <h2>User Responsibilities</h2>
        <p>
          You agree to:
        </p>
        <ul>
          <li>Use our services legally and responsibly</li>
          <li>Not attempt to circumvent security measures</li>
          <li>Not misuse or abuse our services</li>
        </ul>

        <h2>Intellectual Property</h2>
        <p>
          The hacker.txt specification is open source. Our website content, branding, and tools are protected by copyright and other intellectual property rights.
        </p>

        <h2>Disclaimer</h2>
        <p>
          Our services are provided &quot;as is&quot; without warranties. We&apos;re not responsible for how you use hacker.txt files or security testing boundaries.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions about these terms, contact us at{' '}
          <a href="mailto:legal@ulties.com">legal@ulties.com</a>
        </p>

        <hr />
        
        <p className="text-sm">
          Last updated: March 2025
        </p>
      </div>
    </div>
  );
}
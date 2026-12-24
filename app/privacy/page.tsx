export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto prose prose-invert prose-blue">
        <h1>Privacy Policy</h1>
        
        <p className="lead">
          At hacker.txt, we take your privacy seriously. This policy outlines how we collect, use, and protect your information.
        </p>

        <h2>Information We Collect</h2>
        <p>
          We collect minimal information necessary to provide our services:
        </p>
        <ul>
          <li>Usage data for improving our services</li>
          <li>Technical information for security and functionality</li>
          <li>Optional contact information when you reach out to us</li>
          <li>Website submissions: the website details you enter, plus your name and email address</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>
          Your information is used solely for:
        </p>
        <ul>
          <li>Providing and improving our services</li>
          <li>Communicating important updates</li>
          <li>Ensuring security and preventing abuse</li>
        </ul>

        <h2>Data Protection</h2>
        <p>
          We implement industry-standard security measures to protect your information. Your data is encrypted in transit and at rest.
        </p>

        <h2>Third-Party Services</h2>
        <p>
          We may use third-party services for:
        </p>
        <ul>
          <li>Analytics and performance monitoring</li>
          <li>Infrastructure and hosting</li>
          <li>Security and fraud prevention</li>
          <li>Receiving website submissions</li>
        </ul>
        <p>
          When you submit a website, we send everything you enter in the form, including your name and email address,
          to a Discord channel where we review it. Discord handles that information under{' '}
          <a href="https://discord.com/privacy">its own privacy policy</a>.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about our privacy policy, please contact us at{' '}
          <a href="mailto:privacy@ulties.com">privacy@ulties.com</a>
        </p>

        <hr />
        
        <p className="text-sm">
          Last updated: December 2026
        </p>
      </div>
    </div>
  );
}
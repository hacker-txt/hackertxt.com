export const metadata = {
  title: 'Security policy — HackerTXT',
  description: 'Learn how to report security issues to HackerTXT.',
};

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto prose prose-invert prose-blue">
        <h1>Security Policy</h1>
        
        <p className="lead">
          We take security seriously. This policy outlines our security practices and how to report vulnerabilities.
        </p>

        <h2>Reporting Vulnerabilities</h2>
        <p>
          If you discover a security vulnerability, please:
        </p>
        <ul>
          <li>Email us at <a href="mailto:security@ulties.com">security@ulties.com</a></li>
          <li>Include detailed information about the vulnerability</li>
          <li>Allow us reasonable time to respond and fix</li>
        </ul>

        <h2>Scope</h2>
        <p>
          Our security program covers:
        </p>
        <ul>
          <li>The hacker.txt website and tools</li>
          <li>Our API endpoints and services</li>
          <li>Infrastructure and deployment systems</li>
        </ul>

        <h2>Security Practices</h2>
        <p>
          We implement industry best practices:
        </p>
        <ul>
          <li>Regular security assessments</li>
          <li>Encrypted data transmission</li>
          <li>Secure development practices</li>
          <li>Regular updates and patching</li>
        </ul>

        <h2>Responsible Disclosure</h2>
        <p>
          We follow responsible disclosure principles:
        </p>
        <ul>
          <li>Acknowledge reports within 24 hours</li>
          <li>Provide regular updates on fixes</li>
          <li>Credit researchers (with permission)</li>
        </ul>

        <h2>Contact</h2>
        <p>
          For security-related inquiries, contact our security team at{' '}
          <a href="mailto:security@ulties.com">security@ulties.com</a>
        </p>

        <hr />
        
        <p className="text-sm">
          Last updated: March 2025
        </p>
      </div>
    </div>
  );
}
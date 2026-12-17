import { ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Partners — HackerTXT',
  description: 'Meet the partners supporting the hacker.txt specification.',
};

export default function PartnersPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6">Become a Partner</h1>
        
        <div className="prose prose-invert prose-blue">
          <p className="lead text-xl text-slate-100/90">
            Join us in making the web more secure by becoming a hacker.txt partner. We work with security companies, 
            development teams, and organizations that share our vision for standardized security testing.
          </p>

          <h2>Partnership Benefits</h2>
          <ul>
            <li>Dedicated specification guidance and consultation</li>
            <li>Featured listing on our website</li>
            <li>Advertisement slot in our rotation</li>
            <li>Co-marketing opportunities</li>
          </ul>

          <h2>Who Should Partner?</h2>
          <ul>
            <li>Security testing platforms</li>
            <li>Bug bounty programs</li>
            <li>Security consulting firms</li>
            <li>Development agencies</li>
            <li>Tool developers</li>
          </ul>

          <h2>Partnership Requirements</h2>
          <ul>
            <li>Active contribution to the security community through one or more of:
              <ul>
                <li>Financial support for open-source security tools</li>
                <li>Direct contributions to security-focused open source projects</li>
                <li>Sponsorship of security research or tools</li>
                <li>Support for the hacker.txt initiative</li>
              </ul>
            </li>
            <li>Commitment to web security best practices</li>
            <li>Integration of hacker.txt in relevant products/services</li>
            <li>Willingness to promote standardized security testing</li>
          </ul>

          <div className="mt-12 p-6 border border-blue-400/40 rounded-lg bg-slate-950/60">
            <h2 className="text-2xl font-bold text-blue-100 mt-0">Get Started</h2>
            <p>
              Interested in becoming a partner? Contact us to discuss partnership opportunities:
            </p>
            <ul>
              <li>Email: <a href="mailto:partners@ulties.com">partners@ulties.com</a></li>
              <li>Include your organization&apos;s name and website</li>
              <li>Describe how you plan to integrate hacker.txt</li>
              <li>Share your vision for improving web security</li>
              <li>Detail your current or planned security community contributions</li>
            </ul>
          </div>

          <div className="mt-12">
            <h2>Current Partners</h2>
            <div className="grid gap-6">
              <div className="p-6 border border-blue-400/40 rounded-lg bg-slate-950/60">
                <h3 className="text-xl font-bold text-blue-100 mt-0">Ulties Software Team</h3>
                <p className="text-slate-100/80">
                  Development house specializing in secure software solutions.
                </p>
                <a 
                  href="https://ulties.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-blue-100 mt-2"
                >
                  Visit Website <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="p-6 border border-blue-400/40 rounded-lg bg-slate-950/60">
                <h3 className="text-xl font-bold text-blue-100 mt-0">Your Company Here</h3>
                <p className="text-slate-100/80">
                  Join our partnership program and showcase your commitment to web security.
                </p>
                <a 
                  href="#"
                  className="inline-flex items-center gap-1 text-white hover:text-blue-100 mt-2"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
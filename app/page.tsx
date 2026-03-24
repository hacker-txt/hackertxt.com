import Link from 'next/link';
import { Terminal, FileCode, FileCheck } from 'lucide-react';
import { RotatingAd } from '@/components/rotating-ad';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald-500/[0.02] [mask-image:linear-gradient(0deg,transparent,black)]" />
        <div className="relative container mx-auto px-4 py-16 md:py-20">
          <div className="text-center space-y-6 md:space-y-8">
            <div className="animate-float">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient tracking-tight mb-2">
                hacker.txt
              </h1>
              <div className="w-24 sm:w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent animate-glow-pulse" />
            </div>
            <p className="text-base sm:text-lg md:text-xl text-emerald-300/80 max-w-2xl mx-auto leading-relaxed px-4">
              Define security testing boundaries for ethical hackers and automated tools.
              A standardized way to communicate what&apos;s allowed and what&apos;s not.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 px-4">
              <Link 
                href="/generator" 
                className="btn-primary text-sm sm:text-base py-3 sm:py-4"
              >
                <FileCode className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Generate hacker.txt
              </Link>
              <Link 
                href="/docs" 
                className="btn-secondary text-sm sm:text-base py-3 sm:py-4"
              >
                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                View Specification
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ad Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <RotatingAd />
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div className="feature-card group">
            <div className="relative">
              <Terminal className="w-10 h-10 md:w-12 md:h-12 text-emerald-500 mb-6 transform group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gradient mb-3 md:mb-4">Standardized Format</h3>
            <p className="text-sm md:text-base text-emerald-300/70 leading-relaxed">
              A clear, structured way to define security testing boundaries using simple directives.
            </p>
          </div>
          <div className="feature-card group">
            <div className="relative">
              <FileCheck className="w-10 h-10 md:w-12 md:h-12 text-emerald-500 mb-6 transform group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gradient mb-3 md:mb-4">Easy Integration</h3>
            <p className="text-sm md:text-base text-emerald-300/70 leading-relaxed">
              Place the file in your website&apos;s root directory for immediate effect on security testing.
            </p>
          </div>
          <div className="feature-card group">
            <div className="relative">
              <FileCode className="w-10 h-10 md:w-12 md:h-12 text-emerald-500 mb-6 transform group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gradient mb-3 md:mb-4">Generator Tool</h3>
            <p className="text-sm md:text-base text-emerald-300/70 leading-relaxed">
              Create your hacker.txt file easily with our interactive generator tool.
            </p>
          </div>
        </div>
      </div>

      {/* Code Preview */}
      <div className="container mx-auto px-4 py-16">
        <div className="glass-card rounded-xl p-4 sm:p-6 md:p-8 group hover-glow">
          <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
          <pre className="text-xs sm:text-sm text-emerald-300/90 overflow-x-auto relative">
            <code>{`# Example hacker.txt file
Allow-Pentesting: yes
Testing-Scope: example.com, *.example.com
Testing-Window: 00:00-06:00 UTC
Testing-Types: SQLi, XSS, CSRF, SSRF, IDOR, -DDoS
Security-Contact: security@example.com
Bug-Bounty: https://bugbounty.example.com`}</code>
          </pre>
        </div>
      </div>
    </main>
  );
}
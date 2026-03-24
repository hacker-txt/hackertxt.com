"use client"

import Link from 'next/link';
import { Github, Twitter, FileText, Heart, ExternalLink } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-emerald-900/50 bg-black/50 backdrop-blur-sm mt-24">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* About Section */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-emerald-500">
              <FileText className="w-6 h-6" />
              hacker.txt
            </div>
            <p className="text-emerald-300/70 text-sm leading-relaxed">
              The hacker.txt specification provides a standardized way to communicate security testing boundaries
              to ethical hackers and automated tools. Define what&apos;s allowed and what&apos;s not in a clear, machine-readable format.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link
                href="https://github.com/hackertxt/spec"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-500/70 hover:text-emerald-500 transition-colors"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://twitter.com/hackertxt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-500/70 hover:text-emerald-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Resources Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-emerald-500">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/generator" className="text-sm text-emerald-300/70 hover:text-emerald-300 transition-colors">
                  Generator Tool
                </Link>
              </li>
              <li>
                <Link href="/websites" className="text-sm text-emerald-300/70 hover:text-emerald-300 transition-colors">
                  Example Websites
                </Link>
              </li>
            </ul>
          </div>

          {/* Partners Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-emerald-500">Partners</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://ulties.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-emerald-300/70 hover:text-emerald-300 transition-colors"
                >
                  Ulties Software Team
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="text-sm text-emerald-300/70 hover:text-emerald-300 transition-colors"
                >
                  Become a Partner
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-emerald-900/50 mt-12 pt-8">
          <div className="flex items-center gap-1.5 text-sm text-emerald-300/70">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-emerald-500" /> for security
            </span>
            <span>by</span>
            <Link href="https://ulties.com" className="text-emerald-500 hover:text-emerald-400">
              Ulties
            </Link>
            <span className="text-emerald-300/50 ml-2">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-emerald-300/70">
            <Link href="/privacy" className="hover:text-emerald-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-emerald-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-emerald-300 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
"use client"

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FileText, FileCode, Home, Menu, X, Globe } from 'lucide-react';

export function SiteNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/docs', label: 'Documentation', icon: FileText },
    { href: '/generator', label: 'Generator', icon: FileCode },
    { href: '/websites', label: 'Websites', icon: Globe },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-card backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="inline-flex items-center text-xl font-bold text-emerald-500 hover:text-emerald-400 transition-colors"
            >
              <FileText className="w-6 h-6 mr-2 translate-y-[0.5px]" />
              <span>hacker.txt</span>
            </Link>
            
            <div className="hidden md:flex md:items-center md:gap-6">
              {links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "inline-flex items-center gap-2 text-sm font-medium transition-all px-3 py-2 rounded-lg",
                    pathname === href
                      ? "text-emerald-500 bg-emerald-500/10"
                      : "text-emerald-500/60 hover:text-emerald-500 hover:bg-emerald-500/5"
                  )}
                >
                  <Icon className="w-4 h-4 translate-y-[0.5px]" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-card">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "flex mb:inline-flex items-center gap-3 p-3 text-sm font-medium transition-all rounded-lg",
                  pathname === href
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-emerald-500/60 hover:bg-emerald-500/5 hover:text-emerald-500"
                )}
              >
                <Icon className="h-5 w-5 translate-y-[0.5px]" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
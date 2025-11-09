"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DocLink {
  title: string;
  slug: string;
  category: string;
}

interface DocSidebarProps {
  links: DocLink[];
}

export function DocSidebar({ links }: DocSidebarProps) {
  const pathname = usePathname();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const categories = Array.from(new Set(links.map(link => link.category)));

  // Get current category from pathname
  const currentLink = links.find(link => `/docs/${link.slug}` === pathname);
  const currentCategory = currentLink?.category;

  // Initialize expanded categories (desktop only)
  useEffect(() => {
    if (currentCategory && !expandedCategories.includes(currentCategory)) {
      setExpandedCategories(prev => [...prev, currentCategory]);
    }
  }, [currentCategory, expandedCategories]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Mobile Navigation Content
  const MobileNavigationContent = () => (
    <div className="w-full">
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="w-full flex items-center justify-between p-4 text-emerald-500 bg-black/50 rounded-lg border border-emerald-900/50"
      >
        <div className="flex items-center gap-2">
          <Menu className="w-5 h-5" />
          <span className="font-medium">Documentation</span>
        </div>
        <ChevronDown
          className={cn(
            "w-5 h-5 transition-transform duration-200",
            isMobileMenuOpen ? "rotate-180" : ""
          )}
        />
      </button>

      {isMobileMenuOpen && (
        <div className="mt-2 p-4 bg-black/50 rounded-lg border border-emerald-900/50">
          <div className="space-y-6">
            {categories.map(category => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-emerald-500 uppercase tracking-wider mb-3">
                  {category}
                </h3>
                <div className="space-y-1">
                  {links
                    .filter(link => link.category === category)
                    .map(link => (
                      <Link
                        key={link.slug}
                        href={`/docs/${link.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "block px-4 py-2 rounded-lg text-sm transition-colors",
                          pathname === `/docs/${link.slug}`
                            ? "text-emerald-500 bg-emerald-500/10"
                            : "text-emerald-500/60 hover:text-emerald-500 hover:bg-emerald-500/5"
                        )}
                      >
                        {link.title}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Desktop Navigation Content
  const DesktopNavigationContent = () => (
    <div className="space-y-4">
      {categories.map(category => (
        <div key={category} className="glass-card rounded-lg overflow-hidden">
          <button
            onClick={() => toggleCategory(category)}
            className={cn(
              "w-full flex items-center justify-between p-4 text-left transition-colors",
              expandedCategories.includes(category)
                ? "text-emerald-500 bg-emerald-500/5"
                : "text-emerald-500/70 hover:text-emerald-500 hover:bg-emerald-500/5"
            )}
          >
            <span className="text-sm font-semibold uppercase tracking-wider">{category}</span>
            <ChevronDown
              className={cn(
                "w-4 h-4 transition-transform",
                expandedCategories.includes(category) ? "rotate-180" : ""
              )}
            />
          </button>
          
          {expandedCategories.includes(category) && (
            <div className="border-t border-emerald-900/50">
              {links
                .filter(link => link.category === category)
                .map(link => (
                  <Link
                    key={link.slug}
                    href={`/docs/${link.slug}`}
                    className={cn(
                      "block px-4 py-3 text-sm transition-colors",
                      pathname === `/docs/${link.slug}`
                        ? "text-emerald-500 bg-emerald-500/10"
                        : "text-emerald-500/60 hover:text-emerald-500 hover:bg-emerald-500/5"
                    )}
                  >
                    {link.title}
                  </Link>
                ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Mobile Navigation - Full Width */}
      <div className="md:hidden w-full">
        <MobileNavigationContent />
      </div>

      {/* Desktop Navigation */}
      <div className="w-72 flex-shrink-0 hidden md:block">
        <div className="sticky top-20 overflow-y-auto pr-4 py-6 h-[calc(100vh-5rem)]">
          <DesktopNavigationContent />
        </div>
      </div>
    </>
  );
}
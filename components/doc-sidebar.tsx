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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const categories = Array.from(new Set(links.map(link => link.category)));

  // Get current category from pathname
  const currentLink = links.find(link => `/docs/${link.slug}` === pathname);
  const currentCategory = currentLink?.category;
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    currentCategory ? [currentCategory] : []
  );

  // Open the category on navigation. The reader can still collapse it afterwards.
  useEffect(() => {
    if (!currentCategory) return;
    setExpandedCategories(prev =>
      prev.includes(currentCategory) ? prev : [...prev, currentCategory]
    );
  }, [currentCategory]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Mobile Navigation Content
  const mobileNavigation = (
    <div className="w-full">
      <button
        aria-expanded={isMobileMenuOpen}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="w-full flex items-center justify-between p-4 text-white bg-slate-950/60 rounded-lg border border-blue-400/30"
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
        <div className="mt-2 p-4 bg-slate-950/60 rounded-lg border border-blue-400/30">
          <div className="space-y-6">
            {categories.map(category => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                  {category}
                </h3>
                <div className="space-y-1">
                  {links
                    .filter(link => link.category === category)
                    .map(link => (
                      <Link
                        key={link.slug}
                        href={`/docs/${link.slug}`}
                        aria-current={pathname === `/docs/${link.slug}` ? 'page' : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "block px-4 py-2 rounded-lg text-sm transition-colors",
                          pathname === `/docs/${link.slug}`
                            ? "text-white bg-blue-500/10"
                            : "text-blue-200 hover:text-white hover:bg-blue-500/5"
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
  const desktopNavigation = (
    <div className="space-y-4">
      {categories.map(category => (
        <div key={category} className="glass-card rounded-lg overflow-hidden">
          <button
            aria-expanded={expandedCategories.includes(category)}
            onClick={() => toggleCategory(category)}
            className={cn(
              "w-full flex items-center justify-between p-4 text-left transition-colors",
              expandedCategories.includes(category)
                ? "text-white bg-blue-500/5"
                : "text-blue-200 hover:text-white hover:bg-blue-500/5"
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
            <div className="border-t border-blue-400/30">
              {links
                .filter(link => link.category === category)
                .map(link => (
                  <Link
                    key={link.slug}
                    href={`/docs/${link.slug}`}
                    aria-current={pathname === `/docs/${link.slug}` ? 'page' : undefined}
                    className={cn(
                      "block px-4 py-3 text-sm transition-colors",
                      pathname === `/docs/${link.slug}`
                        ? "text-white bg-blue-500/10"
                        : "text-blue-200 hover:text-white hover:bg-blue-500/5"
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
        {mobileNavigation}
      </div>

      {/* Desktop Navigation */}
      <div className="w-72 flex-shrink-0 hidden md:block">
        <div className="sticky top-20 overflow-y-auto pr-4 py-6 h-[calc(100vh-5rem)]">
          {desktopNavigation}
        </div>
      </div>
    </>
  );
}
import './globals.css';
import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from "@/components/theme-provider";
import { SiteNav } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HackerTXT - Security Testing Guidelines Specification',
  description: 'Documentation and generator for hacker.txt files - Define security testing boundaries for your website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={jetbrainsMono.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
        >
          <div className="min-h-screen bg-[#0a0a0a] text-emerald-500 bg-grid-emerald-500 bg-glow flex flex-col">
            <SiteNav />
            <main className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
import './globals.css';
import type { Metadata } from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteNav } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://hackertxt.com'),
  alternates: { canonical: './' },
  title: 'HackerTXT - Security Testing Guidelines Specification',
  description:
    'Documentation and generator for hacker.txt files - Define security testing boundaries for your website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
        >
          <div className="min-h-screen flex flex-col">
            <SiteNav />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <Toaster theme="dark" />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

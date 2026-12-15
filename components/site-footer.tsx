import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="wrap">
      <div>
        <Link className="brand" href="/">
          hacker.txt
        </Link>
        <Link href="/docs">Documentation</Link>
        <Link href="/generator">Generator</Link>
        <Link href="/websites">Websites</Link>
        <a href="https://github.com/hacker-txt/hackertxt.com">GitHub ↗</a>
      </div>
      <div>
        <a href="https://ulties.com">© {new Date().getFullYear()} Ulties</a>
        <Link href="/partners">Partners</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/security">Security</Link>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-white">Page not found</h1>
      <p className="mt-4 text-xl text-slate-100/90">
        The address may have changed, or the page may no longer exist.
      </p>
      <Link className="action" href="/">
        Go to the homepage <ArrowRight />
      </Link>
    </div>
  );
}

import { FileText } from 'lucide-react';

export const metadata = {
  title: 'Specification — HackerTXT',
  description: 'Read the hacker.txt format and how to publish a clear security policy.',
};

export default function Docs() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <FileText className="w-10 h-10 text-white mb-10" />
          <h1 className="text-4xl font-bold text-white">hacker.txt Specification</h1>
        </div>

        <div className="prose prose-invert prose-blue max-w-none">
          <p className="text-xl text-slate-100/80">
            The hacker.txt file is a standardized way to communicate security testing boundaries
            to ethical hackers and automated tools.
          </p>

          <h2 className="text-2xl font-bold text-blue-100 mt-12 mb-6">File Location</h2>
          <ul className="list-disc list-inside text-slate-100/80 space-y-2">
            <li>Primary: <code className="bg-slate-950/60 px-2 py-1 rounded">https://example.com/hacker.txt</code></li>
            <li>Alternative: <code className="bg-slate-950/60 px-2 py-1 rounded">/.well-known/hacker.txt</code></li>
          </ul>

          <h2 className="text-2xl font-bold text-blue-100 mt-12 mb-6">Format Rules</h2>
          <ul className="list-disc list-inside text-slate-100/80 space-y-2">
            <li>Plain text file (UTF-8 encoded)</li>
            <li>Each directive follows the format: <code className="bg-slate-950/60 px-2 py-1 rounded">Directive: Value</code></li>
            <li>Comments start with <code className="bg-slate-950/60 px-2 py-1 rounded">#</code></li>
          </ul>

          <h2 className="text-2xl font-bold text-blue-100 mt-12 mb-6">Core Directives</h2>
          <div className="space-y-6">
            <div className="rounded-lg border border-blue-400/40 bg-slate-950/60 p-6">
              <h3 className="text-xl font-bold text-blue-100 mb-4">Allow-Pentesting</h3>
              <p className="text-slate-100/80 mb-4">Specifies whether security testing is permitted.</p>
              <pre className="bg-slate-950/60 p-4 rounded"><code>Allow-Pentesting: yes</code></pre>
            </div>

            <div className="rounded-lg border border-blue-400/40 bg-slate-950/60 p-6">
              <h3 className="text-xl font-bold text-blue-100 mb-4">Testing-Scope</h3>
              <p className="text-slate-100/80 mb-4">Defines which domains and subdomains are in scope.</p>
              <pre className="bg-slate-950/60 p-4 rounded"><code>Testing-Scope: example.com, *.example.com</code></pre>
            </div>

            <div className="rounded-lg border border-blue-400/40 bg-slate-950/60 p-6">
              <h3 className="text-xl font-bold text-blue-100 mb-4">Testing-Types</h3>
              <p className="text-slate-100/80 mb-4">Lists allowed and disallowed testing types.</p>
              <pre className="bg-slate-950/60 p-4 rounded"><code>Testing-Types: SQLi, XSS, CSRF, -DDoS, -Bruteforce</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
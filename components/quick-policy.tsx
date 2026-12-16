'use client';

import { useConfirmation, PolicyPreview } from './motion-feedback';
import { useState } from 'react';
import { ArrowRight, Copy, File } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { isDomain, policyLines } from '@/lib/policy';
import { z } from 'zod';

const sample = 'Allow-Pentesting: no\nSecurity-Contact: hello@example.com';

export function ExampleFile() {
  const copied = useConfirmation();
  return (
    <div className="file panel">
      <div>
        <File /> hacker.txt
        <button
          aria-label="Copy example"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(sample);
              copied.confirm();
              toast.success('Example copied');
            } catch {
              toast.error('Select the example text to copy it manually.');
            }
          }}
        >
          {copied.icon || <Copy size={21} />}
        </button>
      </div>
      <pre>{sample}</pre>
    </div>
  );
}

export function QuickPolicy() {
  const downloaded = useConfirmation();
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState('no');
  const [scope, setScope] = useState('');
  const [days, setDays] = useState('');
  const [notice, setNotice] = useState('');
  const allowed = permission === 'yes';
  const file = policyLines(permission, scope.trim(), email.trim(), {
    days: Number(days),
    notice,
  }).join('\n');
  const invalidDomain = allowed && scope !== '' && !isDomain(scope.trim());

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (invalidDomain) return;
        if (!z.string().email().safeParse(email.trim()).success) {
          toast.error('Enter a valid contact email.');
          return;
        }
        const a = document.createElement('a');
        a.href =
          'data:text/plain;charset=utf-8,' + encodeURIComponent(file + '\n');
        a.download = 'hacker.txt';
        a.click();
        downloaded.confirm();
        toast.success('Download started');
      }}
    >
      <div className="panel builder">
        <div>
          <fieldset>
            <legend>Allow testing?</legend>
            {['no', 'yes'].map((value) => (
              <label key={value}>
                <input
                  type="radio"
                  name="permission"
                  value={value}
                  checked={value === permission}
                  onChange={() => setPermission(value)}
                />
                {value === 'yes' ? 'Yes' : 'No'}
              </label>
            ))}
          </fieldset>
          {allowed && (
            <label>
              Allowed domain
              <input
                required
                type="text"
                placeholder="example.com"
                aria-invalid={invalidDomain}
                aria-describedby={invalidDomain ? 'domain-error' : undefined}
                value={scope}
                onChange={(event) => setScope(event.target.value)}
              />
              {invalidDomain && (
                <small id="domain-error" className="text-base text-rose-200">
                  Enter a domain such as example.com, without a URL path.
                </small>
              )}
            </label>
          )}
          <label>
            Security contact
            <input
              required
              type="email"
              placeholder="hello@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Disclosure period in days (optional)
            <input
              type="number"
              min="1"
              max={Number.MAX_SAFE_INTEGER}
              step="1"
              placeholder="90"
              value={days}
              onChange={(event) => setDays(event.target.value)}
            />
          </label>
          <label>
            Legal notice (optional)
            <input
              type="text"
              placeholder="Please keep reports confidential."
              value={notice}
              onChange={(event) => setNotice(event.target.value)}
            />
          </label>
        </div>
        <div>
          Live preview
          <pre>
            <PolicyPreview value={file} />
          </pre>
        </div>
      </div>
      <button className="action">
        Download hacker.txt {downloaded.icon || <ArrowRight />}
      </button>
      <Link className="advanced" href="/generator">
        Start a new file in the advanced generator ↗
      </Link>
    </form>
  );
}

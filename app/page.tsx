import { OrbitScene } from '@/components/orbit-scene';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ExampleFile, QuickPolicy } from '@/components/quick-policy';
import { RotatingAd } from '@/components/rotating-ad';

export default function Home() {
  return (
    <div className="observatory">
      <div className="sky-stage">
        <OrbitScene>
          <div className="scenery" aria-hidden="true">
            <div className="telescope">
              <i />
            </div>
          </div>
          <div className="wrap">
            <h1>hacker.txt</h1>
            <h2>Build and publish your website policy.</h2>
            <p>
              Tell security researchers what testing you allow and how to report
              issues with your site.
            </p>
            <a className="action" href="#create">
              Generate hacker.txt <ArrowRight />
            </a>
          </div>
        </OrbitScene>
        <section className="anatomy">
          <div className="wrap split">
            <div>
              <h2>
                What’s in
                <br />
                the file?
              </h2>
              <ol>
                <li>
                  Permission<p>Say whether testing is allowed.</p>
                </li>
                <li>
                  Contact<p>Tell people where to send reports.</p>
                </li>
              </ol>
              <Link className="guide" href="/docs/directives">
                Read the specification <ArrowUpRight />
              </Link>
            </div>
            <ExampleFile />
          </div>
        </section>
      </div>
      <section id="create">
        <div className="wrap">
          <h2>Create your hacker.txt</h2>
          <QuickPolicy />
        </div>
      </section>
      <aside className="wrap sponsor">
        <RotatingAd />
      </aside>
      <section className="publish">
        <div className="wrap">
          <div>
            <h2>Publish your file</h2>
            <ol>
              <li>Download hacker.txt</li>
              <li>Add it to your site’s root</li>
              <li>Open the public URL</li>
            </ol>
            <code>https://example.com/hacker.txt</code>
            <Link className="action" href="/docs">
              Read the guide <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

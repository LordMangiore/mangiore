import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { LANES } from '@/lib/lanes';

export const metadata: Metadata = {
  title: 'The Work',
  description:
    'The situations clients usually bring to Mangiore, and the kind of work that helps with each.',
  alternates: { canonical: '/work/' },
  openGraph: {
    type: 'website',
    title: 'The Work | Mangiore',
    description:
      'Common starting points, and what we do about each.',
    url: `${SITE.baseUrl}/work/`,
    images: [SITE.ogImage],
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="page-title">Where clients usually start</h1>
          <p className="page-lead">
            Our best public example is{' '}
            <a href={SITE.flagship.url} target="_blank" rel="noopener">
              {SITE.flagship.name}
            </a>
            , the product we build and run ourselves. Client work tends to begin
            with one of the situations below. If one sounds familiar, the link
            next to it explains what we&apos;d do.
          </p>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap">
          <div className="mirror">
            {LANES.map((l) => (
              <div className="mirror-row" key={l.slug}>
                <p className="mirror-you">{l.situation}</p>
                <a className="mirror-go" href={`/${l.slug}/`}>
                  {l.title} <span aria-hidden="true">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Not sure which one fits?</h2>
          <p>That&apos;s normal. Describe the problem and we&apos;ll figure it out together.</p>
          <a className="btn btn-light" href="/contact/">
            Get in touch
          </a>
        </div>
      </section>
    </>
  );
}

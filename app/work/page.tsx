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
            {LANES.map((l, i) => (
              <div className="mirror-row" key={l.slug}>
                <p className="mirror-you">{l.situation}</p>
                <svg className="route" aria-hidden="true" viewBox="0 0 240 90" fill="none" stroke="currentColor">
                  <circle cx="10" cy="45" r="5" />
                  <circle cx="10" cy="45" r="2" fill="currentColor" />
                  <path d={`M16 45 C${[70,80,160,120,65][i]} ${[-53,145,-25,126,64][i]} 130 ${[105,-16,2,70,-41][i]} 220 45`} strokeDasharray="7 3 1 3" />
                  {Array.from({length: 17}, (_, j) => (
                    <circle key={j} cx={32+j*11} cy={45+Math.sin(j*13+i)*31} r={j%5 ? .55 : 1.2} fill="currentColor" stroke="none" />
                  ))}
                  <g transform={`translate(223 45) rotate(${i*28})`}>
                    <circle r="14" strokeDasharray="22 2 4 5" />
                    <circle r="10" fill="currentColor" />
                    <path d="M-8 -1Q-6 -8 4 -7" stroke="var(--paper)" strokeWidth="2" />
                    {[-3,0,3,6].map(y => <path key={y} d={`M-8 ${y}q8 4 16 0`} stroke="var(--paper)" strokeWidth=".6"/>)}
                    {i%2 === 0 && <ellipse rx="17" ry="4" />}
                    <circle cx="-17" cy="-12" r={2+i/3} fill="currentColor" />
                  </g>
                </svg>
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

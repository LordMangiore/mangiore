import Plate from '@/components/Plate';
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { PRINCIPLES } from '@/lib/principles';

export const metadata: Metadata = {
  title: 'Approach',
  description:
    'How Mangiore works: we run our own product, agree on quality targets up front, give design and reliability equal attention, and are honest about shortcuts.',
  alternates: { canonical: '/approach/' },
  openGraph: {
    type: 'article',
    title: 'Approach | Mangiore',
    description:
      'Four things that shape how we work with clients.',
    url: `${SITE.baseUrl}/approach/`,
    images: [SITE.ogImage],
  },
};

export default function ApproachPage() {
  return (
    <>
      <section className="page-hero illustrated">
        <div className="wrap">
          <Plate name="observations" />
          <div>
          <h1 className="page-title">How we work</h1>
          <p className="page-lead">
            Most problems in software projects start long before the code, with
            small compromises nobody quite decided to make. These are the habits
            we use to avoid that.
          </p>
          </div>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap">
          <ol className="approach-list">
            {PRINCIPLES.map((p) => (
              <li className="approach-item" key={p.code}>
                <h2>{p.title}</h2>
                <div className="approach-body">
                  {p.long.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Want to work this way?</h2>
          <p>Tell us what you&apos;re working on.</p>
          <a className="btn btn-light" href="/contact/">
            Get in touch
          </a>
        </div>
      </section>
    </>
  );
}

import Plate from '@/components/Plate';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE } from '@/lib/site';
import { LANES, getLane, otherLanes } from '@/lib/lanes';

export function generateStaticParams() {
  return LANES.map((l) => ({ lane: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lane: string }>;
}): Promise<Metadata> {
  const { lane: slug } = await params;
  const lane = getLane(slug);
  if (!lane) return {};
  return {
    // metaTitle already carries the brand, so bypass the layout template.
    title: { absolute: lane.metaTitle },
    description: lane.metaDescription,
    alternates: { canonical: `/${lane.slug}/` },
    openGraph: {
      type: 'article',
      title: lane.metaTitle,
      description: lane.metaDescription,
      url: `${SITE.baseUrl}/${lane.slug}/`,
      images: [SITE.ogImage],
    },
  };
}

export default async function LanePage({
  params,
}: {
  params: Promise<{ lane: string }>;
}) {
  const { lane: slug } = await params;
  const lane = getLane(slug);
  if (!lane) notFound();

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: lane.title,
    serviceType: lane.title,
    description: lane.metaDescription,
    url: `${SITE.baseUrl}/${lane.slug}/`,
    provider: {
      '@type': 'Organization',
      name: SITE.legalName,
      url: SITE.baseUrl,
    },
    areaServed: 'US',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="page-hero illustrated">
        <div className="wrap">
          <Plate name={lane.slug} />
          <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/#services">Services</a>
          </nav>
          <h1 className="page-title">{lane.title}</h1>
          <p className="page-lead">{lane.lead}</p>
          </div>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap lane-body">
          <div className="prose">
            {lane.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div>
            <h2 className="side-h">What&apos;s included</h2>
            <dl className="included">
              {lane.included.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Sound like what you need?</h2>
          <p>Tell us a little about the project and we&apos;ll take it from there.</p>
          <a className="btn btn-light" href="/contact/">
            Get in touch
          </a>
        </div>
      </section>

      <section className="related">
        <div className="wrap">
          <h2 className="sec-title">Other services</h2>
          <ul className="lanes">
            {otherLanes(lane.slug).map((l) => (
              <li key={l.slug}>
                <a className="lane" href={`/${l.slug}/`}>
                  <h3>{l.title}</h3>
                  <p>{l.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

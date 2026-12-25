import Traveler from '@/components/fall/Traveler';
import Plate from '@/components/Plate';
import Fall from '@/components/fall/Fall';
import { SITE } from '@/lib/site';
import { LANES } from '@/lib/lanes';
import { PRINCIPLES } from '@/lib/principles';

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.baseUrl,
  email: SITE.email,
  description: SITE.description,
  slogan: 'We build great digital things. We ship our own to prove it.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'MO',
    addressCountry: 'US',
  },
  makesOffer: LANES.map((l) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: l.title, url: `${SITE.baseUrl}/${l.slug}/` },
  })),
  owns: {
    '@type': 'SoftwareApplication',
    name: SITE.flagship.name,
    applicationCategory: 'EducationalApplication',
    url: SITE.flagship.url,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <Fall>
        <section className="hero">
          <div aria-hidden="true" className="exit" />
          <div className="arrival"><Traveler pose="exit" /></div>
          <div className="wrap">
            <p className="dragged">
              Ope, sorry, we dragged you in here. But while you’re here&hellip;
            </p>
            <h1>We design, build, <br />and run software.</h1>
            <p className="sub">
              Mangiore is a small product studio near St. Louis. We build web
              apps and platforms, connect the systems a business already runs on,
              and help established companies catch up online. We also run our own
              product, {SITE.flagship.name}, so we live with the same decisions we
              make for clients.
            </p>
            <div className="actions">
              <a className="btn btn-solid" href="/contact/">
                Start a project
              </a>
              <a className="text-link" href="#services">
                See what we do
              </a>
            </div>
          </div>
        </section>
      </Fall>

      <section id="services" className="services">
        <div className="wrap">
          <h2 className="sec-title">What we do</h2>
          <ul className="lanes">
            {LANES.map((l) => (
              <li key={l.slug}>
                <a className="lane" href={`/${l.slug}/`}>
                  <Plate name={l.slug} />
                  <div><h3>{l.title}</h3>
                    <p>{l.summary}</p></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flagship" id="flagship">
        <div className="wrap flag-grid">
          <div>
            <p className="kicker">Our own product</p>
            <h2 className="flag-name">{SITE.flagship.name}</h2>
            <p>
              {SITE.flagship.name} turns your notes and readings into study
              decks, with a narrator that walks you through them. We designed
              it, built it, and keep it running, which is where most of our
              opinions about software come from.
            </p>
            <p className="flag-cta">
              <a href={SITE.flagship.url} target="_blank" rel="noopener">
                Visit {SITE.flagship.domain}
              </a>
            </p>
          </div>
          <Plate name="deck" />
          <dl className="flag-spec">
            <div>
              <dt>Category</dt>
              <dd>{SITE.flagship.category}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{SITE.flagship.status}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{SITE.flagship.platform}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="approach">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sec-title">How we work</h2>
            <a className="text-link" href="/approach/">
              More on our approach
            </a>
          </div>
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <div className="principle" key={p.code}>
                <h3>{p.title}</h3>
                <p>{p.short}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band distant">
        <div className="wrap">
          <h2>Have a project in mind?</h2>
          <p>
            Send a short note about what you&apos;re working on. We usually
            reply within a day.
          </p>
          <a className="btn btn-light" href="/contact/">
            Get in touch
          </a>
        </div>
      </section>
    </>
  );
}

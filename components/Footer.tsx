import { SITE } from '@/lib/site';
import { LANES } from '@/lib/lanes';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-id">
            <div className="foot-brand">{SITE.name}</div>
            <p>
              A product studio in {SITE.location}.
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <nav className="foot-col" aria-label="Services">
            <h2>Services</h2>
            {LANES.map((l) => (
              <a key={l.slug} href={`/${l.slug}/`}>
                {l.title}
              </a>
            ))}
          </nav>
          <nav className="foot-col" aria-label="Studio">
            <h2>Studio</h2>
            <a href="/work/">Work</a>
            <a href="/approach/">Approach</a>
            <a href={SITE.flagship.url} target="_blank" rel="noopener">
              {SITE.flagship.name}
            </a>
            <a href="/contact/">Contact</a>
          </nav>
        </div>
        <p className="foot-meta">
          © {year} {SITE.legalName}
        </p>
      </div>
    </footer>
  );
}

import Traveler from '@/components/fall/Traveler';
import { SITE } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="missing">
      <div className="wrap">
        <div className="adrift" aria-hidden="true">
          <svg viewBox="0 0 500 340" fill="none" stroke="currentColor">
            <path id="cord" d="M378 156C320 184 235 344 121 257S197 117 172 212S14 169 64 51" strokeWidth="6" />
            <use href="#cord" stroke="var(--paper)" strokeWidth="2" strokeDasharray="4 1" />
            <path d="M64 51l6-13q14-9 9 1l-4 6" strokeWidth="4" />
          </svg>
          <Traveler pose="lost" />
        </div>
        <div>
          <p className="kicker">404</p>
          <h1 className="page-title">Ope. Nothing out here.</h1>
        <p className="page-lead">
          The link may be out of date, or the page may have moved. Try the
          homepage instead.
        </p>

        <div className="actions">
          <a className="btn btn-solid" href="/">
            Back to {SITE.name}
          </a>
        </div>

        <p style={{ marginTop: '1.5rem' }}>
          <a className="text-link" href="/lab/">
            &hellip; or slip into the lab &rarr;
          </a>
        </p>
        </div>
      </div>
    </section>
  );
}

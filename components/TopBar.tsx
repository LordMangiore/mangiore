import { SITE } from '@/lib/site';

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href="/">
          {SITE.name}
        </a>
        <div className="topbar-right">
          {/* Below 620px the inline links collapse into this disclosure. No
              client JS: internal links are full page loads, so navigating
              closes it on its own. */}
          <details className="menu">
            <summary>Menu</summary>
            <nav className="menu-panel" aria-label="Menu">
              <a href="/work/">Work</a>
              <a href="/approach/">Approach</a>
              <a href={SITE.flagship.url} target="_blank" rel="noopener">
                {SITE.flagship.name}
              </a>
              <a href="/contact/">Contact</a>
            </nav>
          </details>
          <nav className="nav" aria-label="Primary">
            <a href="/work/">Work</a>
            <a href="/approach/">Approach</a>
            <a href={SITE.flagship.url} target="_blank" rel="noopener">
              {SITE.flagship.name}
            </a>
            <a href="/contact/">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

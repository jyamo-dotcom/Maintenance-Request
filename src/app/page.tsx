import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <div className="page-frame">
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Maintenance Request home">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Maintenance Request</span>
          </Link>
          <span className="header-label">Project starter</span>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              A clear place to begin
            </p>
            <h1 id="hero-title">Ready for what&apos;s next.</h1>
            <p className="hero-description">
              Your project is online and ready to take shape. This clean foundation
              gives you a simple starting point for the workflows you want to build.
            </p>
            <a
              className="text-link"
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noreferrer"
            >
              Explore the Next.js docs <span aria-hidden="true">↗</span>
            </a>
          </div>

          <aside className="foundation-card" aria-label="Project foundation">
            <div className="card-heading">
              <span className="card-kicker">Project foundation</span>
              <span className="card-index">01 / 01</span>
            </div>
            <div className="foundation-intro">
              <span className="foundation-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <div>
                <p className="foundation-title">A clean slate</p>
                <p className="foundation-note">The core app is ready to extend.</p>
              </div>
            </div>
            <dl className="stack-list">
              <div>
                <dt>Framework</dt>
                <dd>Next.js 16</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>TypeScript</dd>
              </div>
              <div>
                <dt>Styling</dt>
                <dd>Tailwind CSS</dd>
              </div>
            </dl>
          </aside>
        </section>

        <footer className="site-footer">
          <p>
            Connected repository <span aria-hidden="true">·</span>{" "}
            <a
              href="https://github.com/jyamo-dotcom/Maintenance-Request"
              target="_blank"
              rel="noreferrer"
            >
              jyamo-dotcom/Maintenance-Request
            </a>
          </p>
          <span className="footer-version">Foundation · 0.1</span>
        </footer>
      </div>
    </main>
  );
}

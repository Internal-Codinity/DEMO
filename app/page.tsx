import Link from "next/link"
import { frontendApps, getFrontendUrl, serviceApps } from "@/lib/platform"

export default function HomePage() {
  const shellPort = process.env.SHELL_PORT ?? "3000"

  return (
    <main className="shell-page">
      <section className="hero-card">
        <p className="eyebrow">Platform workspace</p>
        <h1>CODUNITY app router</h1>
        <p className="hero-copy">
          All UI repos stay intact, but they now sit behind one root workspace and one routing
          surface. Run <code>npm install</code>, then <code>npm run dev:all</code>, and open the
          shell at <code>http://localhost:{shellPort}</code>.
        </p>
        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-value">{frontendApps.length}</span>
            <span className="stat-label">frontend apps</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{serviceApps.length}</span>
            <span className="stat-label">backend or data workspaces</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <p className="eyebrow">Navigate</p>
            <h2>Frontend modules</h2>
          </div>
          <p className="section-copy">
            Each card opens the existing app inside the shell and keeps its original codebase
            untouched.
          </p>
        </div>
        <div className="card-grid">
          {frontendApps.map((app) => (
            <article className="app-card" key={app.slug}>
              <div className="card-meta">
                <span>{app.runtime}</span>
                <span>{app.workspace}</span>
              </div>
              <h3>{app.title}</h3>
              <p>{app.sourcePath}</p>
              <div className="card-actions">
                <Link className="button button-primary" href={`/apps/${app.slug}`}>
                  Open in shell
                </Link>
                <a
                  className="button button-secondary"
                  href={getFrontendUrl(app.port)}
                  rel="noreferrer"
                  target="_blank"
                >
                  Direct app
                </a>
              </div>
              <code className="command-preview">
                npm run dev --workspace {app.workspace} -- --port {app.port}
              </code>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Backend and data packages</h2>
          </div>
          <p className="section-copy">
            These are part of the same workspace install but are not embedded in the shell because
            they are service packages rather than pages.
          </p>
        </div>
        <div className="service-grid">
          {serviceApps.map((service) => (
            <article className="service-card" key={service.workspace}>
              <h3>{service.title}</h3>
              <p>{service.sourcePath}</p>
              <code className="command-preview">{service.script}</code>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

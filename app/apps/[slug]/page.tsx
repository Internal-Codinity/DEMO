import Link from "next/link"
import { notFound } from "next/navigation"
import { frontendApps, getFrontendApp, getFrontendUrl } from "@/lib/platform"

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const app = getFrontendApp(slug)

  if (!app) {
    return {
      title: "App not found"
    }
  }

  return {
    title: `${app.title} | Codunity Platform Router`
  }
}

export default async function AppViewerPage({ params }: PageProps) {
  const { slug } = await params
  const app = getFrontendApp(slug)

  if (!app) {
    notFound()
  }

  return (
    <main className="viewer-page">
      <header className="viewer-header">
        <div className="viewer-title-block">
          <p className="eyebrow">Embedded module</p>
          <h1>{app.title}</h1>
          <p className="viewer-copy">
            This shell preserves the original app by loading it from its own dev server on port{" "}
            <code>{app.port}</code>.
          </p>
        </div>
        <div className="viewer-actions">
          <Link className="button button-secondary" href="/">
            Back to router
          </Link>
          <a
            className="button button-primary"
            href={getFrontendUrl(app.port)}
            rel="noreferrer"
            target="_blank"
          >
            Open direct
          </a>
        </div>
      </header>

      <section className="switcher-strip">
        {frontendApps.map((item) => (
          <Link
            className={`switch-pill${item.slug === app.slug ? " switch-pill-active" : ""}`}
            href={`/apps/${item.slug}`}
            key={item.slug}
          >
            {item.title}
          </Link>
        ))}
      </section>

      <section className="viewer-surface">
        <div className="viewer-meta">
          <span>{app.workspace}</span>
          <span>{app.sourcePath}</span>
          <span>{app.runtime}</span>
        </div>
        <iframe
          className="shell-frame"
          src={getFrontendUrl(app.port)}
          title={app.title}
        />
      </section>
    </main>
  )
}

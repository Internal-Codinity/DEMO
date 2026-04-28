import platformApps from "@/platform.apps.json"

type FrontendApp = {
  slug: string
  title: string
  workspace: string
  sourcePath: string
  port: number
  runtime: string
}

type ServiceApp = {
  title: string
  workspace: string
  sourcePath: string
  script: string
}

type PlatformManifest = {
  frontends: FrontendApp[]
  services: ServiceApp[]
}

const manifest = platformApps as PlatformManifest

export const frontendApps = manifest.frontends
export const serviceApps = manifest.services

export function getFrontendApp(slug: string) {
  return frontendApps.find((app) => app.slug === slug)
}

export function getFrontendUrl(port: number) {
  return `http://127.0.0.1:${port}`
}

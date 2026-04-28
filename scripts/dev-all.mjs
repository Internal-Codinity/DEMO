import { readFile } from "node:fs/promises"
import { spawn } from "node:child_process"
import { fileURLToPath } from "node:url"
import path from "node:path"
import process from "node:process"

const npmBin = process.platform === "win32" ? "npm.cmd" : "npm"
const rootDir = path.dirname(fileURLToPath(new URL("../package.json", import.meta.url)))
const manifestPath = new URL("../platform.apps.json", import.meta.url)
const manifest = JSON.parse(await readFile(manifestPath, "utf8"))
const frontends = manifest.frontends ?? []
const children = []
let shuttingDown = false

const processes = [
  {
    label: "platform-shell",
    args: ["run", "dev:shell"]
  },
  ...frontends.map((app) => ({
    label: app.slug,
    args: ["run", "dev", "--workspace", app.workspace, "--", "--port", String(app.port)]
  }))
]

function stopAll(exitCode = 0) {
  if (shuttingDown) {
    return
  }

  shuttingDown = true

  for (const child of children) {
    if (!child.killed) {
      child.kill("SIGTERM")
    }
  }

  setTimeout(() => {
    process.exit(exitCode)
  }, 100)
}

process.on("SIGINT", () => stopAll(0))
process.on("SIGTERM", () => stopAll(0))

for (const proc of processes) {
  console.log(`[workspace] starting ${proc.label}`)
  const child = spawn(npmBin, proc.args, {
    cwd: rootDir,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_IGNORE_INCORRECT_LOCKFILE: "1"
    }
  })

  child.on("exit", (code, signal) => {
    if (shuttingDown) {
      return
    }

    if (signal) {
      console.error(`[workspace] ${proc.label} stopped with signal ${signal}`)
      stopAll(1)
      return
    }

    if (code !== 0) {
      console.error(`[workspace] ${proc.label} exited with code ${code}`)
      stopAll(code ?? 1)
    }
  })

  children.push(child)
}

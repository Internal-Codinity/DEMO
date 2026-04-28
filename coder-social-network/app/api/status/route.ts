import { NextResponse } from "next/server"

export async function GET() {
  // In a real application, you would check various services
  // like database, external APIs, etc.
  const status = {
    api: {
      status: "operational",
      latency: "24ms",
      uptime: "99.99%",
    },
    database: {
      status: "operational",
      latency: "45ms",
      uptime: "99.95%",
    },
    search: {
      status: "operational",
      latency: "120ms",
      uptime: "99.90%",
    },
    storage: {
      status: "operational",
      latency: "65ms",
      uptime: "99.99%",
    },
    auth: {
      status: "operational",
      latency: "35ms",
      uptime: "99.99%",
    },
    lastUpdated: new Date().toISOString(),
  }

  return NextResponse.json(status)
}

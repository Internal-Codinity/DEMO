import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, AlertTriangle, XCircle, Bell, ArrowUpRight, RefreshCcw } from "lucide-react"

export default function StatusPage() {
  const services = [
    {
      name: "API",
      status: "operational",
      uptime: "99.99%",
      lastIncident: "30 days ago",
    },
    {
      name: "Dashboard",
      status: "operational",
      uptime: "99.98%",
      lastIncident: "45 days ago",
    },
    {
      name: "Webhooks",
      status: "degraded",
      uptime: "99.5%",
      lastIncident: "Ongoing",
      details: "Experiencing delays in webhook delivery. We're working on a fix.",
    },
    {
      name: "Authentication",
      status: "operational",
      uptime: "100%",
      lastIncident: "90 days ago",
    },
    {
      name: "Database",
      status: "operational",
      uptime: "99.95%",
      lastIncident: "15 days ago",
    },
  ]

  const regions = [
    {
      name: "US East (N. Virginia)",
      status: "operational",
      latency: "45ms",
    },
    {
      name: "US West (Oregon)",
      status: "operational",
      latency: "65ms",
    },
    {
      name: "EU (Ireland)",
      status: "operational",
      latency: "85ms",
    },
    {
      name: "Asia Pacific (Tokyo)",
      status: "operational",
      latency: "120ms",
    },
    {
      name: "Asia Pacific (Singapore)",
      status: "degraded",
      latency: "180ms",
      details: "Higher than normal latency",
    },
  ]

  const incidents = [
    {
      id: "INC-2023-06-01",
      title: "Webhook Delivery Delays",
      status: "investigating",
      date: "June 1, 2023",
      time: "10:30 AM UTC",
      updates: [
        {
          timestamp: "10:30 AM UTC",
          message: "We're investigating delays in webhook delivery.",
        },
        {
          timestamp: "11:15 AM UTC",
          message: "We've identified the issue and are working on a fix.",
        },
      ],
      affected: ["Webhooks"],
    },
    {
      id: "INC-2023-05-15",
      title: "API Rate Limiting Issues",
      status: "resolved",
      date: "May 15, 2023",
      time: "3:45 PM UTC",
      resolved: "May 15, 2023 at 5:30 PM UTC",
      updates: [
        {
          timestamp: "3:45 PM UTC",
          message: "We're investigating issues with API rate limiting.",
        },
        {
          timestamp: "4:20 PM UTC",
          message: "We've identified the issue and are implementing a fix.",
        },
        {
          timestamp: "5:30 PM UTC",
          message: "The issue has been resolved. API rate limiting is now functioning normally.",
        },
      ],
      affected: ["API"],
    },
    {
      id: "INC-2023-04-10",
      title: "Dashboard Outage",
      status: "resolved",
      date: "April 10, 2023",
      time: "8:15 AM UTC",
      resolved: "April 10, 2023 at 9:45 AM UTC",
      updates: [
        {
          timestamp: "8:15 AM UTC",
          message: "We're investigating an outage affecting the dashboard.",
        },
        {
          timestamp: "8:45 AM UTC",
          message: "We've identified the issue and are implementing a fix.",
        },
        {
          timestamp: "9:45 AM UTC",
          message: "The issue has been resolved. The dashboard is now functioning normally.",
        },
      ],
      affected: ["Dashboard"],
    },
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case "operational":
        return (
          <Badge variant="outline" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Operational
          </Badge>
        )
      case "degraded":
        return (
          <Badge variant="outline" className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/20">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Degraded
          </Badge>
        )
      case "outage":
        return (
          <Badge variant="outline" className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20">
            <XCircle className="h-3 w-3 mr-1" />
            Outage
          </Badge>
        )
      case "investigating":
        return (
          <Badge variant="outline" className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/20">
            <Clock className="h-3 w-3 mr-1" />
            Investigating
          </Badge>
        )
      case "resolved":
        return (
          <Badge variant="outline" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Resolved
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Status & Monitoring</h1>
        <p className="text-xl text-muted-foreground">Check the status of our services and systems</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Current status of our services</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-1">
                <RefreshCcw className="h-4 w-4" />
                Refresh
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <h3 className="font-medium">{service.name}</h3>
                      {service.details && <p className="text-sm text-muted-foreground mt-1">{service.details}</p>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right text-sm hidden md:block">
                        <div>Uptime: {service.uptime}</div>
                        <div className="text-muted-foreground">Last incident: {service.lastIncident}</div>
                      </div>
                      {getStatusBadge(service.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Last updated: 5 minutes ago</span>
                </div>
                <Button variant="link" size="sm" className="gap-1" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    View Historical Uptime
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Incidents</CardTitle>
              <CardDescription>Current and recent incidents affecting our services</CardDescription>
            </CardHeader>
            <CardContent>
              {incidents.filter((i) => i.status === "investigating").length > 0 ? (
                <div className="space-y-6">
                  {incidents
                    .filter((i) => i.status === "investigating")
                    .map((incident) => (
                      <div key={incident.id} className="border rounded-lg p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <h3 className="font-medium">{incident.title}</h3>
                          {getStatusBadge(incident.status)}
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {incident.affected.map((service) => (
                            <Badge key={service} variant="outline">
                              {service}
                            </Badge>
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground mb-4">
                          Reported on {incident.date} at {incident.time}
                        </div>
                        <div className="space-y-3">
                          {incident.updates.map((update, index) => (
                            <div key={index} className="border-l-2 border-muted pl-3 py-1">
                              <div className="text-sm font-medium">{update.timestamp}</div>
                              <div className="text-sm">{update.message}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="flex items-center justify-center p-6 border rounded-lg">
                  <div className="text-center">
                    <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                    <h3 className="font-medium text-lg mb-1">All Systems Operational</h3>
                    <p className="text-muted-foreground">There are no active incidents at this time.</p>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View Incident History</a>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
              <CardDescription>Recently resolved incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incidents
                  .filter((i) => i.status === "resolved")
                  .map((incident) => (
                    <div key={incident.id} className="border rounded-lg p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="font-medium">{incident.title}</h3>
                        {getStatusBadge(incident.status)}
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        Reported on {incident.date} at {incident.time}
                        <br />
                        Resolved on {incident.resolved}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {incident.affected.map((service) => (
                          <Badge key={service} variant="outline">
                            {service}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="link" className="p-0 h-auto mt-2" asChild>
                        <a href={`/incidents/${incident.id}`}>View Incident Details</a>
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Regional Status</CardTitle>
              <CardDescription>Status by geographic region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {regions.map((region) => (
                  <div
                    key={region.name}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <h3 className="font-medium">{region.name}</h3>
                      {region.details && <p className="text-sm text-muted-foreground mt-1">{region.details}</p>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right text-sm">
                        <div>Latency: {region.latency}</div>
                      </div>
                      {getStatusBadge(region.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Status</CardTitle>
              <CardDescription>Current API performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Average Response Time</h3>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">75ms</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "15%" }}></div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Success Rate</h3>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">99.8%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "99.8%" }}></div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Rate Limit Usage</h3>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">45%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: "45%" }}></div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View Detailed Metrics</a>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status Notifications</CardTitle>
              <CardDescription>Get notified about service disruptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Subscribe to receive notifications about service disruptions and maintenance windows.
                </p>
                <div className="flex items-center gap-2">
                  <Button className="w-full" asChild>
                    <a href="#">
                      <Bell className="mr-2 h-4 w-4" />
                      Subscribe to Updates
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scheduled Maintenance</CardTitle>
              <CardDescription>Upcoming maintenance windows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4">
                <h3 className="font-medium">Database Optimization</h3>
                <div className="text-sm text-muted-foreground mt-1 mb-2">June 15, 2023 from 2:00 AM to 4:00 AM UTC</div>
                <p className="text-sm mb-2">
                  We will be performing database optimization to improve performance. You may experience brief periods
                  of increased latency.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Database</Badge>
                  <Badge variant="outline">API</Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View All Scheduled Maintenance</a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

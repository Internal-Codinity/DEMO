"use client"

import { useState } from "react"
import {
  Database,
  Globe,
  Play,
  Pause,
  RefreshCw,
  Terminal,
  Settings,
  Shield,
  Clock,
  Activity,
  ChevronRight,
  FileText,
  Download,
  Upload,
  Cpu,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

interface ServerViewProps {
  serverId: string | null
}

// Sample server data
const serverData = {
  personal: {
    name: "Personal",
    status: "running",
    type: "Node.js",
    region: "us-east-1",
    uptime: "3d 12h 45m",
    cpu: 24,
    memory: 512,
    memoryTotal: 2048,
    disk: 2.1,
    diskTotal: 10,
    network: 1.2,
  },
  "team-alpha": {
    name: "Team Alpha",
    status: "running",
    type: "Python",
    region: "eu-west-1",
    uptime: "5d 8h 12m",
    cpu: 42,
    memory: 1024,
    memoryTotal: 4096,
    disk: 5.3,
    diskTotal: 20,
    network: 2.8,
  },
  "project-x": {
    name: "Project X",
    status: "stopped",
    type: "Go",
    region: "ap-southeast-1",
    uptime: "0d 0h 0m",
    cpu: 0,
    memory: 0,
    memoryTotal: 2048,
    disk: 1.5,
    diskTotal: 10,
    network: 0,
  },
  "dev-ops": {
    name: "DevOps",
    status: "running",
    type: "Docker",
    region: "us-west-2",
    uptime: "12d 5h 33m",
    cpu: 68,
    memory: 3072,
    memoryTotal: 8192,
    disk: 15.8,
    diskTotal: 50,
    network: 5.4,
  },
  frontend: {
    name: "Frontend",
    status: "running",
    type: "Static",
    region: "eu-central-1",
    uptime: "8d 14h 22m",
    cpu: 12,
    memory: 256,
    memoryTotal: 1024,
    disk: 0.8,
    diskTotal: 5,
    network: 3.6,
  },
}

// Sample logs data
const logs = [
  { time: "10:15:32", level: "INFO", message: "Server started on port 3000" },
  { time: "10:15:33", level: "INFO", message: "Connected to database" },
  { time: "10:16:01", level: "INFO", message: "User authenticated: john@example.com" },
  { time: "10:16:45", level: "WARN", message: "High memory usage detected" },
  { time: "10:17:12", level: "INFO", message: "API request: GET /api/users" },
  { time: "10:18:03", level: "ERROR", message: "Failed to connect to external API" },
  { time: "10:18:30", level: "INFO", message: "Retrying connection..." },
  { time: "10:18:35", level: "INFO", message: "Connection established" },
  { time: "10:19:01", level: "INFO", message: "User logged out: john@example.com" },
]

// Sample environment variables
const envVars = [
  { key: "PORT", value: "3000" },
  { key: "NODE_ENV", value: "development" },
  { key: "DATABASE_URL", value: "postgres://user:****@localhost:5432/db" },
  { key: "API_KEY", value: "********" },
  { key: "REDIS_URL", value: "redis://localhost:6379" },
  { key: "LOG_LEVEL", value: "info" },
]

export function ServerView({ serverId }: ServerViewProps) {
  const [activeTab, setActiveTab] = useState("overview")

  // If no server is selected, show a list of servers
  if (!serverId || !serverData[serverId as keyof typeof serverData]) {
    return (
      <div className="h-full overflow-auto p-6">
        <h1 className="mb-6 text-2xl font-bold">Servers</h1>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(serverData).map(([id, server]) => (
            <Card key={id} className="bg-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{server.name}</CardTitle>
                  <Badge variant={server.status === "running" ? "default" : "secondary"} className="px-2 py-0">
                    {server.status}
                  </Badge>
                </div>
                <CardDescription>
                  {server.type} • {server.region}
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">CPU</span>
                    <span className="text-sm">{server.cpu}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full bg-primary" style={{ width: `${server.cpu}%` }} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Memory</span>
                    <span className="text-sm">
                      {server.memory}MB / {server.memoryTotal}MB
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${(server.memory / server.memoryTotal) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant={server.status === "running" ? "destructive" : "default"} size="sm" className="mr-2">
                  {server.status === "running" ? (
                    <>
                      <Pause className="mr-2 h-4 w-4" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Start
                    </>
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="mr-2 h-4 w-4" />
                  Configure
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // Show selected server details
  const server = serverData[serverId as keyof typeof serverData]

  return (
    <div className="h-full overflow-auto p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{server.name}</h1>
            <Badge variant={server.status === "running" ? "default" : "secondary"} className="px-2 py-0">
              {server.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            {server.type} • {server.region}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant={server.status === "running" ? "destructive" : "default"} className="gap-2">
            {server.status === "running" ? (
              <>
                <Pause className="h-4 w-4" />
                Stop Server
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Server
              </>
            )}
          </Button>

          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Restart
          </Button>

          <Button variant="outline" className="gap-2">
            <Terminal className="h-4 w-4" />
            SSH
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="environment">Environment</TabsTrigger>
          <TabsTrigger value="networking">Networking</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">CPU Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Cpu className="mr-2 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Usage</span>
                      <span className="text-xs">{server.cpu}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full bg-primary" style={{ width: `${server.cpu}%` }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Memory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Database className="mr-2 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Usage</span>
                      <span className="text-xs">
                        {server.memory}MB / {server.memoryTotal}MB
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(server.memory / server.memoryTotal) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Disk</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Usage</span>
                      <span className="text-xs">
                        {server.disk}GB / {server.diskTotal}GB
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(server.disk / server.diskTotal) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Network</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Traffic</span>
                      <span className="text-xs">{server.network}MB/s</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Download className="mr-1 h-3 w-3" />
                        <span>{(server.network * 0.7).toFixed(1)}MB/s</span>
                      </div>
                      <div className="flex items-center">
                        <Upload className="mr-1 h-3 w-3" />
                        <span>{(server.network * 0.3).toFixed(1)}MB/s</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Server Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <span className="text-sm font-medium capitalize">{server.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Type</span>
                    <span className="text-sm font-medium">{server.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Region</span>
                    <span className="text-sm font-medium">{server.region}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">IP Address</span>
                    <span className="text-sm font-medium">192.168.1.1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Hostname</span>
                    <span className="text-sm font-medium">{serverId}.devos.cloud</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Created</span>
                    <span className="text-sm font-medium">May 10, 2023</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Uptime & Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-primary">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{server.uptime}</p>
                    <p className="text-sm text-muted-foreground">Since last restart</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Response Time</span>
                      <span className="text-sm">42ms</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full w-[15%] bg-primary" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Availability</span>
                      <span className="text-sm">99.98%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full w-[99.98%] bg-primary" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Activity className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm">Server restarted</p>
                    <p className="text-xs text-muted-foreground">3 days ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Activity className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm">Memory limit increased from 1GB to 2GB</p>
                    <p className="text-xs text-muted-foreground">5 days ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Activity className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm">New environment variable added: REDIS_URL</p>
                    <p className="text-xs text-muted-foreground">1 week ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Activity className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm">Server created</p>
                    <p className="text-xs text-muted-foreground">2 weeks ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card className="bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Server Logs</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download Logs
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="terminal h-[500px] overflow-auto rounded bg-secondary p-4 font-mono text-xs">
                {logs.map((log, index) => (
                  <div key={index} className="mb-1">
                    <span className="text-muted-foreground">[{log.time}]</span>{" "}
                    <span
                      className={
                        log.level === "ERROR"
                          ? "text-red-400"
                          : log.level === "WARN"
                            ? "text-yellow-400"
                            : "text-muted-foreground"
                      }
                    >
                      {log.level}
                    </span>{" "}
                    <span>{log.message}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="environment" className="mt-4">
          <Card className="bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Environment Variables</CardTitle>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Variable
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-sm">
                {envVars.map((env, index) => (
                  <div key={index} className="flex justify-between rounded bg-secondary p-3">
                    <span className="text-muted-foreground">{env.key}</span>
                    <span>{env.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="networking" className="mt-4">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Network Configuration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-sm font-medium">Endpoints</h3>
                  <div className="rounded-md border border-border">
                    <div className="flex items-center justify-between border-b border-border p-3">
                      <div>
                        <p className="font-medium">HTTP</p>
                        <p className="text-sm text-muted-foreground">Port 80</p>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                    <div className="flex items-center justify-between border-b border-border p-3">
                      <div>
                        <p className="font-medium">HTTPS</p>
                        <p className="text-sm text-muted-foreground">Port 443</p>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3">
                      <div>
                        <p className="font-medium">SSH</p>
                        <p className="text-sm text-muted-foreground">Port 22</p>
                      </div>
                      <Badge variant="outline">Restricted</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-medium">Domains</h3>
                  <div className="rounded-md border border-border">
                    <div className="flex items-center justify-between border-b border-border p-3">
                      <div>
                        <p className="font-medium">{serverId}.devos.cloud</p>
                        <p className="text-sm text-muted-foreground">Primary Domain</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-center justify-between p-3">
                      <div>
                        <p className="font-medium">Add Custom Domain</p>
                        <p className="text-sm text-muted-foreground">Connect your own domain</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-sm font-medium">Access Control</h3>
                  <div className="rounded-md border border-border">
                    <div className="flex items-center justify-between border-b border-border p-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">IP Restrictions</p>
                          <p className="text-sm text-muted-foreground">Limit access by IP address</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">SSH Keys</p>
                          <p className="text-sm text-muted-foreground">Manage authorized SSH keys</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-medium">Firewall</h3>
                  <div className="rounded-md border border-border">
                    <div className="flex items-center justify-between border-b border-border p-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Firewall Rules</p>
                          <p className="text-sm text-muted-foreground">3 active rules</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">DDoS Protection</p>
                          <p className="text-sm text-muted-foreground">Advanced protection enabled</p>
                        </div>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

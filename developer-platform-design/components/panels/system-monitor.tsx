"use client"

import { useState, useEffect } from "react"
import { Cpu, HardDrive, Activity, Wifi, BarChart2, Table2, AlertTriangle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface SystemStats {
  cpu: {
    usage: number
    temperature: number
    cores: number[]
  }
  memory: {
    used: number
    total: number
    percent: number
  }
  disk: {
    used: number
    total: number
    percent: number
    read: number
    write: number
  }
  network: {
    download: number
    upload: number
    latency: number
  }
  uptime: string
  alerts: Array<{
    id: string
    type: "warning" | "error" | "info"
    message: string
    time: string
  }>
}

// Generate random system stats
const generateRandomStats = (): SystemStats => {
  const cpuUsage = Math.floor(Math.random() * 40) + 10
  const memoryUsed = Math.floor(Math.random() * 4) + 4
  const memoryTotal = 16
  const diskUsed = Math.floor(Math.random() * 200) + 300
  const diskTotal = 1000

  return {
    cpu: {
      usage: cpuUsage,
      temperature: Math.floor(Math.random() * 20) + 40,
      cores: Array(8)
        .fill(0)
        .map(() => Math.floor(Math.random() * 100)),
    },
    memory: {
      used: memoryUsed,
      total: memoryTotal,
      percent: (memoryUsed / memoryTotal) * 100,
    },
    disk: {
      used: diskUsed,
      total: diskTotal,
      percent: (diskUsed / diskTotal) * 100,
      read: Math.floor(Math.random() * 50) + 10,
      write: Math.floor(Math.random() * 30) + 5,
    },
    network: {
      download: Math.floor(Math.random() * 10) + 1,
      upload: Math.floor(Math.random() * 5) + 0.5,
      latency: Math.floor(Math.random() * 50) + 10,
    },
    uptime: "3d 12h 45m",
    alerts:
      Math.random() > 0.7
        ? [
            {
              id: "alert-1",
              type: "warning",
              message: "High CPU usage detected",
              time: "2 minutes ago",
            },
          ]
        : [],
  }
}

interface SystemMonitorProps {
  refreshInterval?: number
  showAlerts?: boolean
}

export function SystemMonitor({ refreshInterval = 2000, showAlerts = true }: SystemMonitorProps) {
  const [stats, setStats] = useState<SystemStats>(generateRandomStats())
  const [view, setView] = useState<"graph" | "table">("graph")
  const [isPaused, setIsPaused] = useState(false)
  const [showThresholds, setShowThresholds] = useState(true)

  // Update stats periodically
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setStats(generateRandomStats())
    }, refreshInterval)

    return () => clearInterval(interval)
  }, [refreshInterval, isPaused])

  // CPU usage color based on threshold
  const getCpuColor = (usage: number) => {
    if (usage > 80) return "bg-red-500"
    if (usage > 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">System Monitor</CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <Switch id="pause-monitor" checked={!isPaused} onCheckedChange={(checked) => setIsPaused(!checked)} />
              <Label htmlFor="pause-monitor">Live Updates</Label>
            </div>
            <div className="flex">
              <Button
                variant={view === "graph" ? "default" : "outline"}
                size="sm"
                className="h-8 rounded-r-none"
                onClick={() => setView("graph")}
              >
                <BarChart2 className="h-4 w-4" />
              </Button>
              <Button
                variant={view === "table" ? "default" : "outline"}
                size="sm"
                className="h-8 rounded-l-none"
                onClick={() => setView("table")}
              >
                <Table2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="cpu">CPU</TabsTrigger>
            <TabsTrigger value="memory">Memory</TabsTrigger>
            <TabsTrigger value="disk">Disk & Network</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 pt-4">
            {showAlerts && stats.alerts.length > 0 && (
              <div className="mb-4 rounded-md bg-yellow-500/10 p-3 text-yellow-500">
                <div className="flex items-center">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  <div className="flex-1">
                    <p className="font-medium">{stats.alerts[0].message}</p>
                    <p className="text-xs">{stats.alerts[0].time}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="p-3 pb-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">CPU</CardTitle>
                    <Cpu className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-3">
                  <div className="text-2xl font-bold">{stats.cpu.usage}%</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Usage</span>
                      <span>{stats.cpu.usage}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full ${getCpuColor(stats.cpu.usage)}`}
                        style={{ width: `${stats.cpu.usage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">Temperature: {stats.cpu.temperature}°C</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-3 pb-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Memory</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-3">
                  <div className="text-2xl font-bold">{stats.memory.percent.toFixed(1)}%</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {stats.memory.used}GB / {stats.memory.total}GB
                      </span>
                      <span>{stats.memory.percent.toFixed(1)}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full bg-blue-500" style={{ width: `${stats.memory.percent}%` }}></div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    Available: {(stats.memory.total - stats.memory.used).toFixed(1)}GB
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-3 pb-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Disk</CardTitle>
                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-3">
                  <div className="text-2xl font-bold">{stats.disk.percent.toFixed(1)}%</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {stats.disk.used}GB / {stats.disk.total}GB
                      </span>
                      <span>{stats.disk.percent.toFixed(1)}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full bg-green-500" style={{ width: `${stats.disk.percent}%` }}></div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    I/O: {stats.disk.read}MB/s read, {stats.disk.write}MB/s write
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="p-3 pb-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Network</CardTitle>
                    <Wifi className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-3">
                  <div className="text-2xl font-bold">{stats.network.latency}ms</div>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Download</span>
                      <span>{stats.network.download}MB/s</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Upload</span>
                      <span>{stats.network.upload}MB/s</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Latency</span>
                      <span>{stats.network.latency}ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex items-center justify-between rounded-md bg-muted p-3">
              <div className="flex items-center">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">System Uptime</span>
              </div>
              <Badge variant="outline">{stats.uptime}</Badge>
            </div>

            {view === "graph" ? (
              <div className="rounded-md border border-border p-4">
                <h3 className="mb-4 text-sm font-medium">CPU Usage History</h3>
                <div className="h-40 w-full">
                  <div className="flex h-full items-end gap-1">
                    {Array(30)
                      .fill(0)
                      .map((_, i) => {
                        const height = Math.floor(Math.random() * 80) + 10
                        return (
                          <div
                            key={i}
                            className="relative flex-1 rounded-t"
                            style={{
                              height: `${height}%`,
                              backgroundColor: getCpuColor(height),
                            }}
                          >
                            {showThresholds && i === 15 && (
                              <div className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-red-500 text-xs text-red-500">
                                <span className="absolute -top-4 right-0">80%</span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                  </div>
                  {showThresholds && (
                    <div className="mt-2 flex items-center justify-end">
                      <div className="flex items-center">
                        <div className="mr-1 h-2 w-2 rounded-full bg-red-500"></div>
                        <span className="text-xs text-muted-foreground">Critical (80%)</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-border">
                <div className="grid grid-cols-3 border-b border-border bg-muted p-2 text-xs font-medium">
                  <div>Metric</div>
                  <div>Value</div>
                  <div>Status</div>
                </div>
                <div className="divide-y divide-border">
                  <div className="grid grid-cols-3 p-2 text-sm">
                    <div className="flex items-center">
                      <Cpu className="mr-2 h-4 w-4 text-muted-foreground" />
                      CPU Usage
                    </div>
                    <div>{stats.cpu.usage}%</div>
                    <div>
                      <Badge
                        variant="outline"
                        className={
                          stats.cpu.usage > 80
                            ? "bg-red-500/10 text-red-500"
                            : stats.cpu.usage > 60
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-green-500/10 text-green-500"
                        }
                      >
                        {stats.cpu.usage > 80 ? "Critical" : stats.cpu.usage > 60 ? "Warning" : "Normal"}
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 p-2 text-sm">
                    <div className="flex items-center">
                      <Activity className="mr-2 h-4 w-4 text-muted-foreground" />
                      Memory
                    </div>
                    <div>
                      {stats.memory.used}GB / {stats.memory.total}GB
                    </div>
                    <div>
                      <Badge
                        variant="outline"
                        className={
                          stats.memory.percent > 80
                            ? "bg-red-500/10 text-red-500"
                            : stats.memory.percent > 60
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-green-500/10 text-green-500"
                        }
                      >
                        {stats.memory.percent > 80 ? "Critical" : stats.memory.percent > 60 ? "Warning" : "Normal"}
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 p-2 text-sm">
                    <div className="flex items-center">
                      <HardDrive className="mr-2 h-4 w-4 text-muted-foreground" />
                      Disk
                    </div>
                    <div>
                      {stats.disk.used}GB / {stats.disk.total}GB
                    </div>
                    <div>
                      <Badge
                        variant="outline"
                        className={
                          stats.disk.percent > 90
                            ? "bg-red-500/10 text-red-500"
                            : stats.disk.percent > 70
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-green-500/10 text-green-500"
                        }
                      >
                        {stats.disk.percent > 90 ? "Critical" : stats.disk.percent > 70 ? "Warning" : "Normal"}
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 p-2 text-sm">
                    <div className="flex items-center">
                      <Wifi className="mr-2 h-4 w-4 text-muted-foreground" />
                      Network
                    </div>
                    <div>
                      ↓{stats.network.download}MB/s ↑{stats.network.upload}MB/s
                    </div>
                    <div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500">
                        Normal
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="cpu" className="pt-4">
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">CPU Usage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.cpu.usage}%</div>
                    <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full ${getCpuColor(stats.cpu.usage)}`}
                        style={{ width: `${stats.cpu.usage}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">CPU Temperature</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.cpu.temperature}°C</div>
                    <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full ${
                          stats.cpu.temperature > 70
                            ? "bg-red-500"
                            : stats.cpu.temperature > 60
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }`}
                        style={{ width: `${(stats.cpu.temperature / 100) * 100}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">CPU Cores</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stats.cpu.cores.map((usage, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between text-sm">
                          <span>Core {index + 1}</span>
                          <span>{usage}%</span>
                        </div>
                        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div className={`h-full ${getCpuColor(usage)}`} style={{ width: `${usage}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="memory" className="pt-4">
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Memory Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold">{stats.memory.percent.toFixed(1)}%</div>
                      <div className="text-sm text-muted-foreground">
                        {stats.memory.used}GB used of {stats.memory.total}GB
                      </div>
                    </div>
                    <div className="relative h-24 w-24">
                      <svg className="h-full w-full" viewBox="0 0 100 100">
                        <circle
                          className="text-secondary"
                          strokeWidth="10"
                          stroke="currentColor"
                          fill="transparent"
                          r="40"
                          cx="50"
                          cy="50"
                        />
                        <circle
                          className="text-primary"
                          strokeWidth="10"
                          stroke="currentColor"
                          fill="transparent"
                          r="40"
                          cx="50"
                          cy="50"
                          strokeDasharray={`${stats.memory.percent * 2.51} 251`}
                          strokeDashoffset="0"
                          strokeLinecap="round"
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">{stats.memory.percent.toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-md bg-secondary p-3">
                        <div className="text-sm text-muted-foreground">Used</div>
                        <div className="text-lg font-bold">{stats.memory.used}GB</div>
                      </div>
                      <div className="rounded-md bg-secondary p-3">
                        <div className="text-sm text-muted-foreground">Available</div>
                        <div className="text-lg font-bold">{(stats.memory.total - stats.memory.used).toFixed(1)}GB</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Memory Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>Applications</span>
                        <span>{(stats.memory.used * 0.6).toFixed(1)}GB</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-blue-500" style={{ width: `${60}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>System Processes</span>
                        <span>{(stats.memory.used * 0.3).toFixed(1)}GB</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-purple-500" style={{ width: `${30}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>Cache</span>
                        <span>{(stats.memory.used * 0.1).toFixed(1)}GB</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-green-500" style={{ width: `${10}%` }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="disk" className="pt-4">
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Disk Usage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold">{stats.disk.percent.toFixed(1)}%</div>
                        <div className="text-sm text-muted-foreground">
                          {stats.disk.used}GB used of {stats.disk.total}GB
                        </div>
                      </div>
                      <div className="relative h-24 w-24">
                        <svg className="h-full w-full" viewBox="0 0 100 100">
                          <circle
                            className="text-secondary"
                            strokeWidth="10"
                            stroke="currentColor"
                            fill="transparent"
                            r="40"
                            cx="50"
                            cy="50"
                          />
                          <circle
                            className="text-green-500"
                            strokeWidth="10"
                            stroke="currentColor"
                            fill="transparent"
                            r="40"
                            cx="50"
                            cy="50"
                            strokeDasharray={`${stats.disk.percent * 2.51} 251`}
                            strokeDashoffset="0"
                            strokeLinecap="round"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold">{stats.disk.percent.toFixed(0)}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-md bg-secondary p-3">
                          <div className="text-sm text-muted-foreground">Read</div>
                          <div className="text-lg font-bold">{stats.disk.read}MB/s</div>
                        </div>
                        <div className="rounded-md bg-secondary p-3">
                          <div className="text-sm text-muted-foreground">Write</div>
                          <div className="text-lg font-bold">{stats.disk.write}MB/s</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Network Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span>Download</span>
                          <span>{stats.network.download}MB/s</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: `${(stats.network.download / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span>Upload</span>
                          <span>{stats.network.upload}MB/s</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full bg-green-500"
                            style={{ width: `${(stats.network.upload / 5) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span>Latency</span>
                          <span>{stats.network.latency}ms</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full ${
                              stats.network.latency > 100
                                ? "bg-red-500"
                                : stats.network.latency > 50
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                            style={{ width: `${(stats.network.latency / 200) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Disk Partitions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>/ (Root)</span>
                        <span>
                          {(stats.disk.used * 0.3).toFixed(0)}GB / {(stats.disk.total * 0.3).toFixed(0)}GB
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-green-500" style={{ width: `${stats.disk.percent}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>/home</span>
                        <span>
                          {(stats.disk.used * 0.6).toFixed(0)}GB / {(stats.disk.total * 0.6).toFixed(0)}GB
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-green-500" style={{ width: `${stats.disk.percent}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>/var</span>
                        <span>
                          {(stats.disk.used * 0.1).toFixed(0)}GB / {(stats.disk.total * 0.1).toFixed(0)}GB
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-green-500" style={{ width: `${stats.disk.percent}%` }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

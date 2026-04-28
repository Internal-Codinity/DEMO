"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { coreFeatures, getFeaturesByCategory, getFeatureProgress } from "@/lib/core-features"
import {
  Rocket,
  CheckCircle,
  AlertCircle,
  Clock,
  Server,
  Database,
  Shield,
  Zap,
  Globe,
  Monitor,
  Users,
  BarChart3,
  Settings,
  Download,
  Play,
  RefreshCw,
} from "lucide-react"

export default function DeploymentPage() {
  const [deploymentStatus, setDeploymentStatus] = useState<"idle" | "deploying" | "success" | "error">("idle")
  const [deploymentProgress, setDeploymentProgress] = useState(0)
  const [selectedEnvironment, setSelectedEnvironment] = useState("production")

  const featureProgress = getFeatureProgress()
  const categories = [...new Set(coreFeatures.map((f) => f.category))]

  const deploymentSteps = [
    { name: "Environment Setup", status: "completed", duration: "2m" },
    { name: "Database Migration", status: "completed", duration: "1m" },
    { name: "Asset Building", status: "completed", duration: "3m" },
    { name: "Security Checks", status: "completed", duration: "1m" },
    { name: "Performance Tests", status: "in-progress", duration: "2m" },
    { name: "Health Checks", status: "pending", duration: "1m" },
    { name: "DNS Configuration", status: "pending", duration: "1m" },
    { name: "SSL Certificate", status: "pending", duration: "1m" },
  ]

  const environments = [
    {
      name: "Development",
      url: "https://dev.community.example.com",
      status: "healthy",
      version: "v1.2.3-dev",
      lastDeploy: "2 hours ago",
    },
    {
      name: "Staging",
      url: "https://staging.community.example.com",
      status: "healthy",
      version: "v1.2.2",
      lastDeploy: "1 day ago",
    },
    {
      name: "Production",
      url: "https://community.example.com",
      status: "healthy",
      version: "v1.2.1",
      lastDeploy: "3 days ago",
    },
  ]

  const startDeployment = () => {
    setDeploymentStatus("deploying")
    setDeploymentProgress(0)

    // Simulate deployment progress
    const interval = setInterval(() => {
      setDeploymentProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setDeploymentStatus("success")
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "in-progress":
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />
      case "pending":
        return <Clock className="h-4 w-4 text-gray-400" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getEnvironmentStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Deployment Center</h1>
            <p className="text-muted-foreground mt-2">Deploy your developer community platform</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Config
            </Button>
            <Button onClick={startDeployment} disabled={deploymentStatus === "deploying"}>
              <Rocket className="h-4 w-4 mr-2" />
              {deploymentStatus === "deploying" ? "Deploying..." : "Deploy Now"}
            </Button>
          </div>
        </div>

        {/* Deployment Status */}
        {deploymentStatus !== "idle" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {deploymentStatus === "deploying" && <RefreshCw className="h-5 w-5 animate-spin" />}
                {deploymentStatus === "success" && <CheckCircle className="h-5 w-5 text-green-500" />}
                {deploymentStatus === "error" && <AlertCircle className="h-5 w-5 text-red-500" />}
                Deployment Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{deploymentProgress}%</span>
                  </div>
                  <Progress value={deploymentProgress} className="h-2" />
                </div>

                <div className="space-y-2">
                  {deploymentSteps.map((step, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(step.status)}
                        <span className="text-sm">{step.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{step.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="environments">Environments</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          {/* Feature Readiness */}
          <Card>
            <CardHeader>
              <CardTitle>Feature Readiness</CardTitle>
              <CardDescription>All core features implemented and ready for deployment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">Implementation Progress</span>
                  <span className="text-2xl font-bold text-green-600">{featureProgress}%</span>
                </div>
                <Progress value={featureProgress} className="h-3" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{coreFeatures.length}</div>
                    <div className="text-muted-foreground">Total Features</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {coreFeatures.filter((f) => f.isImplemented).length}
                    </div>
                    <div className="text-muted-foreground">Implemented</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {coreFeatures.filter((f) => f.priority === "high").length}
                    </div>
                    <div className="text-muted-foreground">High Priority</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{categories.length}</div>
                    <div className="text-muted-foreground">Categories</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Server className="h-8 w-8 text-blue-500" />
                  <div>
                    <div className="font-medium">Server</div>
                    <div className="text-sm text-muted-foreground">4 CPU, 8GB RAM</div>
                    <Badge className="mt-1 bg-green-100 text-green-800">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Database className="h-8 w-8 text-green-500" />
                  <div>
                    <div className="font-medium">Database</div>
                    <div className="text-sm text-muted-foreground">PostgreSQL 15</div>
                    <Badge className="mt-1 bg-green-100 text-green-800">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Shield className="h-8 w-8 text-purple-500" />
                  <div>
                    <div className="font-medium">Security</div>
                    <div className="text-sm text-muted-foreground">SSL, 2FA, RBAC</div>
                    <Badge className="mt-1 bg-green-100 text-green-800">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Zap className="h-8 w-8 text-yellow-500" />
                  <div>
                    <div className="font-medium">Performance</div>
                    <div className="text-sm text-muted-foreground">CDN, Caching</div>
                    <Badge className="mt-1 bg-green-100 text-green-800">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="features" className="mt-6">
          <div className="space-y-6">
            {categories.map((category) => {
              const categoryFeatures = getFeaturesByCategory(category)
              const implementedCount = categoryFeatures.filter((f) => f.isImplemented).length
              const progress = (implementedCount / categoryFeatures.length) * 100

              return (
                <Card key={category}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{category}</CardTitle>
                      <Badge variant="outline">
                        {implementedCount}/{categoryFeatures.length} implemented
                      </Badge>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categoryFeatures.map((feature) => (
                        <div key={feature.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          {feature.isImplemented ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Clock className="h-5 w-5 text-gray-400" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium text-sm">{feature.name}</div>
                            <div className="text-xs text-muted-foreground">{feature.description}</div>
                            <Badge
                              variant="outline"
                              className={`mt-1 text-xs ${
                                feature.priority === "high"
                                  ? "border-red-200 text-red-700"
                                  : feature.priority === "medium"
                                    ? "border-yellow-200 text-yellow-700"
                                    : "border-green-200 text-green-700"
                              }`}
                            >
                              {feature.priority}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="environments" className="mt-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {environments.map((env) => (
                <Card key={env.name}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{env.name}</CardTitle>
                      <Badge className={getEnvironmentStatusColor(env.status)}>{env.status}</Badge>
                    </div>
                    <CardDescription>{env.url}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Version:</span>
                        <span className="font-mono">{env.version}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Deploy:</span>
                        <span>{env.lastDeploy}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Play className="h-3 w-3 mr-1" />
                        Deploy
                      </Button>
                      <Button size="sm" variant="outline">
                        <Globe className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="monitoring" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-blue-500" />
                  <div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-muted-foreground">Active Users</div>
                    <div className="text-xs text-green-600">+12% from yesterday</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Monitor className="h-8 w-8 text-green-500" />
                  <div>
                    <div className="text-2xl font-bold">99.9%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                    <div className="text-xs text-green-600">Last 30 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Zap className="h-8 w-8 text-yellow-500" />
                  <div>
                    <div className="text-2xl font-bold">245ms</div>
                    <div className="text-sm text-muted-foreground">Avg Response</div>
                    <div className="text-xs text-green-600">-15ms from last week</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-8 w-8 text-purple-500" />
                  <div>
                    <div className="text-2xl font-bold">15.2K</div>
                    <div className="text-sm text-muted-foreground">API Requests</div>
                    <div className="text-xs text-green-600">+8% from yesterday</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription>Real-time system monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>CPU Usage</span>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <Progress value={45} className="h-2" />

                <div className="flex items-center justify-between">
                  <span>Memory Usage</span>
                  <span className="text-sm font-medium">62%</span>
                </div>
                <Progress value={62} className="h-2" />

                <div className="flex items-center justify-between">
                  <span>Disk Usage</span>
                  <span className="text-sm font-medium">38%</span>
                </div>
                <Progress value={38} className="h-2" />

                <div className="flex items-center justify-between">
                  <span>Network I/O</span>
                  <span className="text-sm font-medium">23%</span>
                </div>
                <Progress value={23} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

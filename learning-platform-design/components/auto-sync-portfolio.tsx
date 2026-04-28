"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RefreshCw, CheckCircle, Clock, GitBranch, Star, TrendingUp, Zap, Eye, Share2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SyncedItem {
  id: string
  type: "project" | "skill" | "achievement" | "timeline"
  title: string
  status: "synced" | "pending" | "error"
  lastUpdated: Date
  source: string
  autoSync: boolean
}

interface PortfolioStats {
  totalProjects: number
  skillsTracked: number
  hoursLogged: number
  achievementsUnlocked: number
  portfolioViews: number
  lastGenerated: Date
}

export function AutoSyncPortfolio() {
  const { toast } = useToast()

  const [syncedItems, setSyncedItems] = useState<SyncedItem[]>([
    {
      id: "1",
      type: "project",
      title: "Weather Dashboard App",
      status: "synced",
      lastUpdated: new Date(Date.now() - 1000 * 60 * 30),
      source: "My Path - React Fundamentals",
      autoSync: true,
    },
    {
      id: "2",
      type: "skill",
      title: "React Hooks Mastery",
      status: "pending",
      lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 2),
      source: "Focus Session",
      autoSync: true,
    },
    {
      id: "3",
      type: "achievement",
      title: "7-Day Learning Streak",
      status: "synced",
      lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24),
      source: "Focus Tracker",
      autoSync: true,
    },
  ])

  const [portfolioStats, setPortfolioStats] = useState<PortfolioStats>({
    totalProjects: 4,
    skillsTracked: 15,
    hoursLogged: 128,
    achievementsUnlocked: 8,
    portfolioViews: 234,
    lastGenerated: new Date(Date.now() - 1000 * 60 * 60 * 6),
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true)
  const [syncProgress, setSyncProgress] = useState(0)

  // Auto-sync simulation
  useEffect(() => {
    if (autoSyncEnabled) {
      const interval = setInterval(() => {
        // Simulate finding new items to sync
        const pendingItems = syncedItems.filter((item) => item.status === "pending")
        if (pendingItems.length > 0) {
          const itemToSync = pendingItems[0]
          setSyncedItems((prev) =>
            prev.map((item) =>
              item.id === itemToSync.id ? { ...item, status: "synced", lastUpdated: new Date() } : item,
            ),
          )

          toast({
            title: "Auto-Sync Complete",
            description: `${itemToSync.title} has been added to your portfolio`,
          })
        }
      }, 10000) // Check every 10 seconds

      return () => clearInterval(interval)
    }
  }, [autoSyncEnabled, syncedItems])

  const handleManualSync = () => {
    setIsGenerating(true)
    setSyncProgress(0)

    // Simulate sync progress
    const progressInterval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setIsGenerating(false)

          // Update synced items
          setSyncedItems((prev) =>
            prev.map((item) => ({
              ...item,
              status: "synced",
              lastUpdated: new Date(),
            })),
          )

          // Update portfolio stats
          setPortfolioStats((prev) => ({
            ...prev,
            lastGenerated: new Date(),
            portfolioViews: prev.portfolioViews + Math.floor(Math.random() * 10),
          }))

          toast({
            title: "Portfolio Regenerated! ✨",
            description: "Your portfolio has been updated with the latest progress",
          })

          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleToggleAutoSync = (itemId: string, enabled: boolean) => {
    setSyncedItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, autoSync: enabled } : item)))

    toast({
      title: enabled ? "Auto-sync Enabled" : "Auto-sync Disabled",
      description: `Auto-sync ${enabled ? "enabled" : "disabled"} for this item`,
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "synced":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "error":
        return <RefreshCw className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "project":
        return <GitBranch className="h-4 w-4" />
      case "skill":
        return <Zap className="h-4 w-4" />
      case "achievement":
        return <Star className="h-4 w-4" />
      case "timeline":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Auto-Sync Portfolio</h2>
          <p className="text-muted-foreground">Your portfolio automatically updates as you learn and build</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button onClick={handleManualSync} disabled={isGenerating} className="gap-2">
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Sync Now
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Sync Progress */}
      {isGenerating && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Syncing portfolio...</span>
                <span>{syncProgress}%</span>
              </div>
              <Progress value={syncProgress} />
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sync-items">Sync Items</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Portfolio Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Projects</p>
                    <p className="text-2xl font-bold">{portfolioStats.totalProjects}</p>
                  </div>
                  <GitBranch className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Skills</p>
                    <p className="text-2xl font-bold">{portfolioStats.skillsTracked}</p>
                  </div>
                  <Zap className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Hours</p>
                    <p className="text-2xl font-bold">{portfolioStats.hoursLogged}</p>
                  </div>
                  <Clock className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Achievements</p>
                    <p className="text-2xl font-bold">{portfolioStats.achievementsUnlocked}</p>
                  </div>
                  <Star className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Views</p>
                    <p className="text-2xl font-bold">{portfolioStats.portfolioViews}</p>
                  </div>
                  <Eye className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Portfolio Updates</CardTitle>
              <CardDescription>Last generated {portfolioStats.lastGenerated.toLocaleString()}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {syncedItems.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    {getTypeIcon(item.type)}
                    <div className="flex-1">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-muted-foreground">From: {item.source}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(item.status)}
                      <span className="text-sm text-muted-foreground">{item.lastUpdated.toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sync-items" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Synced Items ({syncedItems.length})</CardTitle>
              <CardDescription>Items automatically synced from your learning activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {syncedItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getTypeIcon(item.type)}
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.source} • {item.lastUpdated.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge variant={item.type === "project" ? "default" : "secondary"}>{item.type}</Badge>

                      <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <span className="text-sm capitalize">{item.status}</span>
                      </div>

                      <Switch
                        checked={item.autoSync}
                        onCheckedChange={(checked) => handleToggleAutoSync(item.id, checked)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Auto-Sync Settings</CardTitle>
              <CardDescription>Configure how your portfolio automatically updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Enable Auto-Sync</div>
                  <div className="text-sm text-muted-foreground">
                    Automatically update portfolio when you complete activities
                  </div>
                </div>
                <Switch checked={autoSyncEnabled} onCheckedChange={setAutoSyncEnabled} />
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Sync Sources</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Completed Projects</div>
                      <div className="text-sm text-muted-foreground">Add projects when marked as complete</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Skill Milestones</div>
                      <div className="text-sm text-muted-foreground">
                        Update skills when reaching proficiency levels
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Focus Sessions</div>
                      <div className="text-sm text-muted-foreground">Track time spent on different modules</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Achievements</div>
                      <div className="text-sm text-muted-foreground">Add badges and achievements automatically</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Timeline Events</div>
                      <div className="text-sm text-muted-foreground">Add major milestones to timeline</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Portfolio Generation</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Real-time Updates</div>
                      <div className="text-sm text-muted-foreground">
                        Update portfolio immediately when changes occur
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Weekly Summaries</div>
                      <div className="text-sm text-muted-foreground">Generate weekly progress summaries</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Public Visibility</div>
                      <div className="text-sm text-muted-foreground">Make portfolio publicly viewable</div>
                    </div>
                    <Switch defaultChecked />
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

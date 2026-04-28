"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Users, MessageSquare, Eye, Heart, Download, Activity, BarChart3 } from "lucide-react"

interface MetricCard {
  title: string
  value: string
  change: number
  trend: "up" | "down" | "neutral"
  icon: React.ReactNode
}

interface ChartData {
  name: string
  value: number
  change: number
}

const mockMetrics: MetricCard[] = [
  {
    title: "Total Members",
    value: "2,847",
    change: 12.5,
    trend: "up",
    icon: <Users className="h-4 w-4" />,
  },
  {
    title: "Active Users",
    value: "1,234",
    change: 8.2,
    trend: "up",
    icon: <Activity className="h-4 w-4" />,
  },
  {
    title: "Messages Sent",
    value: "15,678",
    change: -2.1,
    trend: "down",
    icon: <MessageSquare className="h-4 w-4" />,
  },
  {
    title: "Page Views",
    value: "45,892",
    change: 15.3,
    trend: "up",
    icon: <Eye className="h-4 w-4" />,
  },
]

const mockEngagementData: ChartData[] = [
  { name: "Mon", value: 120, change: 5 },
  { name: "Tue", value: 150, change: 12 },
  { name: "Wed", value: 180, change: 8 },
  { name: "Thu", value: 200, change: 15 },
  { name: "Fri", value: 170, change: -3 },
  { name: "Sat", value: 140, change: -8 },
  { name: "Sun", value: 110, change: -12 },
]

const mockTopContent = [
  {
    id: "1",
    title: "Getting Started with React Hooks",
    type: "Article",
    views: 1250,
    likes: 89,
    comments: 23,
    engagement: 85,
  },
  {
    id: "2",
    title: "Building Scalable APIs",
    type: "Video",
    views: 980,
    likes: 67,
    comments: 15,
    engagement: 78,
  },
  {
    id: "3",
    title: "TypeScript Best Practices",
    type: "Tutorial",
    views: 756,
    likes: 45,
    comments: 12,
    engagement: 72,
  },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("7d")
  const [selectedMetric, setSelectedMetric] = useState("engagement")

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-500" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-500" />
      default:
        return null
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-500"
      case "down":
        return "text-red-500"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Track community engagement and growth</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              {metric.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className={`flex items-center text-xs ${getTrendColor(metric.trend)}`}>
                {getTrendIcon(metric.trend)}
                <span className="ml-1">
                  {metric.change > 0 ? "+" : ""}
                  {metric.change}% from last period
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Engagement Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Engagement</CardTitle>
                <CardDescription>User activity over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockEngagementData.map((day, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{day.name}</span>
                      <div className="flex items-center gap-2 flex-1 mx-4">
                        <Progress value={(day.value / 200) * 100} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12 text-right">{day.value}</span>
                      </div>
                      <div
                        className={`flex items-center text-xs ${day.change > 0 ? "text-green-500" : "text-red-500"}`}
                      >
                        {day.change > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span className="ml-1">{Math.abs(day.change)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Content */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
                <CardDescription>Most engaging posts this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTopContent.map((content, index) => (
                    <div key={content.id} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-medium text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{content.title}</h4>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            {content.type}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {content.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {content.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            {content.comments}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{content.engagement}%</div>
                        <div className="text-xs text-muted-foreground">engagement</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Growth Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Growth Metrics</CardTitle>
              <CardDescription>Community growth over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">New Members</span>
                    <span className="text-sm text-muted-foreground">+127 this week</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <div className="text-xs text-muted-foreground">75% of monthly goal</div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Content Created</span>
                    <span className="text-sm text-muted-foreground">89 posts</span>
                  </div>
                  <Progress value={60} className="h-2" />
                  <div className="text-xs text-muted-foreground">60% increase from last week</div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Engagement Rate</span>
                    <span className="text-sm text-muted-foreground">8.2%</span>
                  </div>
                  <Progress value={82} className="h-2" />
                  <div className="text-xs text-muted-foreground">Above average</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Engagement Breakdown</CardTitle>
                <CardDescription>How users interact with content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Likes</span>
                    <div className="flex items-center gap-2">
                      <Progress value={85} className="w-24" />
                      <span className="text-sm font-medium">85%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Comments</span>
                    <div className="flex items-center gap-2">
                      <Progress value={65} className="w-24" />
                      <span className="text-sm font-medium">65%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Shares</span>
                    <div className="flex items-center gap-2">
                      <Progress value={45} className="w-24" />
                      <span className="text-sm font-medium">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Bookmarks</span>
                    <div className="flex items-center gap-2">
                      <Progress value={30} className="w-24" />
                      <span className="text-sm font-medium">30%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Peak Activity Hours</CardTitle>
                <CardDescription>When your community is most active</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["9 AM", "12 PM", "3 PM", "6 PM", "9 PM"].map((time, index) => (
                    <div key={time} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{time}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={[90, 75, 60, 85, 70][index]} className="w-32" />
                        <span className="text-sm text-muted-foreground">{[450, 375, 300, 425, 350][index]} users</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Content Performance</CardTitle>
              <CardDescription>Detailed analytics for all content types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockTopContent.map((content) => (
                  <div key={content.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{content.title}</h4>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{content.type}</Badge>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {content.views} views
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {content.likes} likes
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-3 w-3" />
                          {content.comments} comments
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{content.engagement}%</div>
                      <div className="text-xs text-muted-foreground">engagement rate</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Member Growth</CardTitle>
                <CardDescription>New member registrations over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Week</span>
                    <span className="text-sm font-medium">+127 members</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">2,847</div>
                      <div className="text-muted-foreground">Total Members</div>
                    </div>
                    <div>
                      <div className="font-medium">1,234</div>
                      <div className="text-muted-foreground">Active This Month</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Member Activity</CardTitle>
                <CardDescription>How active your members are</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Daily Active Users</span>
                    <span className="text-sm font-medium">456</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Weekly Active Users</span>
                    <span className="text-sm font-medium">1,234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Monthly Active Users</span>
                    <span className="text-sm font-medium">2,156</span>
                  </div>
                  <div className="pt-2">
                    <div className="text-sm font-medium mb-2">Activity Distribution</div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Highly Active (5+ actions/day)</span>
                        <span>23%</span>
                      </div>
                      <Progress value={23} className="h-1" />
                      <div className="flex items-center justify-between text-xs">
                        <span>Moderately Active (1-4 actions/day)</span>
                        <span>45%</span>
                      </div>
                      <Progress value={45} className="h-1" />
                      <div className="flex items-center justify-between text-xs">
                        <span>Low Activity (weekly)</span>
                        <span>32%</span>
                      </div>
                      <Progress value={32} className="h-1" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

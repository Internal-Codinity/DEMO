"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, Eye, Users, ThumbsUp, MessageSquare, Share, Download } from "lucide-react"

interface ContentMetrics {
  id: string
  title: string
  type: "course" | "lesson" | "article"
  views: number
  uniqueViews: number
  likes: number
  comments: number
  shares: number
  completionRate: number
  avgTimeSpent: number
  publishDate: Date
  lastViewed: Date
}

export default function ContentAnalytics() {
  const [contentMetrics] = useState<ContentMetrics[]>([
    {
      id: "1",
      title: "React Hooks Deep Dive",
      type: "course",
      views: 2450,
      uniqueViews: 1890,
      likes: 156,
      comments: 43,
      shares: 28,
      completionRate: 78,
      avgTimeSpent: 1800, // seconds
      publishDate: new Date("2024-01-15"),
      lastViewed: new Date("2024-01-17"),
    },
    {
      id: "2",
      title: "TypeScript Best Practices",
      type: "article",
      views: 1230,
      uniqueViews: 980,
      likes: 89,
      comments: 22,
      shares: 15,
      completionRate: 85,
      avgTimeSpent: 420,
      publishDate: new Date("2024-01-14"),
      lastViewed: new Date("2024-01-17"),
    },
  ])

  const [timeRange, setTimeRange] = useState("7d")
  const [selectedMetric, setSelectedMetric] = useState("views")

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const totalViews = contentMetrics.reduce((sum, item) => sum + item.views, 0)
  const totalLikes = contentMetrics.reduce((sum, item) => sum + item.likes, 0)
  const avgCompletionRate = contentMetrics.reduce((sum, item) => sum + item.completionRate, 0) / contentMetrics.length

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Content Analytics
            </CardTitle>
            <div className="flex gap-2">
              <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="p-2 border rounded">
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="engagement">Engagement</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Eye className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total Views</div>
                    <div className="text-xs text-green-600 mt-1">+12% vs last period</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <ThumbsUp className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="text-2xl font-bold">{totalLikes.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total Likes</div>
                    <div className="text-xs text-green-600 mt-1">+8% vs last period</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-5 w-5 text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold">{Math.round(avgCompletionRate)}%</div>
                    <div className="text-sm text-gray-600">Avg Completion</div>
                    <div className="text-xs text-green-600 mt-1">+3% vs last period</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="h-5 w-5 text-orange-500" />
                    </div>
                    <div className="text-2xl font-bold">{contentMetrics.length}</div>
                    <div className="text-sm text-gray-600">Published Content</div>
                    <div className="text-xs text-blue-600 mt-1">2 this week</div>
                  </CardContent>
                </Card>
              </div>

              {/* Chart Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Views Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                      <p>Chart visualization would go here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              {/* Content Performance Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Content Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3">Content</th>
                          <th className="text-left p-3">Type</th>
                          <th className="text-left p-3">Views</th>
                          <th className="text-left p-3">Completion Rate</th>
                          <th className="text-left p-3">Avg Time</th>
                          <th className="text-left p-3">Engagement</th>
                        </tr>
                      </thead>
                      <tbody>
                        {contentMetrics.map((content) => (
                          <tr key={content.id} className="border-b hover:bg-gray-50">
                            <td className="p-3">
                              <div>
                                <div className="font-medium">{content.title}</div>
                                <div className="text-sm text-gray-600">
                                  Published {content.publishDate.toLocaleDateString()}
                                </div>
                              </div>
                            </td>
                            <td className="p-3">
                              <Badge variant="outline">{content.type}</Badge>
                            </td>
                            <td className="p-3">
                              <div className="font-medium">{content.views.toLocaleString()}</div>
                              <div className="text-sm text-gray-600">{content.uniqueViews.toLocaleString()} unique</div>
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-green-500 h-2 rounded-full"
                                    style={{ width: `${content.completionRate}%` }}
                                  />
                                </div>
                                <span className="text-sm">{content.completionRate}%</span>
                              </div>
                            </td>
                            <td className="p-3">{formatTime(content.avgTimeSpent)}</td>
                            <td className="p-3">
                              <div className="flex gap-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <ThumbsUp className="h-3 w-3" />
                                  {content.likes}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="h-3 w-3" />
                                  {content.comments}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Share className="h-3 w-3" />
                                  {content.shares}
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="engagement" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Engagement Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Average Likes per Content</span>
                        <span className="font-medium">{Math.round(totalLikes / contentMetrics.length)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Comments Rate</span>
                        <span className="font-medium">3.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Share Rate</span>
                        <span className="font-medium">1.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Return Viewer Rate</span>
                        <span className="font-medium">45%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Top Performing Content</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {contentMetrics
                        .sort((a, b) => b.views - a.views)
                        .slice(0, 3)
                        .map((content, index) => (
                          <div key={content.id} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-sm font-medium">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm">{content.title}</div>
                              <div className="text-xs text-gray-600">{content.views.toLocaleString()} views</div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Growth Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48 bg-gray-50 rounded flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                        <p>Growth chart would go here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Content Type Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Courses</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full w-4/5" />
                          </div>
                          <span className="text-sm">80%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Articles</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full w-3/5" />
                          </div>
                          <span className="text-sm">60%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Tutorials</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full w-2/3" />
                          </div>
                          <span className="text-sm">65%</span>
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
    </div>
  )
}

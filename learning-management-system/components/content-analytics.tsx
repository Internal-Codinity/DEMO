"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import {
  CalendarIcon,
  Download,
  Filter,
  BarChart,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

interface ContentAnalyticsData {
  id: string
  title: string
  type: string
  views: number
  completionRate: number
  avgTimeSpent: number
  engagementScore: number
  lastUpdated: string
  trend: "up" | "down" | "stable"
  trendPercentage: number
}

export function ContentAnalytics() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [period, setPeriod] = useState("30days")
  const [contentType, setContentType] = useState("all")

  const analyticsData: ContentAnalyticsData[] = [
    {
      id: "1",
      title: "Introduction to JavaScript",
      type: "video",
      views: 1245,
      completionRate: 87,
      avgTimeSpent: 18.5,
      engagementScore: 8.7,
      lastUpdated: "2024-01-15",
      trend: "up",
      trendPercentage: 12,
    },
    {
      id: "2",
      title: "CSS Grid Layout",
      type: "article",
      views: 876,
      completionRate: 92,
      avgTimeSpent: 12.3,
      engagementScore: 7.9,
      lastUpdated: "2024-01-10",
      trend: "up",
      trendPercentage: 8,
    },
    {
      id: "3",
      title: "React Hooks Quiz",
      type: "quiz",
      views: 654,
      completionRate: 76,
      avgTimeSpent: 15.7,
      engagementScore: 8.2,
      lastUpdated: "2024-01-05",
      trend: "down",
      trendPercentage: 5,
    },
    {
      id: "4",
      title: "Database Design Principles",
      type: "video",
      views: 932,
      completionRate: 81,
      avgTimeSpent: 22.1,
      engagementScore: 8.5,
      lastUpdated: "2024-01-20",
      trend: "stable",
      trendPercentage: 0,
    },
    {
      id: "5",
      title: "API Integration Exercise",
      type: "exercise",
      views: 543,
      completionRate: 68,
      avgTimeSpent: 35.2,
      engagementScore: 9.1,
      lastUpdated: "2024-01-18",
      trend: "up",
      trendPercentage: 15,
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUpRight className="h-4 w-4 text-green-500" />
      case "down":
        return <ArrowDownRight className="h-4 w-4 text-red-500" />
      default:
        return <span className="h-4 w-4 inline-block">-</span>
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-500"
      case "down":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        )
      case "article":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        )
      case "quiz":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        )
      case "exercise":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
            <line x1="6" y1="1" x2="6" y2="4"></line>
            <line x1="10" y1="1" x2="10" y2="4"></line>
            <line x1="14" y1="1" x2="14" y2="4"></line>
          </svg>
        )
      default:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
            <polyline points="13 2 13 9 20 9"></polyline>
          </svg>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Content Analytics</h2>
          <p className="text-muted-foreground">Track content effectiveness and engagement metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {date ? format(date, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Views</CardDescription>
            <CardTitle className="text-2xl">4,250</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm">+12.5%</span>
              <span className="text-xs text-muted-foreground ml-2">vs previous period</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg. Completion Rate</CardDescription>
            <CardTitle className="text-2xl">81.2%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm">+3.8%</span>
              <span className="text-xs text-muted-foreground ml-2">vs previous period</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg. Time Spent</CardDescription>
            <CardTitle className="text-2xl">18.5 min</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm">+2.1 min</span>
              <span className="text-xs text-muted-foreground ml-2">vs previous period</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Engagement Score</CardDescription>
            <CardTitle className="text-2xl">8.4/10</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
              <span className="text-red-500 text-sm">-0.2</span>
              <span className="text-xs text-muted-foreground ml-2">vs previous period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="content">Content Performance</TabsTrigger>
            <TabsTrigger value="engagement">Engagement</TabsTrigger>
            <TabsTrigger value="retention">Retention</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <Select value={contentType} onValueChange={setContentType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All content types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All content types</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="article">Articles</SelectItem>
                <SelectItem value="quiz">Quizzes</SelectItem>
                <SelectItem value="exercise">Exercises</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Content Views by Type</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <PieChart className="h-40 w-40 text-muted-foreground" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Views Trend</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <LineChart className="h-40 w-40 text-muted-foreground" />
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Engagement Metrics</CardTitle>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <BarChart className="h-40 w-40 text-muted-foreground" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Content Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-7 p-4 font-medium border-b">
                  <div className="col-span-2">Content</div>
                  <div className="text-center">Views</div>
                  <div className="text-center">Completion</div>
                  <div className="text-center">Time Spent</div>
                  <div className="text-center">Engagement</div>
                  <div className="text-center">Trend</div>
                </div>
                {analyticsData.map((item) => (
                  <div key={item.id} className="grid grid-cols-7 p-4 border-b last:border-0 items-center">
                    <div className="col-span-2 flex items-center">
                      {getContentTypeIcon(item.type)}
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <div className="text-center">{item.views.toLocaleString()}</div>
                    <div className="text-center">{item.completionRate}%</div>
                    <div className="text-center">{item.avgTimeSpent} min</div>
                    <div className="text-center">{item.engagementScore}/10</div>
                    <div className="text-center flex items-center justify-center">
                      {getTrendIcon(item.trend)}
                      <span className={`ml-1 ${getTrendColor(item.trend)}`}>
                        {item.trend !== "stable" ? `${item.trendPercentage}%` : "-"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">User Engagement by Content Type</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <BarChart className="h-40 w-40 text-muted-foreground" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Engagement Distribution</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <PieChart className="h-40 w-40 text-muted-foreground" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="retention">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Content Retention Analysis</CardTitle>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <LineChart className="h-40 w-40 text-muted-foreground" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

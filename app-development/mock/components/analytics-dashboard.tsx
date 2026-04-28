"use client"

import { useState } from "react"
import { Calendar, ChevronDown, Download, Users, Eye, ThumbsUp, BookOpen, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AnalyticsData {
  overview: {
    totalStudents: number
    totalViews: number
    totalLikes: number
    totalHours: number
    studentGrowth: number
    viewsGrowth: number
    likesGrowth: number
    hoursGrowth: number
  }
  courseAnalytics: {
    mostPopular: {
      id: string
      title: string
      students: number
      completionRate: number
    }[]
    engagement: {
      date: string
      views: number
      enrollments: number
    }[]
  }
  contentAnalytics: {
    type: "course" | "livestream" | "snippet" | "article"
    title: string
    views: number
    engagement: number
  }[]
  audienceAnalytics: {
    countries: {
      name: string
      students: number
      percentage: number
    }[]
    technologies: {
      name: string
      students: number
      percentage: number
    }[]
  }
}

interface AnalyticsDashboardProps {
  data: AnalyticsData
  period?: "week" | "month" | "year" | "all"
}

export default function AnalyticsDashboard({ data, period = "month" }: AnalyticsDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(period)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <div className="flex items-center space-x-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last 7 days</SelectItem>
              <SelectItem value="month">Last 30 days</SelectItem>
              <SelectItem value="year">Last 12 months</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Students</CardDescription>
            <CardTitle className="text-2xl flex items-center">
              {data.overview.totalStudents.toLocaleString()}
              <span
                className={`text-xs ml-2 px-1.5 py-0.5 rounded ${
                  data.overview.studentGrowth >= 0 ? "bg-green-500/20 text-green-600" : "bg-red-500/20 text-red-600"
                }`}
              >
                {data.overview.studentGrowth >= 0 ? "+" : ""}
                {data.overview.studentGrowth}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted text-xs flex items-center">
              <Users className="h-3 w-3 mr-1" />
              vs previous period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Views</CardDescription>
            <CardTitle className="text-2xl flex items-center">
              {data.overview.totalViews.toLocaleString()}
              <span
                className={`text-xs ml-2 px-1.5 py-0.5 rounded ${
                  data.overview.viewsGrowth >= 0 ? "bg-green-500/20 text-green-600" : "bg-red-500/20 text-red-600"
                }`}
              >
                {data.overview.viewsGrowth >= 0 ? "+" : ""}
                {data.overview.viewsGrowth}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted text-xs flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              vs previous period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Likes</CardDescription>
            <CardTitle className="text-2xl flex items-center">
              {data.overview.totalLikes.toLocaleString()}
              <span
                className={`text-xs ml-2 px-1.5 py-0.5 rounded ${
                  data.overview.likesGrowth >= 0 ? "bg-green-500/20 text-green-600" : "bg-red-500/20 text-red-600"
                }`}
              >
                {data.overview.likesGrowth >= 0 ? "+" : ""}
                {data.overview.likesGrowth}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted text-xs flex items-center">
              <ThumbsUp className="h-3 w-3 mr-1" />
              vs previous period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Teaching Hours</CardDescription>
            <CardTitle className="text-2xl flex items-center">
              {data.overview.totalHours.toLocaleString()}
              <span
                className={`text-xs ml-2 px-1.5 py-0.5 rounded ${
                  data.overview.hoursGrowth >= 0 ? "bg-green-500/20 text-green-600" : "bg-red-500/20 text-red-600"
                }`}
              >
                {data.overview.hoursGrowth >= 0 ? "+" : ""}
                {data.overview.hoursGrowth}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted text-xs flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              vs previous period
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses">
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Performance</CardTitle>
              <CardDescription>Your most popular courses and their completion rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.courseAnalytics.mostPopular.map((course) => (
                  <div key={course.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{course.title}</h4>
                      <div className="flex items-center text-xs text-muted">
                        <Users className="h-3 w-3 mr-1" />
                        {course.students} students
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden mr-3">
                        <div className="h-full bg-primary" style={{ width: `${course.completionRate}%` }}></div>
                      </div>
                      <span className="text-sm font-medium">{course.completionRate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t border-border pt-4">
              <Button variant="outline" className="w-full">
                View All Courses
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Engagement Over Time</CardTitle>
              <CardDescription>Views and enrollments for the selected period</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <div className="h-full w-full flex items-center justify-center text-muted">
                Chart placeholder - would render actual chart in real implementation
              </div>
            </CardContent>
            <CardFooter className="border-t border-border pt-4 flex justify-between">
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 rounded-full bg-primary mr-2"></div>
                Views
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 rounded-full bg-accent-blue mr-2"></div>
                Enrollments
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Performance</CardTitle>
              <CardDescription>Views and engagement across different content types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.contentAnalytics.map((content, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        {content.type === "course" && <BookOpen className="h-4 w-4 mr-2 text-accent-blue" />}
                        {content.type === "livestream" && <Eye className="h-4 w-4 mr-2 text-accent-orange" />}
                        {content.type === "snippet" && <Clock className="h-4 w-4 mr-2 text-accent-purple" />}
                        {content.type === "article" && <Calendar className="h-4 w-4 mr-2 text-accent-green" />}
                        <h4 className="font-medium text-sm">{content.title}</h4>
                      </div>
                      <div className="flex items-center text-xs text-muted mt-1">
                        <Eye className="h-3 w-3 mr-1" />
                        {content.views.toLocaleString()} views
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden mr-3">
                        <div
                          className={`h-full ${
                            content.type === "course"
                              ? "bg-accent-blue"
                              : content.type === "livestream"
                                ? "bg-accent-orange"
                                : content.type === "snippet"
                                  ? "bg-accent-purple"
                                  : "bg-accent-green"
                          }`}
                          style={{ width: `${content.engagement}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{content.engagement}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Geographic Distribution</CardTitle>
              <CardDescription>Where your students are located</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.audienceAnalytics.countries.map((country, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="font-medium text-sm">{country.name}</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden mr-3">
                        <div className="h-full bg-primary" style={{ width: `${country.percentage}%` }}></div>
                      </div>
                      <span className="text-sm">{country.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Technology Interests</CardTitle>
              <CardDescription>Popular technologies among your students</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.audienceAnalytics.technologies.map((tech, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="font-medium text-sm">{tech.name}</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden mr-3">
                        <div className="h-full bg-accent-purple" style={{ width: `${tech.percentage}%` }}></div>
                      </div>
                      <span className="text-sm">{tech.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Your earnings and revenue trends</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <div className="h-full w-full flex items-center justify-center text-muted">
                Revenue analytics placeholder - would render actual charts in real implementation
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

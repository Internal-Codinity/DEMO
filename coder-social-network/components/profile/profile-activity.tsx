"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Code, Heart, MessageSquare, Trophy, Zap } from "lucide-react"

export function ProfileActivity() {
  // Mock activity data
  const activityData = [
    {
      id: 1,
      type: "bit",
      title: "Created a new bit: Optimizing React Performance with useMemo",
      icon: <Code className="h-5 w-5 text-blue-500" />,
      date: "2 days ago",
      badge: "Bit",
    },
    {
      id: 2,
      type: "like",
      title: "Liked a bit: Understanding TypeScript Generics",
      icon: <Heart className="h-5 w-5 text-red-500" />,
      date: "3 days ago",
      badge: "Like",
    },
    {
      id: 3,
      type: "comment",
      title: "Commented on: Building a Custom React Hook for API Calls",
      icon: <MessageSquare className="h-5 w-5 text-green-500" />,
      date: "4 days ago",
      badge: "Comment",
    },
    {
      id: 4,
      type: "achievement",
      title: "Earned the '7-Day Streak' achievement",
      icon: <Trophy className="h-5 w-5 text-amber-500" />,
      date: "1 week ago",
      badge: "Achievement",
    },
    {
      id: 5,
      type: "bit",
      title: "Created a new bit: TypeScript Utility Types You Should Know",
      icon: <Code className="h-5 w-5 text-blue-500" />,
      date: "1 week ago",
      badge: "Bit",
    },
    {
      id: 6,
      type: "streak",
      title: "Continued a 5-day coding streak",
      icon: <Zap className="h-5 w-5 text-purple-500" />,
      date: "10 days ago",
      badge: "Streak",
    },
    {
      id: 7,
      type: "bit",
      title: "Created a new bit: Solved: LeetCode #121 - Best Time to Buy and Sell Stock",
      icon: <Code className="h-5 w-5 text-blue-500" />,
      date: "2 weeks ago",
      badge: "Bit",
    },
    {
      id: 8,
      type: "like",
      title: "Liked a bit: CSS Grid vs Flexbox: When to Use Each",
      icon: <Heart className="h-5 w-5 text-red-500" />,
      date: "2 weeks ago",
      badge: "Like",
    },
    {
      id: 9,
      type: "comment",
      title: "Commented on: JavaScript Promise.all vs Promise.allSettled",
      icon: <MessageSquare className="h-5 w-5 text-green-500" />,
      date: "3 weeks ago",
      badge: "Comment",
    },
    {
      id: 10,
      type: "achievement",
      title: "Earned the 'First Bit' achievement",
      icon: <Trophy className="h-5 w-5 text-amber-500" />,
      date: "1 month ago",
      badge: "Achievement",
    },
  ]

  // Activity heatmap data (mock)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const heatmapData = Array.from({ length: 12 }, (_, i) => ({
    month: months[i],
    days: Array.from({ length: 30 }, () => Math.floor(Math.random() * 5)),
  }))

  return (
    <div className="space-y-6">
      {/* Activity Filter */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Activity Timeline</h3>
        <div className="flex gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Activity</SelectItem>
              <SelectItem value="bits">Bits</SelectItem>
              <SelectItem value="likes">Likes</SelectItem>
              <SelectItem value="comments">Comments</SelectItem>
              <SelectItem value="achievements">Achievements</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="30">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Time period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 3 months</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Activity Heatmap */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Activity Heatmap
              </h4>
              <span className="text-sm text-muted-foreground">Last 12 months</span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="flex gap-1 min-w-[900px]">
                {heatmapData.map((month, monthIndex) => (
                  <div key={monthIndex} className="flex-1">
                    <div className="text-xs text-muted-foreground mb-1 text-center">{month.month}</div>
                    <div className="grid grid-cols-6 gap-1">
                      {month.days.map((value, dayIndex) => (
                        <div
                          key={dayIndex}
                          className={`h-3 rounded-sm ${
                            value === 0
                              ? "bg-muted"
                              : value === 1
                                ? "bg-purple-200 dark:bg-purple-900"
                                : value === 2
                                  ? "bg-purple-300 dark:bg-purple-800"
                                  : value === 3
                                    ? "bg-purple-400 dark:bg-purple-700"
                                    : "bg-purple-500 dark:bg-purple-600"
                          }`}
                          title={`${value} activities on day ${dayIndex + 1} of ${month.month}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end items-center gap-2">
              <div className="text-xs text-muted-foreground">Less</div>
              <div className="flex gap-1">
                <div className="h-3 w-3 rounded-sm bg-muted"></div>
                <div className="h-3 w-3 rounded-sm bg-purple-200 dark:bg-purple-900"></div>
                <div className="h-3 w-3 rounded-sm bg-purple-300 dark:bg-purple-800"></div>
                <div className="h-3 w-3 rounded-sm bg-purple-400 dark:bg-purple-700"></div>
                <div className="h-3 w-3 rounded-sm bg-purple-500 dark:bg-purple-600"></div>
              </div>
              <div className="text-xs text-muted-foreground">More</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <div className="space-y-4">
        {activityData.map((activity) => (
          <Card key={activity.id}>
            <CardContent className="p-4 flex items-start gap-4">
              <div className="bg-muted rounded-full p-2 mt-1">{activity.icon}</div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <p className="font-medium">{activity.title}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{activity.badge}</Badge>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">{activity.date}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

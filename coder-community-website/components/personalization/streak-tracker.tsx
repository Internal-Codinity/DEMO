"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Code, Github, Trophy } from "lucide-react"

export function StreakTracker() {
  // Mock data for contributions
  const contributionData = {
    github: {
      currentStreak: 14,
      longestStreak: 28,
      totalContributions: 842,
      lastContribution: "2 hours ago",
      streakHistory: [
        { date: "2023-05-01", count: 4 },
        { date: "2023-05-02", count: 2 },
        { date: "2023-05-03", count: 5 },
        { date: "2023-05-04", count: 3 },
        { date: "2023-05-05", count: 7 },
        { date: "2023-05-06", count: 1 },
        { date: "2023-05-07", count: 0 },
        { date: "2023-05-08", count: 6 },
        { date: "2023-05-09", count: 4 },
        { date: "2023-05-10", count: 3 },
        { date: "2023-05-11", count: 5 },
        { date: "2023-05-12", count: 8 },
        { date: "2023-05-13", count: 2 },
        { date: "2023-05-14", count: 3 },
      ],
    },
    leetcode: {
      currentStreak: 7,
      longestStreak: 21,
      totalSolved: 156,
      lastSolved: "1 day ago",
      streakHistory: [
        { date: "2023-05-01", count: 1 },
        { date: "2023-05-02", count: 1 },
        { date: "2023-05-03", count: 2 },
        { date: "2023-05-04", count: 1 },
        { date: "2023-05-05", count: 1 },
        { date: "2023-05-06", count: 0 },
        { date: "2023-05-07", count: 0 },
        { date: "2023-05-08", count: 1 },
        { date: "2023-05-09", count: 1 },
        { date: "2023-05-10", count: 1 },
        { date: "2023-05-11", count: 1 },
        { date: "2023-05-12", count: 1 },
        { date: "2023-05-13", count: 1 },
        { date: "2023-05-14", count: 0 },
      ],
    },
    combined: {
      currentStreak: 14,
      longestStreak: 32,
      totalActivities: 1243,
      lastActivity: "2 hours ago",
      streakHistory: [
        { date: "2023-05-01", count: 5 },
        { date: "2023-05-02", count: 3 },
        { date: "2023-05-03", count: 7 },
        { date: "2023-05-04", count: 4 },
        { date: "2023-05-05", count: 8 },
        { date: "2023-05-06", count: 1 },
        { date: "2023-05-07", count: 0 },
        { date: "2023-05-08", count: 7 },
        { date: "2023-05-09", count: 5 },
        { date: "2023-05-10", count: 4 },
        { date: "2023-05-11", count: 6 },
        { date: "2023-05-12", count: 9 },
        { date: "2023-05-13", count: 3 },
        { date: "2023-05-14", count: 3 },
      ],
    },
  }

  // Helper function to render contribution cells
  const renderContributionCells = (data: { date: string; count: number }[]) => {
    return data.map((day, index) => {
      let bgColor = "bg-card"
      if (day.count > 0) {
        if (day.count <= 2) bgColor = "bg-accent-purple/30"
        else if (day.count <= 4) bgColor = "bg-accent-purple/50"
        else if (day.count <= 6) bgColor = "bg-accent-purple/70"
        else bgColor = "bg-accent-purple"
      }

      return (
        <div
          key={index}
          className={`w-6 h-6 ${bgColor} rounded-sm`}
          title={`${day.date}: ${day.count} contributions`}
        />
      )
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <Trophy className="h-5 w-5 mr-2 text-accent-orange" />
          Streak Tracker
        </CardTitle>
        <CardDescription>Track your coding activity across platforms</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="combined">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="combined">All Platforms</TabsTrigger>
            <TabsTrigger value="github">GitHub</TabsTrigger>
            <TabsTrigger value="leetcode">LeetCode</TabsTrigger>
          </TabsList>

          <TabsContent value="combined">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-muted">Current Streak</div>
                  <div className="text-3xl font-bold">{contributionData.combined.currentStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Longest Streak</div>
                  <div className="text-3xl font-bold">{contributionData.combined.longestStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Total Activities</div>
                  <div className="text-3xl font-bold">{contributionData.combined.totalActivities}</div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">Last 14 Days</div>
                  <div className="text-xs text-muted">Last activity: {contributionData.combined.lastActivity}</div>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {renderContributionCells(contributionData.combined.streakHistory)}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-accent-purple">14 Day Streak</Badge>
                  <Badge variant="outline">Level 3</Badge>
                </div>
                <div className="text-sm text-muted flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  May 2023
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="github">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-muted">Current Streak</div>
                  <div className="text-3xl font-bold">{contributionData.github.currentStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Longest Streak</div>
                  <div className="text-3xl font-bold">{contributionData.github.longestStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Total Contributions</div>
                  <div className="text-3xl font-bold">{contributionData.github.totalContributions}</div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">Last 14 Days</div>
                  <div className="text-xs text-muted">
                    Last contribution: {contributionData.github.lastContribution}
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {renderContributionCells(contributionData.github.streakHistory)}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-accent-purple">14 Day Streak</Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Github className="h-3 w-3" /> GitHub Pro
                  </Badge>
                </div>
                <div className="text-sm text-muted flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  May 2023
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="leetcode">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-muted">Current Streak</div>
                  <div className="text-3xl font-bold">{contributionData.leetcode.currentStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Longest Streak</div>
                  <div className="text-3xl font-bold">{contributionData.leetcode.longestStreak} days</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted">Total Solved</div>
                  <div className="text-3xl font-bold">{contributionData.leetcode.totalSolved}</div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">Last 14 Days</div>
                  <div className="text-xs text-muted">Last solved: {contributionData.leetcode.lastSolved}</div>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {renderContributionCells(contributionData.leetcode.streakHistory)}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-accent-purple">7 Day Streak</Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Code className="h-3 w-3" /> LeetCode Premium
                  </Badge>
                </div>
                <div className="text-sm text-muted flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  May 2023
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, Filter, Terminal } from "lucide-react"

export function ProfileActivityLog() {
  const [searchQuery, setSearchQuery] = useState("")
  const [platformFilter, setPlatformFilter] = useState("all")

  const activities = [
    {
      id: 1,
      date: "2025-05-14",
      platform: "GitHub",
      action: "Pushed 3 commits to",
      target: "portfolio-site",
      link: "#",
      platformColor: "bg-[#2b3137]",
    },
    {
      id: 2,
      date: "2025-05-13",
      platform: "LeetCode",
      action: "Solved",
      target: "Kth Smallest Element",
      link: "#",
      platformColor: "bg-[#ffa116]",
    },
    {
      id: 3,
      date: "2025-05-12",
      platform: "Medium",
      action: "Published",
      target: "My YC Journey",
      link: "#",
      platformColor: "bg-black",
    },
    {
      id: 4,
      date: "2025-05-10",
      platform: "Product Hunt",
      action: "Launched",
      target: "DevSync",
      link: "#",
      platformColor: "bg-[#da552f]",
    },
    {
      id: 5,
      date: "2025-05-09",
      platform: "Stack Overflow",
      action: "Answered question",
      target: "How to optimize React rendering?",
      link: "#",
      platformColor: "bg-[#f48024]",
    },
    {
      id: 6,
      date: "2025-05-08",
      platform: "GitHub",
      action: "Created repository",
      target: "ai-code-assistant",
      link: "#",
      platformColor: "bg-[#2b3137]",
    },
    {
      id: 7,
      date: "2025-05-07",
      platform: "Hashnode",
      action: "Published",
      target: "Building with Next.js 14",
      link: "#",
      platformColor: "bg-[#2962ff]",
    },
    {
      id: 8,
      date: "2025-05-06",
      platform: "LeetCode",
      action: "Participated in contest",
      target: "Weekly Contest 345",
      link: "#",
      platformColor: "bg-[#ffa116]",
    },
    {
      id: 9,
      date: "2025-05-05",
      platform: "Twitter/X",
      action: "Posted thread about",
      target: "AI in developer workflows",
      link: "#",
      platformColor: "bg-black",
    },
    {
      id: 10,
      date: "2025-05-04",
      platform: "Kaggle",
      action: "Submitted notebook to",
      target: "Image Classification Challenge",
      link: "#",
      platformColor: "bg-[#20beff]",
    },
    {
      id: 11,
      date: "2025-05-03",
      platform: "GitHub",
      action: "Merged pull request in",
      target: "open-source-project",
      link: "#",
      platformColor: "bg-[#2b3137]",
    },
    {
      id: 12,
      date: "2025-05-02",
      platform: "Dev.to",
      action: "Published",
      target: "Understanding TypeScript Generics",
      link: "#",
      platformColor: "bg-black",
    },
  ]

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.platform.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesPlatform = platformFilter === "all" || activity.platform === platformFilter

    return matchesSearch && matchesPlatform
  })

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
          <Terminal className="mr-2 h-6 w-6 text-purple-500" />
          Activity Log
        </CardTitle>
        <CardDescription>Comprehensive log of your activities across all platforms</CardDescription>
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="GitHub">GitHub</SelectItem>
                <SelectItem value="LeetCode">LeetCode</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Product Hunt">Product Hunt</SelectItem>
                <SelectItem value="Stack Overflow">Stack Overflow</SelectItem>
                <SelectItem value="Hashnode">Hashnode</SelectItem>
                <SelectItem value="Twitter/X">Twitter/X</SelectItem>
                <SelectItem value="Kaggle">Kaggle</SelectItem>
                <SelectItem value="Dev.to">Dev.to</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Calendar className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border bg-black text-white font-mono text-sm overflow-hidden">
          <div className="bg-zinc-800 px-4 py-2 border-b border-zinc-700 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-zinc-400 text-xs">developer_activity_log.sh</div>
            <div></div>
          </div>
          <div className="p-4 max-h-[400px] overflow-y-auto terminal-scrollbar">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity) => (
                <div key={activity.id} className="mb-2 last:mb-0 terminal-line group">
                  <span className="text-green-400">[{activity.date}]</span>{" "}
                  <Badge variant="outline" className={`${activity.platformColor} text-white border-none ml-1 mr-2`}>
                    {activity.platform}
                  </Badge>
                  <span className="text-zinc-300">{activity.action}</span>{" "}
                  <a
                    href={activity.link}
                    className="text-blue-400 hover:underline group-hover:text-blue-300 transition-colors"
                  >
                    {activity.target}
                  </a>
                </div>
              ))
            ) : (
              <div className="text-zinc-400">No activities match your search criteria.</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

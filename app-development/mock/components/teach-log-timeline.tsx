"use client"

import { useState } from "react"
import { Calendar, Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { TeachLog } from "../data/teach-logs"

interface TeachLogTimelineProps {
  teachLogs: TeachLog[]
  userId?: string
  limit?: number
  showFilters?: boolean
}

export default function TeachLogTimeline({ teachLogs, userId, limit, showFilters = true }: TeachLogTimelineProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  // Filter logs by type if filter is active
  let filteredLogs = teachLogs
    .filter((log) => (userId ? log.userId === userId : true))
    .filter((log) => (activeFilter ? log.type === activeFilter : true))
    .filter((log) => {
      if (activeTab === "all") return true
      if (activeTab === "public") return log.isPublic
      if (activeTab === "private") return !log.isPublic
      return true
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  filteredLogs = filteredLogs.slice(0, limit || filteredLogs.length)

  // Get log type icon
  const getLogTypeIcon = (type: string) => {
    switch (type) {
      case "livestream":
        return "🎥"
      case "course":
        return "📚"
      case "project":
        return "🛠️"
      case "article":
        return "📝"
      case "snippet":
        return "💻"
      case "milestone":
        return "🏆"
      default:
        return "📌"
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Teaching Timeline</CardTitle>
          {showFilters && (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-xs h-8 px-2">
                <Filter className="h-3 w-3 mr-1" />
                Filter
              </Button>
              <Button variant="ghost" size="sm" className="text-xs h-8 px-2">
                <Calendar className="h-3 w-3 mr-1" />
                Date
              </Button>
            </div>
          )}
        </div>
        {showFilters && (
          <Tabs defaultValue="all" className="w-full mt-2" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="public">Public</TabsTrigger>
              <TabsTrigger value="private">Private</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-6">
          {filteredLogs.map((log) => (
            <div key={log.id} className="relative pl-6 pb-6 border-l border-border">
              <div className="absolute left-0 top-0 -translate-x-1/2 w-6 h-6 rounded-full bg-background border border-border flex items-center justify-center">
                <span>{getLogTypeIcon(log.type)}</span>
              </div>
              <div className="flex items-center justify-between mb-1">
                <Badge variant="outline" className="text-xs capitalize">
                  {log.type}
                </Badge>
                <span className="text-xs text-muted flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(log.date)}
                </span>
              </div>
              <h3 className="text-sm font-medium">{log.title}</h3>
              <p className="text-xs text-muted mt-1">{log.description}</p>
              {log.metrics && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {log.metrics.views && (
                    <Badge variant="secondary" className="text-xs">
                      {log.metrics.views} views
                    </Badge>
                  )}
                  {log.metrics.likes && (
                    <Badge variant="secondary" className="text-xs">
                      {log.metrics.likes} likes
                    </Badge>
                  )}
                  {log.metrics.students && (
                    <Badge variant="secondary" className="text-xs">
                      {log.metrics.students} students
                    </Badge>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

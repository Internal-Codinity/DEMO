"use client"

import { useState } from "react"
import { Play, Search, TestTube } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockTestSuites } from "@/mock-data/test-suites"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function TestSuites() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredSuites = mockTestSuites.filter((suite) => {
    const matchesSearch =
      suite.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      suite.project.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filter === "all" || suite.project === filter

    return matchesSearch && matchesFilter
  })

  // Get unique projects for filter
  const projects = Array.from(new Set(mockTestSuites.map((suite) => suite.project)))

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "passing":
        return "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300"
      case "failing":
        return "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300"
      case "partial":
        return "bg-amber-100 text-amber-500 dark:bg-amber-900 dark:text-amber-300"
      default:
        return "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
    }
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search test suites..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map((project) => (
              <SelectItem key={project} value={project}>
                {project}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
              <div className="col-span-3">Test Suite</div>
              <div className="col-span-2">Project</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Tests</div>
              <div className="col-span-2">Last Run</div>
              <div className="col-span-1">Actions</div>
            </div>
            <div className="divide-y">
              {filteredSuites.map((suite, index) => (
                <div
                  key={suite.id}
                  className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="col-span-3">
                    <div className="flex items-center">
                      <TestTube className="h-4 w-4 mr-2 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{suite.name}</div>
                        <div className="text-xs text-muted-foreground">{suite.type}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline">{suite.project}</Badge>
                  </div>
                  <div className="col-span-2">
                    <Badge className={getStatusColor(suite.status)}>{suite.status}</Badge>
                  </div>
                  <div className="col-span-2">
                    <div className="text-sm">
                      {suite.passing}/{suite.total} passing
                    </div>
                    <Progress value={(suite.passing / suite.total) * 100} className="h-1.5 mt-1" />
                  </div>
                  <div className="col-span-2 text-sm">{suite.lastRun}</div>
                  <div className="col-span-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Play className="h-4 w-4" />
                      <span className="sr-only">Run</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

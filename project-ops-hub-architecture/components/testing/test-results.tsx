"use client"

import { useState } from "react"
import { Check, Clock, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockTestResults } from "@/mock-data/test-results"
import { Badge } from "@/components/ui/badge"

export function TestResults() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredResults = mockTestResults.filter((result) => {
    const matchesSearch =
      result.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.suite.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filter === "all" || result.suite === filter
    const matchesStatus = statusFilter === "all" || result.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesFilter && matchesStatus
  })

  // Get unique suites for filter
  const suites = Array.from(new Set(mockTestResults.map((result) => result.suite)))

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "passed":
        return <Check className="h-4 w-4 text-green-500" />
      case "failed":
        return <X className="h-4 w-4 text-red-500" />
      case "skipped":
        return <Clock className="h-4 w-4 text-amber-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "passed":
        return "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300"
      case "failed":
        return "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300"
      case "skipped":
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
            placeholder="Search test results..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by suite" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Suites</SelectItem>
            {suites.map((suite) => (
              <SelectItem key={suite} value={suite}>
                {suite}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="passed">Passed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="skipped">Skipped</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
              <div className="col-span-1">Status</div>
              <div className="col-span-4">Test Name</div>
              <div className="col-span-2">Suite</div>
              <div className="col-span-2">Duration</div>
              <div className="col-span-2">Last Run</div>
              <div className="col-span-1">Actions</div>
            </div>
            <div className="divide-y">
              {filteredResults.map((result, index) => (
                <div
                  key={result.id}
                  className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="col-span-1">
                    <div className="flex items-center">
                      {getStatusIcon(result.status)}
                      <Badge className={`ml-2 ${getStatusColor(result.status)}`}>{result.status}</Badge>
                    </div>
                  </div>
                  <div className="col-span-4">
                    <div className="font-medium">{result.name}</div>
                    {result.error && <div className="text-xs text-red-500 mt-1">{result.error}</div>}
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline">{result.suite}</Badge>
                  </div>
                  <div className="col-span-2 text-sm">{result.duration}ms</div>
                  <div className="col-span-2 text-sm">{result.lastRun}</div>
                  <div className="col-span-1">
                    <Button variant="ghost" size="sm">
                      View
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

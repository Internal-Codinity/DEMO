"use client"

import { useState } from "react"
import { GitBranch, GitMerge, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockGitBranches } from "@/mock-data/git-branches"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function GitBranches() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredBranches = mockGitBranches.filter((branch) => {
    const matchesSearch =
      branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.repository.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filter === "all" || branch.repository === filter

    return matchesSearch && matchesFilter
  })

  // Get unique repositories for filter
  const repositories = Array.from(new Set(mockGitBranches.map((branch) => branch.repository)))

  const getBranchStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300"
      case "stale":
        return "bg-amber-100 text-amber-500 dark:bg-amber-900 dark:text-amber-300"
      case "merged":
        return "bg-purple-100 text-purple-500 dark:bg-purple-900 dark:text-purple-300"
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
            placeholder="Search branches..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by repository" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Repositories</SelectItem>
            {repositories.map((repo) => (
              <SelectItem key={repo} value={repo}>
                {repo}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium border-b">
              <div className="col-span-3">Branch</div>
              <div className="col-span-2">Repository</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Last Commit</div>
              <div className="col-span-2">Ahead/Behind</div>
              <div className="col-span-1">Actions</div>
            </div>
            <div className="divide-y">
              {filteredBranches.map((branch, index) => (
                <div
                  key={`${branch.repository}-${branch.name}`}
                  className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="col-span-3">
                    <div className="flex items-center">
                      <GitBranch className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-medium">{branch.name}</span>
                      {branch.isDefault && (
                        <Badge className="ml-2 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                          Default
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline">{branch.repository}</Badge>
                  </div>
                  <div className="col-span-2">
                    <Badge className={getBranchStatusColor(branch.status)}>{branch.status}</Badge>
                  </div>
                  <div className="col-span-2 text-sm">
                    <div>{branch.lastCommitDate}</div>
                    <div className="text-xs text-muted-foreground truncate">{branch.lastCommitMessage}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {branch.aheadCount > 0 && `${branch.aheadCount} ahead`}
                        {branch.behindCount > 0 && branch.aheadCount > 0 && ", "}
                        {branch.behindCount > 0 && `${branch.behindCount} behind`}
                      </span>
                    </div>
                    {(branch.aheadCount > 0 || branch.behindCount > 0) && (
                      <Progress
                        value={(branch.aheadCount / (branch.aheadCount + branch.behindCount)) * 100}
                        className="h-1.5 mt-1"
                      />
                    )}
                  </div>
                  <div className="col-span-1 flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <GitMerge className="h-4 w-4" />
                      <span className="sr-only">Merge</span>
                    </Button>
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

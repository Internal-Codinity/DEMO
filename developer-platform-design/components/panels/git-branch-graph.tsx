"use client"

import { useState, useEffect } from "react"
import { GitBranch, GitCommit, GitMerge, Search, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Sample git data
const branches = [
  { name: "main", color: "#2563eb" },
  { name: "feature/auth", color: "#16a34a" },
  { name: "feature/ui", color: "#d97706" },
  { name: "bugfix/login", color: "#dc2626" },
]

const commits = [
  {
    id: "a1b2c3d",
    message: "Update README with new API documentation",
    author: "John Doe",
    date: "2023-05-15 14:32",
    branch: "main",
    parents: [],
  },
  {
    id: "e4f5g6h",
    message: "Implement OAuth authentication flow",
    author: "Sarah Chen",
    date: "2023-05-14 11:20",
    branch: "feature/auth",
    parents: ["a1b2c3d"],
  },
  {
    id: "i7j8k9l",
    message: "Fix login redirect issue",
    author: "Alex Kim",
    date: "2023-05-13 09:45",
    branch: "bugfix/login",
    parents: ["a1b2c3d"],
  },
  {
    id: "m1n2o3p",
    message: "Add new button component",
    author: "Priya Sharma",
    date: "2023-05-12 16:18",
    branch: "feature/ui",
    parents: ["a1b2c3d"],
  },
  {
    id: "q4r5s6t",
    message: "Merge bugfix/login into main",
    author: "John Doe",
    date: "2023-05-11 13:05",
    branch: "main",
    parents: ["i7j8k9l", "a1b2c3d"],
    isMerge: true,
  },
  {
    id: "u7v8w9x",
    message: "Initial commit",
    author: "John Doe",
    date: "2023-05-10 10:00",
    branch: "main",
    parents: [],
  },
]

interface GitBranchGraphProps {
  repoPath?: string
  githubUrl?: string
}

export function GitBranchGraph({ repoPath, githubUrl }: GitBranchGraphProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null)
  const [hoveredCommit, setHoveredCommit] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Simulate loading effect
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredCommits = commits.filter(
    (commit) =>
      (selectedBranch ? commit.branch === selectedBranch : true) &&
      (searchQuery
        ? commit.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
          commit.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          commit.id.includes(searchQuery.toLowerCase())
        : true),
  )

  const getBranchColor = (branchName: string) => {
    const branch = branches.find((b) => b.name === branchName)
    return branch ? branch.color : "#64748b"
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Git Branch Graph</CardTitle>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-8">
              <RefreshCw className="mr-2 h-3.5 w-3.5" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Download className="mr-2 h-3.5 w-3.5" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border-b border-border p-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search commits..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select
              value={selectedBranch || "all"}
              onValueChange={(value) => setSelectedBranch(value === "all" ? null : value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All branches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All branches</SelectItem>
                {branches.map((branch) => (
                  <SelectItem key={branch.name} value={branch.name}>
                    <div className="flex items-center">
                      <span className="mr-2 h-2 w-2 rounded-full" style={{ backgroundColor: branch.color }}></span>
                      {branch.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <TooltipProvider>
          <ScrollArea className="h-[calc(100%-7.5rem)] w-full">
            {isLoading ? (
              <div className="flex h-full items-center justify-center p-8">
                <div className="flex flex-col items-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">Loading repository data...</p>
                </div>
              </div>
            ) : (
              <div className="relative p-4">
                {/* Branch lines */}
                <div className="absolute inset-0 p-4">
                  {branches.map((branch, index) => (
                    <div
                      key={branch.name}
                      className="absolute top-0 bottom-0 w-0.5"
                      style={{
                        backgroundColor: branch.color,
                        left: `${50 + index * 30}px`,
                        opacity: selectedBranch && selectedBranch !== branch.name ? 0.3 : 1,
                      }}
                    ></div>
                  ))}
                </div>

                {/* Commits */}
                <div className="relative space-y-8">
                  {filteredCommits.map((commit, index) => {
                    const branchIndex = branches.findIndex((b) => b.name === commit.branch)
                    const left = 50 + branchIndex * 30

                    return (
                      <div key={commit.id} className="relative flex items-center pl-[200px]">
                        {/* Commit node */}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div
                              className="absolute z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                              style={{
                                backgroundColor: getBranchColor(commit.branch),
                                left: `${left}px`,
                              }}
                              onMouseEnter={() => setHoveredCommit(commit.id)}
                              onMouseLeave={() => setHoveredCommit(null)}
                            >
                              {commit.isMerge ? (
                                <GitMerge className="h-4 w-4 text-white" />
                              ) : commit.parents.length > 0 ? (
                                <GitCommit className="h-4 w-4 text-white" />
                              ) : (
                                <GitBranch className="h-4 w-4 text-white" />
                              )}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="max-w-sm">
                            <div className="space-y-1">
                              <p className="font-mono text-xs">{commit.id}</p>
                              <p className="font-medium">{commit.message}</p>
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>{commit.author}</span>
                                <span>{commit.date}</span>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>

                        {/* Merge lines */}
                        {commit.isMerge &&
                          commit.parents.map((parentId) => {
                            const parentCommit = commits.find((c) => c.id === parentId)
                            if (!parentCommit) return null
                            const parentBranchIndex = branches.findIndex((b) => b.name === parentCommit.branch)
                            const parentLeft = 50 + parentBranchIndex * 30

                            return (
                              <div
                                key={`${commit.id}-${parentId}`}
                                className="absolute h-0.5"
                                style={{
                                  backgroundColor: getBranchColor(parentCommit.branch),
                                  left: `${Math.min(left, parentLeft)}px`,
                                  width: `${Math.abs(left - parentLeft)}px`,
                                  top: "16px",
                                }}
                              ></div>
                            )
                          })}

                        {/* Commit info */}
                        <div
                          className={`ml-4 rounded-md p-2 transition-colors ${
                            hoveredCommit === commit.id ? "bg-secondary" : ""
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">{commit.id.substring(0, 7)}</span>
                            <span className="font-medium">{commit.message}</span>
                            <Badge
                              variant="outline"
                              className="ml-2"
                              style={{
                                borderColor: getBranchColor(commit.branch),
                                color: getBranchColor(commit.branch),
                              }}
                            >
                              {commit.branch}
                            </Badge>
                          </div>
                          <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                            <span>{commit.author}</span>
                            <span>{commit.date}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </ScrollArea>
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}

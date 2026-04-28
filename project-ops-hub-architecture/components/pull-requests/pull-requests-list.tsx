"use client"

import { useState } from "react"
import { GitMerge, GitPullRequest, MessageSquare, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockPullRequests } from "@/mock-data/pull-requests"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function PullRequestsList({ filter = "all" }: { filter?: "all" | "open" | "closed" }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [repoFilter, setRepoFilter] = useState("all")

  const filteredPRs = mockPullRequests.filter((pr) => {
    const matchesSearch =
      pr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pr.repository.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pr.author.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRepoFilter = repoFilter === "all" || pr.repository === repoFilter

    const matchesStatusFilter =
      filter === "all" ||
      (filter === "open" && pr.status === "Open") ||
      (filter === "closed" && (pr.status === "Merged" || pr.status === "Closed"))

    return matchesSearch && matchesRepoFilter && matchesStatusFilter
  })

  // Get unique repositories for filter
  const repositories = Array.from(new Set(mockPullRequests.map((pr) => pr.repository)))

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300"
      case "Merged":
        return "bg-purple-100 text-purple-500 dark:bg-purple-900 dark:text-purple-300"
      case "Closed":
        return "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300"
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
            placeholder="Search pull requests..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={repoFilter} onValueChange={setRepoFilter}>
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
              <div className="col-span-5">Title</div>
              <div className="col-span-2">Repository</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-2">Author</div>
              <div className="col-span-1">Comments</div>
              <div className="col-span-1">Actions</div>
            </div>
            <div className="divide-y">
              {filteredPRs.map((pr, index) => (
                <div
                  key={pr.id}
                  className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="col-span-5">
                    <div className="flex items-center">
                      {pr.status === "Open" ? (
                        <GitPullRequest className="h-4 w-4 mr-2 text-green-500" />
                      ) : pr.status === "Merged" ? (
                        <GitMerge className="h-4 w-4 mr-2 text-purple-500" />
                      ) : (
                        <GitPullRequest className="h-4 w-4 mr-2 text-red-500" />
                      )}
                      <div>
                        <div className="font-medium">{pr.title}</div>
                        <div className="text-xs text-muted-foreground">
                          #{pr.number} opened {pr.createdAt}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline">{pr.repository}</Badge>
                  </div>
                  <div className="col-span-1">
                    <Badge className={getStatusColor(pr.status)}>{pr.status}</Badge>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarImage src={pr.authorAvatar || "/placeholder.svg"} alt={pr.author} />
                        <AvatarFallback>{pr.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{pr.author}</span>
                    </div>
                  </div>
                  <div className="col-span-1">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1 text-muted-foreground" />
                      <span className="text-sm">{pr.comments}</span>
                    </div>
                  </div>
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

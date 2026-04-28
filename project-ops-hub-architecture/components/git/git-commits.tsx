"use client"

import { useState } from "react"
import { GitCommit, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockGitCommits } from "@/mock-data/git-commits"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function GitCommits() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredCommits = mockGitCommits.filter((commit) => {
    const matchesSearch =
      commit.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      commit.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      commit.author.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filter === "all" || commit.repository === filter

    return matchesSearch && matchesFilter
  })

  // Get unique repositories for filter
  const repositories = Array.from(new Set(mockGitCommits.map((commit) => commit.repository)))

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search commits..."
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
              <div className="col-span-1">Hash</div>
              <div className="col-span-5">Message</div>
              <div className="col-span-2">Author</div>
              <div className="col-span-2">Repository</div>
              <div className="col-span-1">Date</div>
              <div className="col-span-1">Actions</div>
            </div>
            <div className="divide-y">
              {filteredCommits.map((commit, index) => (
                <div
                  key={commit.hash}
                  className="grid grid-cols-12 gap-4 p-4 items-center animate-fade-in hover:bg-muted/20 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="col-span-1 flex items-center">
                    <GitCommit className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-xs font-mono">{commit.hash.substring(0, 7)}</span>
                  </div>
                  <div className="col-span-5 text-sm">{commit.message}</div>
                  <div className="col-span-2">
                    <div className="flex items-center">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarImage src={commit.avatarUrl || "/placeholder.svg"} alt={commit.author} />
                        <AvatarFallback>{commit.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{commit.author}</span>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <Badge variant="outline">{commit.repository}</Badge>
                  </div>
                  <div className="col-span-1 text-xs text-muted-foreground">{commit.date}</div>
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

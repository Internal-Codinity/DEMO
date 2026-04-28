"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, GitBranch, GitCommit, GitFork, Search, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { mockGitRepositories } from "@/mock-data/git-repositories"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function GitRepositories() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredRepos = mockGitRepositories.filter(
    (repo) =>
      repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search repositories..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredRepos.map((repo, index) => (
          <Card
            key={repo.id}
            className="card-hover-effect animate-slide-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-medium">{repo.name}</CardTitle>
                <Badge variant={repo.isPrivate ? "outline" : "secondary"}>
                  {repo.isPrivate ? "Private" : "Public"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{repo.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <GitBranch className="h-4 w-4 mr-1 text-muted-foreground" />
                    <span>Default: {repo.defaultBranch}</span>
                  </div>
                  <div className="flex items-center">
                    <GitCommit className="h-4 w-4 mr-1 text-muted-foreground" />
                    <span>{repo.commits} commits</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1 text-muted-foreground" />
                    <span>{repo.stars} stars</span>
                  </div>
                  <div className="flex items-center">
                    <GitFork className="h-4 w-4 mr-1 text-muted-foreground" />
                    <span>{repo.forks} forks</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Activity:</span>
                    <span>{repo.activityPercentage}%</span>
                  </div>
                  <Progress value={repo.activityPercentage} className="h-1.5" />
                </div>
                <div className="text-xs text-muted-foreground">Last updated: {repo.lastUpdated}</div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">
                <GitBranch className="mr-2 h-4 w-4" />
                Clone
              </Button>
              <Button size="sm" asChild>
                <Link href={`/git/repositories/${repo.id}`}>
                  View <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

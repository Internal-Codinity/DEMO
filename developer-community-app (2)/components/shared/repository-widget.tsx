"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Star, GitFork, ExternalLink, FolderSyncIcon as Sync } from "lucide-react"

interface RepositoryWidgetProps {
  repository: {
    id: string
    name: string
    description: string
    url: string
    language: string
    stars: number
    forks: number
    lastCommit: string
    provider: string
  }
  showActions?: boolean
}

export function RepositoryWidget({ repository, showActions = true }: RepositoryWidgetProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSync = async () => {
    setIsLoading(true)
    // Simulate sync
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <GitBranch className="w-4 h-4" />
              {repository.name}
            </CardTitle>
            <CardDescription className="mt-1">{repository.description}</CardDescription>
          </div>
          <Badge variant="outline">{repository.provider}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            {repository.stars}
          </div>
          <div className="flex items-center gap-1">
            <GitFork className="w-3 h-3" />
            {repository.forks}
          </div>
          <Badge variant="secondary" className="text-xs">
            {repository.language}
          </Badge>
        </div>

        <div className="text-xs text-muted-foreground">Last commit: {repository.lastCommit}</div>

        {showActions && (
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" asChild className="flex-1">
              <a href={repository.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3 h-3 mr-1" />
                View
              </a>
            </Button>
            <Button variant="outline" size="sm" onClick={handleSync} disabled={isLoading}>
              <Sync className="w-3 h-3" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

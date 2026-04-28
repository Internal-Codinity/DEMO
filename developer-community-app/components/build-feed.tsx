"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Heart, Bookmark, Github } from "lucide-react"
import { buildLogs } from "@/mock-data/build-logs"
import { useInteractiveHandlers } from "@/components/interactive-handlers"

export default function BuildFeed() {
  // Track liked, commented, and bookmarked posts
  const [interactions, setInteractions] = useState<
    Record<string, { liked: boolean; commented: boolean; bookmarked: boolean }>
  >({})
  const { handleLikePost, handleCommentPost, handleBookmarkPost } = useInteractiveHandlers()

  const toggleInteraction = (logId: string, type: "liked" | "commented" | "bookmarked") => {
    setInteractions((prev) => {
      const current = prev[logId] || { liked: false, commented: false, bookmarked: false }

      // Call the appropriate handler
      if (type === "liked") handleLikePost(logId)
      if (type === "commented") handleCommentPost(logId)
      if (type === "bookmarked") handleBookmarkPost(logId)

      return {
        ...prev,
        [logId]: {
          ...current,
          [type]: !current[type],
        },
      }
    })
  }

  return (
    <div className="space-y-6">
      {buildLogs.map((log) => {
        const interaction = interactions[log.id] || { liked: false, commented: false, bookmarked: false }

        return (
          <Card key={log.id} className="overflow-hidden">
            <CardHeader className="flex flex-row items-start gap-4 p-4 pb-0">
              <Avatar>
                <AvatarImage src={log.author.avatar || "/placeholder.svg"} alt={log.author.name} />
                <AvatarFallback>{log.author.name[0]}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{log.author.name}</h3>
                  <span className="text-sm text-muted">@{log.author.username}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <span>{log.date}</span>
                  {log.projectName && (
                    <>
                      <span>•</span>
                      <Badge variant="outline" className="bg-card text-foreground">
                        {log.projectName}
                      </Badge>
                    </>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {log.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <h4 className="font-medium">{log.title}</h4>
                <p className="text-muted">{log.content}</p>

                {log.image && (
                  <div className="mt-4 rounded-md overflow-hidden border border-border">
                    <img src={log.image || "/placeholder.svg"} alt="Build update" className="w-full object-cover" />
                  </div>
                )}

                {log.codeSnippet && (
                  <div className="bg-background/50 p-3 rounded-md border border-border overflow-x-auto">
                    <pre className="text-xs text-muted">{log.codeSnippet}</pre>
                  </div>
                )}

                {log.githubCommit && (
                  <a
                    href={log.githubCommit}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-muted hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                    <span>View commit on GitHub</span>
                  </a>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between p-4 pt-0">
              <div className="flex items-center gap-5">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex items-center gap-1 ${interaction.liked ? "text-accent-orange" : "text-muted"}`}
                  onClick={() => toggleInteraction(log.id, "liked")}
                >
                  <Heart className="h-4 w-4" fill={interaction.liked ? "currentColor" : "none"} />
                  <span>{interaction.liked ? log.reactions.likes + 1 : log.reactions.likes}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex items-center gap-1 ${interaction.commented ? "text-accent-blue" : "text-muted"}`}
                  onClick={() => toggleInteraction(log.id, "commented")}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{interaction.commented ? log.reactions.comments + 1 : log.reactions.comments}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex items-center gap-1 ${interaction.bookmarked ? "text-accent-purple" : "text-muted"}`}
                  onClick={() => toggleInteraction(log.id, "bookmarked")}
                >
                  <Bookmark className="h-4 w-4" fill={interaction.bookmarked ? "currentColor" : "none"} />
                  <span>{interaction.bookmarked ? log.reactions.bookmarks + 1 : log.reactions.bookmarks}</span>
                </Button>
              </div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}

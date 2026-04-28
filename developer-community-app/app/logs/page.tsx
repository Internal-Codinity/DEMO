"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bookmark, Heart, MessageSquare, Github, ImageIcon, CodeIcon, Hash } from "lucide-react"
import { buildLogs } from "@/mock-data/build-logs"
import { failLogs } from "@/mock-data/failLogs"

export default function LogsPage() {
  const [logContent, setLogContent] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const availableTags = [
    "debug",
    "milestone",
    "design",
    "auth",
    "api",
    "frontend",
    "backend",
    "database",
    "performance",
  ]

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Build Logs</h1>
        <p className="text-muted">Document your progress, share learnings, and build in public.</p>
      </div>

      <Card className="border border-border">
        <CardHeader className="p-4 pb-0">
          <h3 className="font-semibold">Post a Build Log</h3>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <Textarea
            placeholder="What are you working on today? Share your progress, challenges, or learnings..."
            className="min-h-[120px]"
            value={logContent}
            onChange={(e) => setLogContent(e.target.value)}
          />

          <div className="flex flex-wrap gap-2">
            {availableTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleTag(tag)}
              >
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              <span>Add Image</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <CodeIcon className="h-4 w-4" />
              <span>Add Code</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              <span>Link Commit</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Hash className="h-4 w-4" />
              <span>Project</span>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-end">
          <Button className="button-primary text-white">Post Build Log</Button>
        </CardFooter>
      </Card>

      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList className="grid grid-cols-2 w-[300px]">
          <TabsTrigger value="logs">Build Logs</TabsTrigger>
          <TabsTrigger value="fails">Fail Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="logs" className="space-y-6">
          {buildLogs
            .filter((log) => log.author.username === "sarahcodes")
            .map((log) => (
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
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                      <Heart className="h-4 w-4" />
                      <span>{log.reactions.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                      <MessageSquare className="h-4 w-4" />
                      <span>{log.reactions.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                      <Bookmark className="h-4 w-4" />
                      <span>{log.reactions.bookmarks}</span>
                    </Button>
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="fails" className="space-y-6">
          {failLogs
            .filter((log) => log.author.username === "sarahcodes")
            .map((log) => (
              <Card key={log.id} className="overflow-hidden border-l-4 border-l-accent-orange">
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
                    <h4 className="font-medium text-accent-orange">{log.title}</h4>

                    <div className="space-y-2">
                      <h5 className="text-sm font-medium">Problem:</h5>
                      <p className="text-muted">{log.problem}</p>
                    </div>

                    <div className="space-y-2">
                      <h5 className="text-sm font-medium">What I Tried:</h5>
                      <p className="text-muted">{log.attempt}</p>
                    </div>

                    <div className="space-y-2">
                      <h5 className="text-sm font-medium">What I Learned:</h5>
                      <p className="text-muted">{log.insight}</p>
                    </div>

                    {log.codeSnippet && (
                      <div className="bg-background/50 p-3 rounded-md border border-border overflow-x-auto">
                        <pre className="text-xs text-muted">{log.codeSnippet}</pre>
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between p-4 pt-0">
                  <div className="flex items-center gap-5">
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                      <Heart className="h-4 w-4" />
                      <span>{log.upvotes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted">
                      <MessageSquare className="h-4 w-4" />
                      <span>{log.comments}</span>
                    </Button>
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}

          <Card className="border border-dashed border-border p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-card flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-xl font-medium">Share Your Failures and Learnings</h3>
            <p className="text-muted max-w-md">
              Documenting your failures is just as valuable as sharing your successes. Reflect on what went wrong and
              what you learned from it.
            </p>
            <Button className="button-primary text-white">Create Fail Log</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

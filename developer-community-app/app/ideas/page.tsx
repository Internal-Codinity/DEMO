import { Card, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUp, MessagesSquare, ThumbsUp, Users, Plus } from "lucide-react"
import { ideas } from "@/mock-data/ideas"

export default function IdeasPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Idea Incubator</h1>
          <p className="text-muted">Share your ideas, get feedback, and find collaborators.</p>
        </div>
        <Button className="button-primary text-white flex items-center gap-2">
          <Plus className="h-4 w-4" />
          <span>Share Idea</span>
        </Button>
      </div>

      <Tabs defaultValue="popular" className="space-y-8">
        <TabsList className="grid grid-cols-3 w-[360px]">
          <TabsTrigger value="popular">Popular</TabsTrigger>
          <TabsTrigger value="new">New</TabsTrigger>
          <TabsTrigger value="mine">My Ideas</TabsTrigger>
        </TabsList>

        <div className="space-y-6">
          {ideas.map((idea) => (
            <Card key={idea.id} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="p-4 md:w-16 flex md:flex-col items-center md:justify-start gap-4 md:border-r border-border">
                  <Button variant="ghost" size="sm" className="flex flex-col items-center p-0 h-auto">
                    <ArrowUp className="h-5 w-5" />
                    <span className="text-sm font-medium">{idea.votes.upvotes}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="flex flex-col items-center p-0 h-auto">
                    <MessagesSquare className="h-5 w-5" />
                    <span className="text-sm font-medium">{idea.comments.length}</span>
                  </Button>
                </div>

                <div className="flex-1 p-4">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            className={`
                              ${
                                idea.status === "exploring"
                                  ? "bg-accent-blue"
                                  : idea.status === "building"
                                    ? "bg-accent-purple"
                                    : "bg-accent-orange"
                              }
                              text-white
                            `}
                          >
                            {formatStatus(idea.status)}
                          </Badge>
                          <span className="text-sm text-muted">{idea.datePosted}</span>
                        </div>
                        <h3 className="text-xl font-semibold">{idea.title}</h3>
                      </div>

                      <Avatar>
                        <AvatarImage src={idea.author.avatar || "/placeholder.svg"} alt={idea.author.name} />
                        <AvatarFallback>{idea.author.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="space-y-2">
                      <div className="space-y-1">
                        <h4 className="text-sm font-medium">Problem:</h4>
                        <p className="text-muted">{idea.problem}</p>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium">Solution:</h4>
                        <p className="text-muted">{idea.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {idea.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4 items-center">
                      <div className="flex items-center gap-1 text-sm">
                        <ThumbsUp className="h-4 w-4 text-accent-blue" />
                        <span>
                          <strong>{idea.votes.wouldUse}</strong> would use this
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <Users className="h-4 w-4 text-accent-purple" />
                        <span>
                          <strong>{idea.votes.wouldContribute}</strong> would contribute
                        </span>
                      </div>

                      {idea.collaborators.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted">Collaborators:</span>
                          <div className="flex -space-x-2">
                            {idea.collaborators.map((collab, index) => (
                              <Avatar key={index} className="h-6 w-6 border-2 border-background">
                                <AvatarImage src={collab.avatar || "/placeholder.svg"} alt={collab.name} />
                                <AvatarFallback>{collab.name[0]}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {idea.comments.length > 0 && (
                <div className="border-t border-border p-4 space-y-3">
                  <h4 className="text-sm font-medium">Recent Comments</h4>

                  {idea.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={comment.author.avatar || "/placeholder.svg"} alt={comment.author.name} />
                        <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{comment.author.name}</span>
                          <span className="text-xs text-muted">{comment.datePosted}</span>
                        </div>
                        <p className="text-sm text-muted">{comment.content}</p>
                      </div>
                    </div>
                  ))}

                  {idea.comments.length > 2 && (
                    <Button variant="ghost" size="sm" className="text-sm text-muted w-full">
                      See all {idea.comments.length} comments
                    </Button>
                  )}
                </div>
              )}

              <CardFooter className="p-4 pt-0 flex justify-between gap-4">
                <Button variant="outline" size="sm" className="flex-1">
                  I'd Use This
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  I'd Build This
                </Button>
                <Button className="button-primary text-white flex-1">Comment</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Tabs>
    </div>
  )
}

function formatStatus(status: string) {
  switch (status) {
    case "exploring":
      return "Exploring"
    case "building":
      return "Building"
    case "shipped":
      return "Shipped"
    default:
      return status.charAt(0).toUpperCase() + status.slice(1)
  }
}

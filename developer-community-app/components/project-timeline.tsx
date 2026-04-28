import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GitCommit, GitPullRequest, Code, FileText, GitMerge, Clock, Calendar } from "lucide-react"

export default function ProjectTimeline() {
  // Mock timeline data
  const timelineEvents = [
    {
      id: 1,
      type: "commit",
      title: "Fix authentication bug with Google OAuth",
      description: "Fixed issue where Google OAuth login would fail on mobile devices",
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      timestamp: "2 hours ago",
      metadata: {
        commitId: "a1b2c3d",
        branch: "main",
      },
    },
    {
      id: 2,
      type: "pull-request",
      title: "Add dashboard UI improvements",
      description: "Redesigned dashboard with better mobile responsiveness and new charts",
      user: {
        name: "Maya Johnson",
        username: "mayacodes",
        avatar: "/placeholder.svg?height=40&width=40&text=MJ",
      },
      timestamp: "Yesterday",
      metadata: {
        prNumber: "#42",
        status: "open",
      },
    },
    {
      id: 3,
      type: "build-log",
      title: "Implemented real-time notifications",
      description: "Added WebSocket support for real-time notifications and activity feed updates",
      user: {
        name: "Alex Rivera",
        username: "alexdev",
        avatar: "/placeholder.svg?height=40&width=40&text=AR",
      },
      timestamp: "2 days ago",
    },
    {
      id: 4,
      type: "milestone",
      title: "Alpha Release",
      description: "First alpha version released to early testers",
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      timestamp: "1 week ago",
      metadata: {
        version: "0.1.0",
      },
    },
    {
      id: 5,
      type: "merge",
      title: "Merge PR #37: User authentication system",
      description: "Implemented complete user authentication with email and social providers",
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      timestamp: "2 weeks ago",
      metadata: {
        prNumber: "#37",
        branch: "main",
      },
    },
    {
      id: 6,
      type: "project-start",
      title: "Project Started",
      description: "Initial commit and project setup",
      user: {
        name: "Sarah Chen",
        username: "sarahcodes",
        avatar: "/placeholder.svg?height=40&width=40&text=SC",
      },
      timestamp: "1 month ago",
    },
  ]

  // Function to get icon based on event type
  const getEventIcon = (type: string) => {
    switch (type) {
      case "commit":
        return <GitCommit className="h-5 w-5 text-accent-blue" />
      case "pull-request":
        return <GitPullRequest className="h-5 w-5 text-accent-purple" />
      case "build-log":
        return <FileText className="h-5 w-5 text-accent-orange" />
      case "milestone":
        return <Calendar className="h-5 w-5 text-green-500" />
      case "merge":
        return <GitMerge className="h-5 w-5 text-pink-500" />
      case "project-start":
        return <Code className="h-5 w-5 text-yellow-500" />
      default:
        return <Clock className="h-5 w-5" />
    }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <h2 className="text-xl font-bold">Project Timeline</h2>
      </CardHeader>
      <CardContent className="p-4">
        <div className="relative">
          <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-border" />

          {timelineEvents.map((event, index) => (
            <div key={event.id} className="relative flex gap-4 pb-8">
              <div className="absolute left-6 -translate-x-1/2 h-12 w-12 rounded-full bg-card border-4 border-background flex items-center justify-center">
                {getEventIcon(event.type)}
              </div>

              <div className="ml-12 space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{event.timestamp}</Badge>
                  <Badge variant={event.type === "milestone" ? "default" : "secondary"}>
                    {event.type.replace("-", " ")}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{event.title}</h3>
                  {event.metadata?.prNumber && <Badge variant="outline">{event.metadata.prNumber}</Badge>}
                  {event.metadata?.version && <Badge variant="outline">v{event.metadata.version}</Badge>}
                </div>

                <p className="text-sm text-muted">{event.description}</p>

                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={event.user.avatar || "/placeholder.svg"} alt={event.user.name} />
                    <AvatarFallback>{event.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">@{event.user.username}</span>

                  {event.metadata?.branch && (
                    <div className="flex items-center gap-1 text-sm text-muted">
                      <span>on</span>
                      <Badge variant="outline" className="text-xs">
                        {event.metadata.branch}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

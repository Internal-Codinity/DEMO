import Link from "next/link"
import { Home, Rocket, Kanban, Video, Zap, Lightbulb, Users, Flame, MessageSquare, Code } from "lucide-react"
import { cn } from "@/lib/utils"

type SidebarProps = {
  className?: string
}

export default function Sidebar({ className }: SidebarProps) {
  return (
    <aside className={cn("w-64 shrink-0", className)}>
      <nav className="space-y-6">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted">DISCOVER</h4>
          <div className="space-y-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            <Link
              href="/projects"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Rocket className="h-5 w-5" />
              <span>Projects</span>
            </Link>
            <Link
              href="/roadmaps"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Kanban className="h-5 w-5" />
              <span>Roadmaps</span>
            </Link>
            <Link
              href="/live"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Video className="h-5 w-5" />
              <span>Live Sessions</span>
            </Link>
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted">ENGAGE</h4>
          <div className="space-y-1">
            <Link
              href="/ideas"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Lightbulb className="h-5 w-5" />
              <span>Ideas</span>
            </Link>
            <Link
              href="/sessions"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Code className="h-5 w-5" />
              <span>Code Reviews</span>
            </Link>
            <Link
              href="/challenges"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Flame className="h-5 w-5" />
              <span>Challenges</span>
            </Link>
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted">MY SPACE</h4>
          <div className="space-y-1">
            <Link
              href="/profile"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Users className="h-5 w-5" />
              <span>My Profile</span>
            </Link>
            <Link
              href="/logs"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <MessageSquare className="h-5 w-5" />
              <span>My Logs</span>
            </Link>
            <Link
              href="/streaks"
              className="flex items-center gap-3 px-3 py-2 text-muted hover:text-foreground rounded-md"
            >
              <Zap className="h-5 w-5" />
              <span>My Streaks</span>
            </Link>
          </div>
        </div>
      </nav>
    </aside>
  )
}

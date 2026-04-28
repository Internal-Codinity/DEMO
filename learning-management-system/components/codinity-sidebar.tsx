"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  Calendar,
  FileText,
  LayoutDashboard,
  ListChecks,
  PenTool,
  Settings,
  Briefcase,
  Target,
  Clock,
  Bookmark,
  GitBranch,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const sidebarItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Learning Roadmap",
    href: "/roadmap",
    icon: GitBranch,
  },
  {
    name: "Courses & Modules",
    href: "/courses",
    icon: BookOpen,
  },
  {
    name: "Timetable",
    href: "/timetable",
    icon: Calendar,
  },
  {
    name: "Notes",
    href: "/notes",
    icon: PenTool,
  },
  {
    name: "Quizzes",
    href: "/quizzes",
    icon: ListChecks,
  },
  {
    name: "Articles",
    href: "/articles",
    icon: FileText,
  },
]

const connectedItems = [
  {
    name: "Linked Projects",
    href: "/projects",
    icon: Briefcase,
    count: 3,
  },
  {
    name: "Active Habits",
    href: "/habits",
    icon: Target,
    count: 5,
  },
  {
    name: "Time Blocks",
    href: "/timeblocks",
    icon: Clock,
    count: 2,
  },
  {
    name: "Saved Resources",
    href: "/resources",
    icon: Bookmark,
    count: 12,
  },
]

export function CodinitySidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden md:flex flex-col w-64 border-r bg-background">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-bold">Learning Hub</span>
          </div>
          <Badge variant="outline">250 XP</Badge>
        </div>
        <div className="mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Level 3</span>
            <span>750 / 1000 XP</span>
          </div>
          <Progress value={75} className="h-2" />
        </div>
      </div>

      <div className="flex flex-col gap-1 p-2 flex-1 overflow-auto">
        <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">LEARNING</div>
        {sidebarItems.map((item) => (
          <Button
            key={item.href}
            variant={pathname.startsWith(item.href) ? "secondary" : "ghost"}
            className={cn("justify-start", pathname.startsWith(item.href) && "font-medium")}
            asChild
          >
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.name}
            </Link>
          </Button>
        ))}

        <div className="px-2 py-1.5 mt-4 text-xs font-semibold text-muted-foreground">CONNECTED UNITS</div>
        {connectedItems.map((item) => (
          <Button key={item.href} variant="ghost" className="justify-start" asChild>
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              <span className="flex-1">{item.name}</span>
              {item.count && (
                <Badge variant="secondary" className="ml-auto">
                  {item.count}
                </Badge>
              )}
            </Link>
          </Button>
        ))}
      </div>

      <div className="p-4 border-t">
        <Button variant="outline" className="w-full justify-start" asChild>
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Link>
        </Button>
      </div>
    </div>
  )
}

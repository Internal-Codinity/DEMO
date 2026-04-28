"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Calendar, FileText, Home, LayoutDashboard, ListChecks, PenTool, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const sidebarItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Courses",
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden md:flex flex-col w-64 border-r bg-background">
      <div className="p-4 border-b">
        <Link href="/" className="flex items-center gap-2">
          <Home className="h-6 w-6" />
          <span className="font-bold text-xl">LMS Core</span>
        </Link>
      </div>
      <div className="flex flex-col gap-1 p-2 flex-1">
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

"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  Home,
  Code2,
  User,
  Briefcase,
  Terminal,
  Map,
  Users,
  ShoppingBag,
  GraduationCap,
  Hammer,
  Settings,
} from "lucide-react"

interface SidebarItem {
  name: string
  href: string
  icon: React.ElementType
}

const sidebarItems: SidebarItem[] = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Bits", href: "/bits", icon: Code2 },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "DevCode", href: "/devcode", icon: Terminal },
  { name: "Roadmap", href: "/roadmap", icon: Map },
  { name: "Community", href: "/community", icon: Users },
  { name: "Marketplace", href: "/marketplace", icon: ShoppingBag },
  { name: "Learn", href: "/learn", icon: GraduationCap },
  { name: "Build", href: "/build", icon: Hammer },
  { name: "Settings", href: "/settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [autoCloseTimer, setAutoCloseTimer] = useState<NodeJS.Timeout | null>(null)

  // Reset auto-close timer
  const resetAutoCloseTimer = () => {
    if (autoCloseTimer) {
      clearTimeout(autoCloseTimer)
    }

    // Set new timer to auto-close sidebar after 3 seconds
    const timer = setTimeout(() => {
      setExpanded(false)
    }, 3000)

    setAutoCloseTimer(timer)
  }

  // Handle mouse enter/leave for hover functionality
  const handleMouseEnter = () => {
    setExpanded(true)
    if (autoCloseTimer) {
      clearTimeout(autoCloseTimer)
    }
  }

  const handleMouseLeave = () => {
    resetAutoCloseTimer()
  }

  // Set up auto-close timer on initial render
  useEffect(() => {
    // Clean up timer on unmount
    return () => {
      if (autoCloseTimer) {
        clearTimeout(autoCloseTimer)
      }
    }
  }, [])

  // Check if the current path is active
  const isActive = (href: string) => {
    if (href === "/home" && pathname === "/home") {
      return true
    }

    // For other routes, check if the pathname starts with the href
    // But make sure we're not matching partial paths (e.g. /profile shouldn't match /profile-settings)
    if (href !== "/home") {
      return pathname === href || pathname.startsWith(`${href}/`)
    }

    return false
  }

  return (
    <aside
      ref={sidebarRef}
      className={cn(
        "fixed top-0 left-0 z-40 h-full border-r bg-card transition-all duration-300 ease-in-out",
        expanded ? "w-64" : "w-[70px]",
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className={cn("flex h-16 items-center border-b px-4", expanded ? "justify-between" : "justify-center")}>
          {expanded ? (
            <Link href="/home" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">DevBits</span>
            </Link>
          ) : (
            <Link href="/home" className="flex items-center justify-center">
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Code2 className="h-5 w-5 text-white" />
              </div>
            </Link>
          )}
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-2">
            <TooltipProvider delayDuration={0}>
              {sidebarItems.map((item) => {
                const active = isActive(item.href)

                return (
                  <Tooltip key={item.name} delayDuration={expanded ? 999999 : 0}>
                    <TooltipTrigger asChild>
                      <Link href={item.href}>
                        <Button
                          variant={active ? "default" : "ghost"}
                          className={cn(
                            "w-full justify-start gap-3 mb-1",
                            active && "bg-primary text-primary-foreground",
                            !expanded && "justify-center px-2",
                          )}
                        >
                          <item.icon
                            className={cn("h-5 w-5", active ? "text-primary-foreground" : "text-muted-foreground")}
                          />
                          {expanded && <span>{item.name}</span>}
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    {!expanded && <TooltipContent side="right">{item.name}</TooltipContent>}
                  </Tooltip>
                )
              })}
            </TooltipProvider>
          </nav>
        </ScrollArea>

        {/* User stats section (not clickable) */}
        <div className="border-t p-4">
          {expanded ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Daily Progress</span>
                <span className="text-xs font-medium">70%</span>
              </div>
              <Progress value={70} className="h-2" />

              <div className="flex justify-between text-xs text-muted-foreground mt-4">
                <div className="text-center">
                  <div className="font-medium text-foreground">42</div>
                  <div>Bits</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">7</div>
                  <div>Streak</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">156</div>
                  <div>Followers</div>
                </div>
              </div>
            </div>
          ) : (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex justify-center">
                    <Progress value={70} className="h-2 w-10" />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right">70% Daily Progress</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
    </aside>
  )
}

"use client"

import {
  Bell,
  Play,
  Rocket,
  UserPlus,
  Command,
  ChevronRight,
  PanelRight,
  PanelRightClose,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface TopBarProps {
  activeServer: string | null
  activeView: "dashboard" | "server" | "project" | "collaboration"
  showRightPanel: boolean
  setShowRightPanel: (show: boolean) => void
  setShowCommandPalette: (show: boolean) => void
}

// Sample server data
const serverData = {
  personal: { name: "Personal" },
  "team-alpha": { name: "Team Alpha" },
  "project-x": { name: "Project X" },
  "dev-ops": { name: "DevOps" },
  frontend: { name: "Frontend" },
}

export function TopBar({
  activeServer,
  activeView,
  showRightPanel,
  setShowRightPanel,
  setShowCommandPalette,
}: TopBarProps) {
  const getTitle = () => {
    if (activeServer) {
      return serverData[activeServer as keyof typeof serverData]?.name || "Server"
    }

    switch (activeView) {
      case "dashboard":
        return "Dashboard"
      case "server":
        return "Servers"
      case "project":
        return "Projects"
      case "collaboration":
        return "Collaboration"
      default:
        return "DevOS"
    }
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
      <div className="flex items-center">
        <h1 className="text-lg font-bold">{getTitle()}</h1>

        {activeServer && (
          <div className="ml-4 flex items-center text-sm text-muted-foreground">
            <span>Home</span>
            <ChevronRight className="mx-1 h-3 w-3" />
            <span>Servers</span>
            <ChevronRight className="mx-1 h-3 w-3" />
            <span className="font-medium text-foreground">
              {serverData[activeServer as keyof typeof serverData]?.name}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {(activeView === "server" || activeView === "project") && (
          <>
            <Button size="sm" variant="outline" className="gap-1">
              <Play className="h-4 w-4" />
              <span>Run</span>
            </Button>

            <Button size="sm" variant="outline" className="gap-1">
              <Rocket className="h-4 w-4" />
              <span>Deploy</span>
            </Button>

            <Button size="sm" variant="outline" className="gap-1">
              <UserPlus className="h-4 w-4" />
              <span>Invite</span>
            </Button>
          </>
        )}

        <Button size="sm" variant="outline" className="gap-1" onClick={() => setShowCommandPalette(true)}>
          <Command className="h-4 w-4" />
          <span>Command</span>
          <Badge variant="outline" className="ml-1 px-1 text-xs">
            ⌘K
          </Badge>
        </Button>

        <Button size="sm" variant="ghost" className="gap-1" onClick={() => setShowRightPanel(!showRightPanel)}>
          {showRightPanel ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="ghost" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>New comment on API Service</DropdownMenuItem>
            <DropdownMenuItem>Team Alpha server restarted</DropdownMenuItem>
            <DropdownMenuItem>Deployment completed</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="ghost">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Help & Documentation</DropdownMenuItem>
            <DropdownMenuItem>Keyboard Shortcuts</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Avatar className="h-8 w-8">
          <AvatarImage src="/placeholder.svg?height=32&width=32" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

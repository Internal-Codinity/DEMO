"use client"

import { useState } from "react"
import { Plus, Search, Settings, Code, Users, MessageSquare, Layers, Home } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarTrigger } from "@/components/ui/sidebar"

interface PlatformSidebarProps {
  activeServer: string | null
  setActiveServer: (serverId: string | null) => void
}

// Sample server data
const servers = [
  { id: "personal", name: "Personal", icon: "P", color: "bg-blue-500" },
  { id: "team-alpha", name: "Team Alpha", icon: "A", color: "bg-purple-500" },
  { id: "project-x", name: "Project X", icon: "X", color: "bg-green-500" },
  { id: "dev-ops", name: "DevOps", icon: "D", color: "bg-orange-500" },
  { id: "frontend", name: "Frontend", icon: "F", color: "bg-pink-500" },
]

export function PlatformSidebar({ activeServer, setActiveServer }: PlatformSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredServers = servers.filter((server) => server.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <TooltipProvider>
      <Sidebar>
        <SidebarHeader className="flex flex-col gap-4 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="h-6 w-6" />
              <h1 className="text-xl font-bold">DevCollab</h1>
            </div>
            <SidebarTrigger />
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <div className="mb-2 px-2">
            <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => setActiveServer(null)}>
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Button>
          </div>

          <div className="mb-4 space-y-1">
            <div className="flex items-center justify-between px-2 py-1.5">
              <h2 className="text-xs font-semibold text-muted-foreground">SERVERS</h2>
              <Button variant="ghost" size="icon" className="h-5 w-5">
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>

            <div className="space-y-1">
              {filteredServers.map((server) => (
                <Tooltip key={server.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn("w-full justify-start gap-2", activeServer === server.id && "bg-accent")}
                      onClick={() => setActiveServer(server.id)}
                    >
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className={server.color}>{server.icon}</AvatarFallback>
                      </Avatar>
                      <span className="truncate">{server.name}</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">{server.name}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <div className="space-y-1 px-2">
            <h2 className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">NAVIGATION</h2>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Layers className="h-4 w-4" />
              <span>Projects</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>Messages</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Users className="h-4 w-4" />
              <span>Teams</span>
            </Button>
          </div>
        </SidebarContent>

        <SidebarFooter className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">John Doe</span>
                <span className="text-xs text-muted-foreground">@johndoe</span>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  )
}

"use client"

import { useState } from "react"
import {
  Home,
  Search,
  Code,
  Server,
  Users,
  Compass,
  Package,
  Plus,
  Settings,
  LogOut,
  Zap,
  GitBranch,
  Folder,
  Terminal,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TooltipProvider } from "@/components/ui/tooltip"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface LeftSidebarProps {
  activeServer: string | null
  setActiveServer: (serverId: string | null) => void
  activeView: "dashboard" | "server" | "project" | "collaboration"
  setActiveView: (view: "dashboard" | "server" | "project" | "collaboration") => void
}

// Sample server data
const servers = [
  { id: "personal", name: "Personal", icon: "P", color: "bg-violet-500" },
  { id: "team-alpha", name: "Team Alpha", icon: "A", color: "bg-blue-500" },
  { id: "project-x", name: "Project X", icon: "X", color: "bg-emerald-500" },
  { id: "dev-ops", name: "DevOps", icon: "D", color: "bg-amber-500" },
  { id: "frontend", name: "Frontend", icon: "F", color: "bg-pink-500" },
]

// Sample projects data
const projects = [
  { id: "api-service", name: "API Service", icon: <Server className="h-4 w-4" />, type: "backend" },
  { id: "dashboard-ui", name: "Dashboard UI", icon: <Code className="h-4 w-4" />, type: "frontend" },
  { id: "auth-service", name: "Auth Service", icon: <Zap className="h-4 w-4" />, type: "backend" },
  { id: "mobile-app", name: "Mobile App", icon: <Folder className="h-4 w-4" />, type: "mobile" },
]

export function LeftSidebar({ activeServer, setActiveServer, activeView, setActiveView }: LeftSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredServers = servers.filter((server) => server.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const filteredProjects = projects.filter((project) => project.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <TooltipProvider>
      <Sidebar className="border-r border-border bg-sidebar">
        <SidebarHeader className="flex flex-col gap-4 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
                <Code className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">DevOS</h1>
            </div>
            <SidebarTrigger />
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search..."
              className="pl-8 bg-secondary border-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeView === "dashboard"}
                  tooltip="Home"
                  onClick={() => {
                    setActiveView("dashboard")
                    setActiveServer(null)
                  }}
                >
                  <Home className="h-5 w-5" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeView === "server"}
                  tooltip="Servers"
                  onClick={() => setActiveView("server")}
                >
                  <Server className="h-5 w-5" />
                  <span>Servers</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeView === "project"}
                  tooltip="Projects"
                  onClick={() => setActiveView("project")}
                >
                  <Folder className="h-5 w-5" />
                  <span>Projects</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeView === "collaboration"}
                  tooltip="Collaboration"
                  onClick={() => setActiveView("collaboration")}
                >
                  <Users className="h-5 w-5" />
                  <span>Collaboration</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Explore">
                  <Compass className="h-5 w-5" />
                  <span>Explore</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Extensions">
                  <Package className="h-5 w-5" />
                  <span>Extensions</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center justify-between">
              <span>SERVERS</span>
              <Button variant="ghost" size="icon" className="h-5 w-5">
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredServers.map((server) => (
                  <SidebarMenuItem key={server.id}>
                    <SidebarMenuButton
                      isActive={activeServer === server.id}
                      tooltip={server.name}
                      onClick={() => {
                        setActiveServer(server.id)
                        setActiveView("server")
                      }}
                    >
                      <Avatar className="h-5 w-5 mr-2">
                        <AvatarFallback className={server.color}>{server.icon}</AvatarFallback>
                      </Avatar>
                      <span className="truncate">{server.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center justify-between">
              <span>PROJECTS</span>
              <Button variant="ghost" size="icon" className="h-5 w-5">
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredProjects.map((project) => (
                  <SidebarMenuItem key={project.id}>
                    <SidebarMenuButton
                      tooltip={project.name}
                      onClick={() => {
                        setActiveView("project")
                      }}
                    >
                      {project.icon}
                      <span className="truncate">{project.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="p-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">John Doe</span>
                  <span className="text-xs text-muted-foreground">@johndoe</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <GitBranch className="mr-2 h-4 w-4" />
                <span>My Repositories</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Terminal className="mr-2 h-4 w-4" />
                <span>Command History</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  )
}

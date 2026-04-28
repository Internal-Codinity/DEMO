"use client"

import { useState, useEffect } from "react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import {
  Home,
  Server,
  Folder,
  Users,
  Play,
  Rocket,
  Terminal,
  GitBranch,
  Settings,
  PanelRight,
  PanelBottom,
  Plus,
  Search,
} from "lucide-react"

interface CommandPaletteProps {
  onClose: () => void
  onSelectServer: (serverId: string | null) => void
  onSelectView: (view: "dashboard" | "server" | "project" | "collaboration") => void
  onToggleBottomDock: () => void
  onToggleRightPanel: () => void
}

export function CommandPalette({
  onClose,
  onSelectServer,
  onSelectView,
  onToggleBottomDock,
  onToggleRightPanel,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(true)

  // Sample servers data
  const servers = [
    { id: "personal", name: "Personal" },
    { id: "team-alpha", name: "Team Alpha" },
    { id: "project-x", name: "Project X" },
    { id: "dev-ops", name: "DevOps" },
    { id: "frontend", name: "Frontend" },
  ]

  // Sample projects data
  const projects = [
    { id: "api-service", name: "API Service" },
    { id: "dashboard-ui", name: "Dashboard UI" },
    { id: "auth-service", name: "Auth Service" },
    { id: "mobile-app", name: "Mobile App" },
  ]

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Handle close animation
  useEffect(() => {
    if (!open) {
      const timeout = setTimeout(() => {
        onClose()
      }, 200)

      return () => clearTimeout(timeout)
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity ${
        open ? "opacity-100" : "opacity-0"
      }`}
      onClick={() => setOpen(false)}
    >
      <div
        className="fixed left-1/2 top-1/3 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="border border-border shadow-md">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup heading="Navigation">
              <CommandItem
                onSelect={() => {
                  onSelectView("dashboard")
                  setOpen(false)
                }}
              >
                <Home className="mr-2 h-4 w-4" />
                <span>Go to Dashboard</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  onSelectView("server")
                  setOpen(false)
                }}
              >
                <Server className="mr-2 h-4 w-4" />
                <span>Go to Servers</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  onSelectView("project")
                  setOpen(false)
                }}
              >
                <Folder className="mr-2 h-4 w-4" />
                <span>Go to Projects</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  onSelectView("collaboration")
                  setOpen(false)
                }}
              >
                <Users className="mr-2 h-4 w-4" />
                <span>Go to Collaboration</span>
              </CommandItem>
            </CommandGroup>

            <CommandGroup heading="Servers">
              {servers.map((server) => (
                <CommandItem
                  key={server.id}
                  onSelect={() => {
                    onSelectServer(server.id)
                    onSelectView("server")
                    setOpen(false)
                  }}
                >
                  <Server className="mr-2 h-4 w-4" />
                  <span>{server.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="Projects">
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  onSelect={() => {
                    onSelectView("project")
                    setOpen(false)
                  }}
                >
                  <Folder className="mr-2 h-4 w-4" />
                  <span>{project.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="Actions">
              <CommandItem
                onSelect={() => {
                  onToggleBottomDock()
                  setOpen(false)
                }}
              >
                <PanelBottom className="mr-2 h-4 w-4" />
                <span>Toggle Terminal</span>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  onToggleRightPanel()
                  setOpen(false)
                }}
              >
                <PanelRight className="mr-2 h-4 w-4" />
                <span>Toggle Right Panel</span>
              </CommandItem>
              <CommandItem>
                <Play className="mr-2 h-4 w-4" />
                <span>Run Server</span>
              </CommandItem>
              <CommandItem>
                <Rocket className="mr-2 h-4 w-4" />
                <span>Deploy Project</span>
              </CommandItem>
              <CommandItem>
                <GitBranch className="mr-2 h-4 w-4" />
                <span>Create Branch</span>
              </CommandItem>
              <CommandItem>
                <Terminal className="mr-2 h-4 w-4" />
                <span>Open Terminal</span>
              </CommandItem>
              <CommandItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Open Settings</span>
              </CommandItem>
              <CommandItem>
                <Plus className="mr-2 h-4 w-4" />
                <span>Create New Project</span>
              </CommandItem>
              <CommandItem>
                <Search className="mr-2 h-4 w-4" />
                <span>Search in Files</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Home,
  Code2,
  User,
  Settings,
  Moon,
  Sun,
  Monitor,
  Plus,
  MessageSquare,
  Bell,
  Briefcase,
  Palette,
  Zap,
  Database,
} from "lucide-react"
import { useTheme } from "next-themes"
import { showNotification } from "@/lib/utils/notifications"

interface Command {
  id: string
  title: string
  description?: string
  icon: React.ElementType
  action: () => void
  keywords: string[]
  category: string
  shortcut?: string
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const router = useRouter()
  const { setTheme } = useTheme()

  const commands: Command[] = [
    // Navigation
    {
      id: "nav-home",
      title: "Go to Home",
      description: "Navigate to the home page",
      icon: Home,
      action: () => router.push("/home"),
      keywords: ["home", "dashboard", "main"],
      category: "Navigation",
      shortcut: "⌘H",
    },
    {
      id: "nav-bits",
      title: "Go to Bits",
      description: "View your code bits",
      icon: Code2,
      action: () => router.push("/bits"),
      keywords: ["bits", "code", "snippets"],
      category: "Navigation",
      shortcut: "⌘B",
    },
    {
      id: "nav-profile",
      title: "Go to Profile",
      description: "View your profile",
      icon: User,
      action: () => router.push("/profile"),
      keywords: ["profile", "user", "account"],
      category: "Navigation",
      shortcut: "⌘P",
    },
    {
      id: "nav-portfolio",
      title: "Go to Portfolio",
      description: "View your portfolio",
      icon: Briefcase,
      action: () => router.push("/portfolio"),
      keywords: ["portfolio", "projects", "work"],
      category: "Navigation",
    },
    {
      id: "nav-settings",
      title: "Go to Settings",
      description: "Open settings",
      icon: Settings,
      action: () => router.push("/settings"),
      keywords: ["settings", "preferences", "config"],
      category: "Navigation",
      shortcut: "⌘,",
    },

    // Actions
    {
      id: "action-create-bit",
      title: "Create New Bit",
      description: "Create a new code bit",
      icon: Plus,
      action: () => {
        setOpen(false)
        showNotification({
          title: "Create Bit",
          description: "Opening create bit dialog...",
          type: "info",
        })
      },
      keywords: ["create", "new", "bit", "post", "add"],
      category: "Actions",
      shortcut: "⌘N",
    },
    {
      id: "action-search",
      title: "Search",
      description: "Search across DevBits",
      icon: Search,
      action: () => {
        setOpen(false)
        showNotification({
          title: "Search",
          description: "Opening search...",
          type: "info",
        })
      },
      keywords: ["search", "find", "look"],
      category: "Actions",
      shortcut: "⌘F",
    },

    // Theme
    {
      id: "theme-light",
      title: "Light Theme",
      description: "Switch to light mode",
      icon: Sun,
      action: () => {
        setTheme("light")
        showNotification({
          title: "Theme Changed",
          description: "Switched to light mode",
          type: "success",
        })
      },
      keywords: ["light", "theme", "bright"],
      category: "Theme",
    },
    {
      id: "theme-dark",
      title: "Dark Theme",
      description: "Switch to dark mode",
      icon: Moon,
      action: () => {
        setTheme("dark")
        showNotification({
          title: "Theme Changed",
          description: "Switched to dark mode",
          type: "success",
        })
      },
      keywords: ["dark", "theme", "night"],
      category: "Theme",
    },
    {
      id: "theme-system",
      title: "System Theme",
      description: "Use system theme",
      icon: Monitor,
      action: () => {
        setTheme("system")
        showNotification({
          title: "Theme Changed",
          description: "Using system theme",
          type: "success",
        })
      },
      keywords: ["system", "theme", "auto"],
      category: "Theme",
    },

    // Developer Tools
    {
      id: "dev-state-viewer",
      title: "State Viewer",
      description: "View application state",
      icon: Database,
      action: () => {
        setOpen(false)
        showNotification({
          title: "State Viewer",
          description: "Opening state viewer...",
          type: "info",
        })
      },
      keywords: ["state", "debug", "viewer", "data"],
      category: "Developer",
    },
    {
      id: "dev-component-showcase",
      title: "Component Showcase",
      description: "View component library",
      icon: Palette,
      action: () => router.push("/dev/components"),
      keywords: ["components", "showcase", "library", "storybook"],
      category: "Developer",
    },
    {
      id: "dev-feature-flags",
      title: "Feature Flags",
      description: "Toggle feature flags",
      icon: Zap,
      action: () => {
        setOpen(false)
        showNotification({
          title: "Feature Flags",
          description: "Opening feature flags...",
          type: "info",
        })
      },
      keywords: ["feature", "flags", "toggle", "experimental"],
      category: "Developer",
    },

    // Quick Actions
    {
      id: "quick-notifications",
      title: "View Notifications",
      description: "Open notifications panel",
      icon: Bell,
      action: () => {
        setOpen(false)
        showNotification({
          title: "Notifications",
          description: "Opening notifications...",
          type: "info",
        })
      },
      keywords: ["notifications", "alerts", "messages"],
      category: "Quick Actions",
    },
    {
      id: "quick-messages",
      title: "View Messages",
      description: "Open messages panel",
      icon: MessageSquare,
      action: () => {
        setOpen(false)
        showNotification({
          title: "Messages",
          description: "Opening messages...",
          type: "info",
        })
      },
      keywords: ["messages", "chat", "dm"],
      category: "Quick Actions",
    },
  ]

  const filteredCommands = commands.filter((command) => {
    if (!search) return true
    const searchLower = search.toLowerCase()
    return (
      command.title.toLowerCase().includes(searchLower) ||
      command.description?.toLowerCase().includes(searchLower) ||
      command.keywords.some((keyword) => keyword.toLowerCase().includes(searchLower))
    )
  })

  const groupedCommands = filteredCommands.reduce(
    (acc, command) => {
      if (!acc[command.category]) {
        acc[command.category] = []
      }
      acc[command.category].push(command)
      return acc
    },
    {} as Record<string, Command[]>,
  )

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (open) return // Don't handle shortcuts when command palette is open

      const isCmd = e.metaKey || e.ctrlKey

      if (isCmd) {
        switch (e.key) {
          case "h":
            e.preventDefault()
            router.push("/home")
            break
          case "b":
            e.preventDefault()
            router.push("/bits")
            break
          case "p":
            e.preventDefault()
            router.push("/profile")
            break
          case ",":
            e.preventDefault()
            router.push("/settings")
            break
          case "n":
            e.preventDefault()
            showNotification({
              title: "Create Bit",
              description: "Opening create bit dialog...",
              type: "info",
            })
            break
          case "f":
            e.preventDefault()
            showNotification({
              title: "Search",
              description: "Opening search...",
              type: "info",
            })
            break
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, router])

  const runCommand = useCallback((command: Command) => {
    setOpen(false)
    command.action()
  }, [])

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." value={search} onValueChange={setSearch} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {Object.entries(groupedCommands).map(([category, commands], index) => (
            <div key={category}>
              {index > 0 && <CommandSeparator />}
              <CommandGroup heading={category}>
                {commands.map((command) => (
                  <CommandItem
                    key={command.id}
                    value={command.title}
                    onSelect={() => runCommand(command)}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <command.icon className="h-4 w-4" />
                      <div>
                        <div className="font-medium">{command.title}</div>
                        {command.description && (
                          <div className="text-xs text-muted-foreground">{command.description}</div>
                        )}
                      </div>
                    </div>
                    {command.shortcut && (
                      <Badge variant="secondary" className="text-xs">
                        {command.shortcut}
                      </Badge>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </div>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}

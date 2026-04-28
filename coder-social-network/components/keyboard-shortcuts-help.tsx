"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Keyboard, Search, Command, Zap, Navigation, Edit, Settings } from "lucide-react"

interface Shortcut {
  id: string
  keys: string[]
  description: string
  category: "navigation" | "editing" | "general" | "developer" | "accessibility"
  action: string
  context?: string
}

const shortcuts: Shortcut[] = [
  // Navigation
  {
    id: "cmd-k",
    keys: ["⌘", "K"],
    description: "Open command palette",
    category: "navigation",
    action: "Open quick search and commands",
  },
  {
    id: "cmd-slash",
    keys: ["⌘", "/"],
    description: "Show keyboard shortcuts",
    category: "navigation",
    action: "Display this help dialog",
  },
  {
    id: "g-h",
    keys: ["G", "H"],
    description: "Go to home",
    category: "navigation",
    action: "Navigate to home page",
  },
  {
    id: "g-p",
    keys: ["G", "P"],
    description: "Go to profile",
    category: "navigation",
    action: "Navigate to your profile",
  },
  {
    id: "g-e",
    keys: ["G", "E"],
    description: "Go to explore",
    category: "navigation",
    action: "Navigate to explore page",
  },
  {
    id: "g-s",
    keys: ["G", "S"],
    description: "Go to settings",
    category: "navigation",
    action: "Navigate to settings",
  },

  // Editing
  {
    id: "cmd-enter",
    keys: ["⌘", "Enter"],
    description: "Submit form/post",
    category: "editing",
    action: "Submit the current form or create post",
  },
  {
    id: "cmd-s",
    keys: ["⌘", "S"],
    description: "Save draft",
    category: "editing",
    action: "Save current work as draft",
  },
  {
    id: "escape",
    keys: ["Esc"],
    description: "Cancel/close",
    category: "editing",
    action: "Cancel current action or close modal",
  },
  {
    id: "cmd-z",
    keys: ["⌘", "Z"],
    description: "Undo",
    category: "editing",
    action: "Undo last action",
  },
  {
    id: "cmd-shift-z",
    keys: ["⌘", "⇧", "Z"],
    description: "Redo",
    category: "editing",
    action: "Redo last undone action",
  },

  // General
  {
    id: "cmd-d",
    keys: ["⌘", "D"],
    description: "Toggle dark mode",
    category: "general",
    action: "Switch between light and dark themes",
  },
  {
    id: "cmd-comma",
    keys: ["⌘", ","],
    description: "Open preferences",
    category: "general",
    action: "Open user preferences",
  },
  {
    id: "cmd-shift-p",
    keys: ["⌘", "⇧", "P"],
    description: "Command palette",
    category: "general",
    action: "Open advanced command palette",
  },
  {
    id: "question",
    keys: ["?"],
    description: "Show help",
    category: "general",
    action: "Display contextual help",
  },

  // Developer
  {
    id: "cmd-shift-i",
    keys: ["⌘", "⇧", "I"],
    description: "Toggle dev tools",
    category: "developer",
    action: "Open browser developer tools",
  },
  {
    id: "cmd-shift-c",
    keys: ["⌘", "⇧", "C"],
    description: "Inspect element",
    category: "developer",
    action: "Inspect element under cursor",
  },
  {
    id: "cmd-r",
    keys: ["⌘", "R"],
    description: "Refresh page",
    category: "developer",
    action: "Reload current page",
  },
  {
    id: "cmd-shift-r",
    keys: ["⌘", "⇧", "R"],
    description: "Hard refresh",
    category: "developer",
    action: "Hard reload page (clear cache)",
  },

  // Accessibility
  {
    id: "tab",
    keys: ["Tab"],
    description: "Next element",
    category: "accessibility",
    action: "Move focus to next interactive element",
  },
  {
    id: "shift-tab",
    keys: ["⇧", "Tab"],
    description: "Previous element",
    category: "accessibility",
    action: "Move focus to previous interactive element",
  },
  {
    id: "enter",
    keys: ["Enter"],
    description: "Activate element",
    category: "accessibility",
    action: "Activate focused element",
  },
  {
    id: "space",
    keys: ["Space"],
    description: "Toggle/select",
    category: "accessibility",
    action: "Toggle checkbox or select option",
  },
]

const categoryIcons = {
  navigation: Navigation,
  editing: Edit,
  general: Settings,
  developer: Command,
  accessibility: Zap,
}

const categoryColors = {
  navigation: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  editing: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  general: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  developer: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  accessibility: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
}

export function KeyboardShortcutsHelp() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const filteredShortcuts = shortcuts.filter((shortcut) => {
    const matchesSearch =
      shortcut.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shortcut.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shortcut.keys.some((key) => key.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || shortcut.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(shortcuts.map((s) => s.category)))]

  // Global keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + / to show shortcuts
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault()
        // This would trigger the dialog to open
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const renderKeys = (keys: string[]) => {
    return (
      <div className="flex items-center gap-1">
        {keys.map((key, index) => (
          <div key={index} className="flex items-center gap-1">
            <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500">
              {key}
            </kbd>
            {index < keys.length - 1 && <span className="text-muted-foreground">+</span>}
          </div>
        ))}
      </div>
    )
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Keyboard className="h-4 w-4" />
          <span className="sr-only">Keyboard shortcuts</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5" />
            Keyboard Shortcuts
          </DialogTitle>
          <DialogDescription>
            Learn keyboard shortcuts to navigate and use the application more efficiently
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 flex-1">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search shortcuts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category === "all" ? "All" : category}
                </Button>
              ))}
            </div>
          </div>

          <Tabs defaultValue="list" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="categories">By Category</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto space-y-2">
                {filteredShortcuts.map((shortcut) => (
                  <Card key={shortcut.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium">{shortcut.description}</h3>
                          <Badge className={categoryColors[shortcut.category]} variant="secondary">
                            {shortcut.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{shortcut.action}</p>
                        {shortcut.context && (
                          <p className="text-xs text-muted-foreground mt-1">Context: {shortcut.context}</p>
                        )}
                      </div>
                      <div className="ml-4">{renderKeys(shortcut.keys)}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto space-y-6">
                {categories
                  .filter((cat) => cat !== "all")
                  .map((category) => {
                    const categoryShortcuts = filteredShortcuts.filter((s) => s.category === category)
                    if (categoryShortcuts.length === 0) return null

                    const CategoryIcon = categoryIcons[category as keyof typeof categoryIcons]

                    return (
                      <div key={category}>
                        <div className="flex items-center gap-2 mb-3">
                          <CategoryIcon className="h-5 w-5" />
                          <h2 className="text-lg font-semibold capitalize">{category}</h2>
                          <Badge variant="outline">{categoryShortcuts.length}</Badge>
                        </div>
                        <div className="grid gap-2">
                          {categoryShortcuts.map((shortcut) => (
                            <div key={shortcut.id} className="flex items-center justify-between p-3 rounded-lg border">
                              <div>
                                <div className="font-medium">{shortcut.description}</div>
                                <div className="text-sm text-muted-foreground">{shortcut.action}</div>
                              </div>
                              {renderKeys(shortcut.keys)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
              </div>
            </TabsContent>
          </Tabs>

          {filteredShortcuts.length === 0 && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Keyboard className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No shortcuts found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Search,
  Code,
  Palette,
  Layout,
  Zap,
  Database,
  Globe,
  Smartphone,
  Monitor,
  Copy,
  ExternalLink,
} from "lucide-react"

interface Component {
  id: string
  name: string
  description: string
  category: "ui" | "layout" | "data" | "interactive" | "form" | "navigation"
  tags: string[]
  complexity: "simple" | "medium" | "complex"
  responsive: boolean
  darkMode: boolean
  component: React.ComponentType
}

// Import all our components
import { DragDropCards } from "@/components/drag-drop-cards"
import { ResizablePanels } from "@/components/resizable-panels"
import { SplitView } from "@/components/split-view"
import { Charts } from "@/components/charts"
import { ContextMenu } from "@/components/context-menu"
import { InlineEdit } from "@/components/inline-edit"
import { FloatingPanels } from "@/components/floating-panels"
import { PresenceCursors } from "@/components/presence-cursors"
import { FeatureFlags } from "@/components/feature-flags"
import { CommandTerminal } from "@/components/command-terminal"
import { CalendarView } from "@/components/calendar-view"
import { KanbanBoard } from "@/components/kanban-board"

const components: Component[] = [
  {
    id: "drag-drop-cards",
    name: "Drag & Drop Cards",
    description: "Interactive cards with drag and drop functionality",
    category: "interactive",
    tags: ["drag", "drop", "cards", "sortable"],
    complexity: "medium",
    responsive: true,
    darkMode: true,
    component: DragDropCards,
  },
  {
    id: "resizable-panels",
    name: "Resizable Panels",
    description: "Panels that can be resized and collapsed",
    category: "layout",
    tags: ["resize", "panels", "layout", "responsive"],
    complexity: "complex",
    responsive: true,
    darkMode: true,
    component: ResizablePanels,
  },
  {
    id: "split-view",
    name: "Split View",
    description: "Editor and preview split view layout",
    category: "layout",
    tags: ["split", "editor", "preview", "layout"],
    complexity: "medium",
    responsive: true,
    darkMode: true,
    component: SplitView,
  },
  {
    id: "charts",
    name: "Charts & Graphs",
    description: "Various chart types with sample data",
    category: "data",
    tags: ["charts", "graphs", "data", "visualization"],
    complexity: "medium",
    responsive: true,
    darkMode: true,
    component: Charts,
  },
  {
    id: "context-menu",
    name: "Context Menu",
    description: "Right-click context menu with actions",
    category: "interactive",
    tags: ["context", "menu", "right-click", "actions"],
    complexity: "simple",
    responsive: true,
    darkMode: true,
    component: ContextMenu,
  },
  {
    id: "inline-edit",
    name: "Inline Edit",
    description: "Editable text fields with inline editing",
    category: "form",
    tags: ["edit", "inline", "text", "form"],
    complexity: "simple",
    responsive: true,
    darkMode: true,
    component: InlineEdit,
  },
  {
    id: "floating-panels",
    name: "Floating Panels",
    description: "Draggable floating panels like Figma tools",
    category: "interactive",
    tags: ["floating", "draggable", "panels", "tools"],
    complexity: "complex",
    responsive: false,
    darkMode: true,
    component: FloatingPanels,
  },
  {
    id: "presence-cursors",
    name: "Presence Cursors",
    description: "Live collaboration cursors simulation",
    category: "interactive",
    tags: ["presence", "cursors", "collaboration", "live"],
    complexity: "medium",
    responsive: true,
    darkMode: true,
    component: PresenceCursors,
  },
  {
    id: "feature-flags",
    name: "Feature Flags",
    description: "Frontend feature flag management system",
    category: "ui",
    tags: ["flags", "features", "toggle", "management"],
    complexity: "complex",
    responsive: true,
    darkMode: true,
    component: FeatureFlags,
  },
  {
    id: "command-terminal",
    name: "Command Terminal",
    description: "Interactive command line interface",
    category: "interactive",
    tags: ["terminal", "command", "cli", "interactive"],
    complexity: "complex",
    responsive: true,
    darkMode: true,
    component: CommandTerminal,
  },
  {
    id: "calendar-view",
    name: "Calendar View",
    description: "Calendar with events and scheduling",
    category: "ui",
    tags: ["calendar", "events", "schedule", "date"],
    complexity: "complex",
    responsive: true,
    darkMode: true,
    component: CalendarView,
  },
  {
    id: "kanban-board",
    name: "Kanban Board",
    description: "Project management kanban board",
    category: "ui",
    tags: ["kanban", "board", "project", "management"],
    complexity: "complex",
    responsive: true,
    darkMode: true,
    component: KanbanBoard,
  },
]

const categoryIcons = {
  ui: Palette,
  layout: Layout,
  data: Database,
  interactive: Zap,
  form: Code,
  navigation: Globe,
}

const complexityColors = {
  simple: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  complex: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export default function ComponentShowcase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedComponent, setSelectedComponent] = useState<Component | null>(null)

  const filteredComponents = components.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || component.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(components.map((c) => c.category)))]

  const copyComponentCode = (componentId: string) => {
    const code = `import { ${componentId
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")} } from "@/components/${componentId}"

export default function MyPage() {
  return (
    <div>
      <${componentId
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join("")} />
    </div>
  )
}`

    navigator.clipboard.writeText(code)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Component Showcase</h1>
          <p className="text-muted-foreground">Explore and test all available components in the design system</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{components.length} Components</Badge>
          <Button variant="outline" size="sm">
            <ExternalLink className="h-4 w-4 mr-2" />
            Documentation
          </Button>
        </div>
      </div>

      <Tabs value={selectedComponent ? "preview" : "gallery"} className="space-y-6">
        <TabsList>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="preview" disabled={!selectedComponent}>
            Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gallery" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search components..."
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

          {/* Component Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredComponents.map((component) => {
              const CategoryIcon = categoryIcons[component.category]

              return (
                <Card key={component.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <CategoryIcon className="h-5 w-5 text-muted-foreground" />
                        <CardTitle className="text-lg">{component.name}</CardTitle>
                      </div>
                      <Badge className={complexityColors[component.complexity]} variant="secondary">
                        {component.complexity}
                      </Badge>
                    </div>
                    <CardDescription>{component.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {component.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {component.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{component.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Features */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Smartphone className="h-3 w-3" />
                        <span className={component.responsive ? "text-green-600" : "text-gray-400"}>Responsive</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Monitor className="h-3 w-3" />
                        <span className={component.darkMode ? "text-green-600" : "text-gray-400"}>Dark Mode</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => setSelectedComponent(component)} className="flex-1">
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => copyComponentCode(component.id)}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredComponents.length === 0 && (
            <div className="text-center py-12">
              <Code className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No components found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          {selectedComponent && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{selectedComponent.name}</h2>
                  <p className="text-muted-foreground">{selectedComponent.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => copyComponentCode(selectedComponent.id)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Code
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedComponent(null)}>
                    Back to Gallery
                  </Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <selectedComponent.component />
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState, useRef, useCallback } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Layout,
  Smartphone,
  Tablet,
  Monitor,
  Save,
  Download,
  Undo,
  Redo,
  Grid,
  Eye,
  Users,
  BookOpen,
  Calendar,
  BarChart3,
  MessageSquare,
  FileText,
  ImageIcon,
  Map,
  Trash2,
  Copy,
} from "lucide-react"

interface ComponentWidget {
  id: string
  type: string
  name: string
  icon: React.ReactNode
  description: string
  category: string
  defaultProps: Record<string, any>
}

interface DroppedComponent {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  props: Record<string, any>
  zIndex: number
}

interface CommunityTemplate {
  id: string
  name: string
  description: string
  components: DroppedComponent[]
  settings: {
    theme: string
    layout: string
    colors: {
      primary: string
      secondary: string
      accent: string
    }
  }
}

export default function CommunityBuilderPage() {
  const [activeTab, setActiveTab] = useState("design")
  const [selectedDevice, setSelectedDevice] = useState("desktop")
  const [selectedComponent, setSelectedComponent] = useState<DroppedComponent | null>(null)
  const [droppedComponents, setDroppedComponents] = useState<DroppedComponent[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [showGrid, setShowGrid] = useState(true)
  const [history, setHistory] = useState<DroppedComponent[][]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const canvasRef = useRef<HTMLDivElement>(null)

  const [template, setTemplate] = useState<CommunityTemplate>({
    id: "new-template",
    name: "My Community",
    description: "A custom community template",
    components: [],
    settings: {
      theme: "light",
      layout: "fluid",
      colors: {
        primary: "#3b82f6",
        secondary: "#64748b",
        accent: "#f59e0b",
      },
    },
  })

  const componentWidgets: ComponentWidget[] = [
    {
      id: "resource-library",
      type: "resource-library",
      name: "Resource Library",
      icon: <BookOpen className="h-4 w-4" />,
      description: "Curated collection of learning resources",
      category: "Content",
      defaultProps: {
        title: "Resource Library",
        showSearch: true,
        categories: ["Documentation", "Tutorials", "Tools"],
        layout: "grid",
      },
    },
    {
      id: "member-directory",
      type: "member-directory",
      name: "Member Directory",
      icon: <Users className="h-4 w-4" />,
      description: "Community member profiles and connections",
      category: "Social",
      defaultProps: {
        title: "Members",
        showOnlineStatus: true,
        showSkills: true,
        layout: "cards",
      },
    },
    {
      id: "event-calendar",
      type: "event-calendar",
      name: "Event Calendar",
      icon: <Calendar className="h-4 w-4" />,
      description: "Schedule and manage community events",
      category: "Events",
      defaultProps: {
        title: "Upcoming Events",
        view: "month",
        showFilters: true,
      },
    },
    {
      id: "analytics-dashboard",
      type: "analytics-dashboard",
      name: "Analytics Dashboard",
      icon: <BarChart3 className="h-4 w-4" />,
      description: "Community metrics and insights",
      category: "Analytics",
      defaultProps: {
        title: "Community Analytics",
        metrics: ["members", "posts", "engagement"],
        timeRange: "30d",
      },
    },
    {
      id: "chat-widget",
      type: "chat-widget",
      name: "Chat Widget",
      icon: <MessageSquare className="h-4 w-4" />,
      description: "Real-time community chat",
      category: "Communication",
      defaultProps: {
        title: "Community Chat",
        showOnlineUsers: true,
        allowFileUpload: true,
      },
    },
    {
      id: "announcement-board",
      type: "announcement-board",
      name: "Announcement Board",
      icon: <FileText className="h-4 w-4" />,
      description: "Important community announcements",
      category: "Content",
      defaultProps: {
        title: "Announcements",
        showPinned: true,
        allowComments: true,
      },
    },
    {
      id: "media-gallery",
      type: "media-gallery",
      name: "Media Gallery",
      icon: <ImageIcon className="h-4 w-4" />,
      description: "Shared images and media content",
      category: "Media",
      defaultProps: {
        title: "Gallery",
        layout: "masonry",
        allowUpload: true,
      },
    },
    {
      id: "learning-path",
      type: "learning-path",
      name: "Learning Path",
      icon: <Map className="h-4 w-4" />,
      description: "Structured learning progression",
      category: "Education",
      defaultProps: {
        title: "Learning Path",
        showProgress: true,
        allowBookmarks: true,
      },
    },
  ]

  const categories = [...new Set(componentWidgets.map((w) => w.category))]

  const getDeviceWidth = () => {
    switch (selectedDevice) {
      case "mobile":
        return 375
      case "tablet":
        return 768
      case "desktop":
        return 1200
      default:
        return 1200
    }
  }

  const handleDragStart = useCallback((e: React.DragEvent, widget: ComponentWidget) => {
    e.dataTransfer.setData("application/json", JSON.stringify(widget))
    setIsDragging(true)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const widgetData = e.dataTransfer.getData("application/json")
      if (!widgetData) return

      const widget: ComponentWidget = JSON.parse(widgetData)
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const newComponent: DroppedComponent = {
        id: `${widget.type}-${Date.now()}`,
        type: widget.type,
        x: Math.max(0, x - 100),
        y: Math.max(0, y - 50),
        width: 200,
        height: 150,
        props: { ...widget.defaultProps },
        zIndex: droppedComponents.length + 1,
      }

      const newComponents = [...droppedComponents, newComponent]
      setDroppedComponents(newComponents)

      // Add to history
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push(newComponents)
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    },
    [droppedComponents, history, historyIndex],
  )

  const handleComponentClick = useCallback((component: DroppedComponent) => {
    setSelectedComponent(component)
  }, [])

  const handleComponentMove = useCallback(
    (id: string, newX: number, newY: number) => {
      const newComponents = droppedComponents.map((comp) => (comp.id === id ? { ...comp, x: newX, y: newY } : comp))
      setDroppedComponents(newComponents)

      if (selectedComponent?.id === id) {
        setSelectedComponent({ ...selectedComponent, x: newX, y: newY })
      }
    },
    [droppedComponents, selectedComponent],
  )

  const handleComponentResize = useCallback(
    (id: string, newWidth: number, newHeight: number) => {
      const newComponents = droppedComponents.map((comp) =>
        comp.id === id ? { ...comp, width: newWidth, height: newHeight } : comp,
      )
      setDroppedComponents(newComponents)

      if (selectedComponent?.id === id) {
        setSelectedComponent({ ...selectedComponent, width: newWidth, height: newHeight })
      }
    },
    [droppedComponents, selectedComponent],
  )

  const handleComponentDelete = useCallback(
    (id: string) => {
      const newComponents = droppedComponents.filter((comp) => comp.id !== id)
      setDroppedComponents(newComponents)

      if (selectedComponent?.id === id) {
        setSelectedComponent(null)
      }

      // Add to history
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push(newComponents)
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    },
    [droppedComponents, selectedComponent, history, historyIndex],
  )

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1)
      setDroppedComponents(history[historyIndex - 1])
      setSelectedComponent(null)
    }
  }, [history, historyIndex])

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1)
      setDroppedComponents(history[historyIndex + 1])
      setSelectedComponent(null)
    }
  }, [history, historyIndex])

  const renderComponent = (component: DroppedComponent) => {
    const widget = componentWidgets.find((w) => w.type === component.type)
    if (!widget) return null

    const isSelected = selectedComponent?.id === component.id

    return (
      <div
        key={component.id}
        className={`absolute border-2 rounded-lg bg-white shadow-sm cursor-move transition-all ${
          isSelected ? "border-blue-500 shadow-lg" : "border-gray-200 hover:border-gray-300"
        }`}
        style={{
          left: component.x,
          top: component.y,
          width: component.width,
          height: component.height,
          zIndex: component.zIndex,
        }}
        onClick={() => handleComponentClick(component)}
        onMouseDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setDragOffset({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          })
        }}
      >
        <div className="p-3 h-full flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {widget.icon}
              <span className="text-sm font-medium">{component.props.title || widget.name}</span>
            </div>
            {isSelected && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    // Handle duplicate
                  }}
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleComponentDelete(component.id)
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
          <div className="flex-1 text-xs text-muted-foreground">{widget.description}</div>
        </div>

        {isSelected && (
          <>
            {/* Resize handles */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full cursor-se-resize" />
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full cursor-s-resize" />
            <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full cursor-e-resize" />
          </>
        )}
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-white px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Community Builder</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleUndo} disabled={historyIndex <= 0}>
                <Undo className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleRedo} disabled={historyIndex >= history.length - 1}>
                <Redo className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <Button variant="outline" size="sm" onClick={() => setShowGrid(!showGrid)}>
                <Grid className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 border rounded-lg p-1">
              <Button
                variant={selectedDevice === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedDevice("mobile")}
              >
                <Smartphone className="h-4 w-4" />
              </Button>
              <Button
                variant={selectedDevice === "tablet" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedDevice("tablet")}
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={selectedDevice === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedDevice("desktop")}
              >
                <Monitor className="h-4 w-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <div className="w-80 border-r bg-gray-50">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="components">Components</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="components" className="h-full p-4">
              <ScrollArea className="h-full">
                <div className="space-y-6">
                  {categories.map((category) => (
                    <div key={category}>
                      <h3 className="font-medium text-sm text-gray-700 mb-3">{category}</h3>
                      <div className="space-y-2">
                        {componentWidgets
                          .filter((widget) => widget.category === category)
                          .map((widget) => (
                            <div
                              key={widget.id}
                              className="p-3 border rounded-lg bg-white cursor-grab hover:shadow-sm transition-shadow"
                              draggable
                              onDragStart={(e) => handleDragStart(e, widget)}
                            >
                              <div className="flex items-center gap-3">
                                {widget.icon}
                                <div>
                                  <div className="font-medium text-sm">{widget.name}</div>
                                  <div className="text-xs text-muted-foreground">{widget.description}</div>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="design" className="h-full p-4">
              <ScrollArea className="h-full">
                <div className="space-y-6">
                  {selectedComponent ? (
                    <>
                      <div>
                        <h3 className="font-medium mb-3">Component Properties</h3>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="component-title">Title</Label>
                            <Input
                              id="component-title"
                              value={selectedComponent.props.title || ""}
                              onChange={(e) => {
                                const newComponents = droppedComponents.map((comp) =>
                                  comp.id === selectedComponent.id
                                    ? { ...comp, props: { ...comp.props, title: e.target.value } }
                                    : comp,
                                )
                                setDroppedComponents(newComponents)
                                setSelectedComponent({
                                  ...selectedComponent,
                                  props: { ...selectedComponent.props, title: e.target.value },
                                })
                              }}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label>Width</Label>
                              <Input
                                type="number"
                                value={selectedComponent.width}
                                onChange={(e) =>
                                  handleComponentResize(
                                    selectedComponent.id,
                                    Number.parseInt(e.target.value),
                                    selectedComponent.height,
                                  )
                                }
                              />
                            </div>
                            <div>
                              <Label>Height</Label>
                              <Input
                                type="number"
                                value={selectedComponent.height}
                                onChange={(e) =>
                                  handleComponentResize(
                                    selectedComponent.id,
                                    selectedComponent.width,
                                    Number.parseInt(e.target.value),
                                  )
                                }
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label>X Position</Label>
                              <Input
                                type="number"
                                value={selectedComponent.x}
                                onChange={(e) =>
                                  handleComponentMove(
                                    selectedComponent.id,
                                    Number.parseInt(e.target.value),
                                    selectedComponent.y,
                                  )
                                }
                              />
                            </div>
                            <div>
                              <Label>Y Position</Label>
                              <Input
                                type="number"
                                value={selectedComponent.y}
                                onChange={(e) =>
                                  handleComponentMove(
                                    selectedComponent.id,
                                    selectedComponent.x,
                                    Number.parseInt(e.target.value),
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <Layout className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>Select a component to edit its properties</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="settings" className="h-full p-4">
              <ScrollArea className="h-full">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Template Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="template-name">Template Name</Label>
                        <Input
                          id="template-name"
                          value={template.name}
                          onChange={(e) => setTemplate({ ...template, name: e.target.value })}
                        />
                      </div>

                      <div>
                        <Label htmlFor="template-description">Description</Label>
                        <Textarea
                          id="template-description"
                          value={template.description}
                          onChange={(e) => setTemplate({ ...template, description: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Theme</h3>
                    <div className="space-y-4">
                      <div>
                        <Label>Color Scheme</Label>
                        <Select
                          value={template.settings.theme}
                          onValueChange={(value) =>
                            setTemplate({
                              ...template,
                              settings: { ...template.settings, theme: value },
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="auto">Auto</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <Label>Primary</Label>
                          <Input
                            type="color"
                            value={template.settings.colors.primary}
                            onChange={(e) =>
                              setTemplate({
                                ...template,
                                settings: {
                                  ...template.settings,
                                  colors: { ...template.settings.colors, primary: e.target.value },
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label>Secondary</Label>
                          <Input
                            type="color"
                            value={template.settings.colors.secondary}
                            onChange={(e) =>
                              setTemplate({
                                ...template,
                                settings: {
                                  ...template.settings,
                                  colors: { ...template.settings.colors, secondary: e.target.value },
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label>Accent</Label>
                          <Input
                            type="color"
                            value={template.settings.colors.accent}
                            onChange={(e) =>
                              setTemplate({
                                ...template,
                                settings: {
                                  ...template.settings,
                                  colors: { ...template.settings.colors, accent: e.target.value },
                                },
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-gray-100 overflow-auto">
          <div className="p-8 flex justify-center">
            <div
              ref={canvasRef}
              className="relative bg-white shadow-lg rounded-lg overflow-hidden"
              style={{
                width: getDeviceWidth(),
                height: 800,
                backgroundImage: showGrid ? "radial-gradient(circle, #e5e7eb 1px, transparent 1px)" : undefined,
                backgroundSize: showGrid ? "20px 20px" : undefined,
              }}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => setSelectedComponent(null)}
            >
              {droppedComponents.map(renderComponent)}

              {droppedComponents.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Layout className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">Drag components here to start building</p>
                    <p className="text-sm">Choose from the component library on the left</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

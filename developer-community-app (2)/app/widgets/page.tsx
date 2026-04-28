"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Settings, Trash2, Eye, EyeOff, BarChart3, Users, Calendar, Activity, Star } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Widget {
  id: string
  type: "analytics" | "members" | "activity" | "calendar" | "custom"
  title: string
  description: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  config: Record<string, any>
  isVisible: boolean
  isLocked: boolean
}

const widgetTypes = [
  {
    type: "analytics",
    name: "Analytics Widget",
    description: "Display community statistics and metrics",
    icon: BarChart3,
    defaultConfig: {
      metric: "members",
      timeRange: "7d",
      showChart: true,
    },
  },
  {
    type: "members",
    name: "Members Widget",
    description: "Show recent members and online status",
    icon: Users,
    defaultConfig: {
      showOnline: true,
      maxMembers: 10,
      showAvatars: true,
    },
  },
  {
    type: "activity",
    name: "Activity Feed",
    description: "Recent community activity and updates",
    icon: Activity,
    defaultConfig: {
      maxItems: 5,
      showTimestamps: true,
      activityTypes: ["posts", "comments", "joins"],
    },
  },
  {
    type: "calendar",
    name: "Event Calendar",
    description: "Upcoming events and important dates",
    icon: Calendar,
    defaultConfig: {
      view: "upcoming",
      maxEvents: 5,
      showTime: true,
    },
  },
  {
    type: "custom",
    name: "Custom Widget",
    description: "Create your own custom widget with HTML/CSS",
    icon: Star,
    defaultConfig: {
      html: "<div>Custom content here</div>",
      css: "",
      refreshInterval: 0,
    },
  },
]

const mockWidgets: Widget[] = [
  {
    id: "1",
    type: "analytics",
    title: "Member Growth",
    description: "Track community growth over time",
    position: { x: 0, y: 0 },
    size: { width: 2, height: 1 },
    config: { metric: "members", timeRange: "30d", showChart: true },
    isVisible: true,
    isLocked: false,
  },
  {
    id: "2",
    type: "members",
    title: "Online Members",
    description: "Currently active community members",
    position: { x: 2, y: 0 },
    size: { width: 1, height: 1 },
    config: { showOnline: true, maxMembers: 8, showAvatars: true },
    isVisible: true,
    isLocked: false,
  },
  {
    id: "3",
    type: "activity",
    title: "Recent Activity",
    description: "Latest community updates",
    position: { x: 0, y: 1 },
    size: { width: 3, height: 1 },
    config: { maxItems: 6, showTimestamps: true, activityTypes: ["posts", "comments"] },
    isVisible: true,
    isLocked: false,
  },
]

export default function CustomWidgetsPage() {
  const [widgets, setWidgets] = useState<Widget[]>(mockWidgets)
  const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [newWidgetType, setNewWidgetType] = useState<string>("")
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  const handleAddWidget = (type: string) => {
    const widgetType = widgetTypes.find((wt) => wt.type === type)
    if (!widgetType) return

    const newWidget: Widget = {
      id: Date.now().toString(),
      type: type as any,
      title: widgetType.name,
      description: widgetType.description,
      position: { x: 0, y: widgets.length },
      size: { width: 2, height: 1 },
      config: widgetType.defaultConfig,
      isVisible: true,
      isLocked: false,
    }

    setWidgets((prev) => [...prev, newWidget])
    setIsAddDialogOpen(false)
    toast({
      title: "Widget Added",
      description: `${widgetType.name} has been added to your dashboard.`,
    })
  }

  const handleUpdateWidget = (widgetId: string, updates: Partial<Widget>) => {
    setWidgets((prev) => prev.map((widget) => (widget.id === widgetId ? { ...widget, ...updates } : widget)))
  }

  const handleDeleteWidget = (widgetId: string) => {
    setWidgets((prev) => prev.filter((widget) => widget.id !== widgetId))
    toast({
      title: "Widget Deleted",
      description: "Widget has been removed from your dashboard.",
    })
  }

  const handleSaveWidgets = async () => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      localStorage.setItem("community-widgets", JSON.stringify(widgets))
      toast({
        title: "Widgets Saved",
        description: "Your widget configuration has been saved.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save widgets. Please try again.",
        variant: "destructive",
      })
    }
  }

  const renderWidget = (widget: Widget) => {
    const widgetType = widgetTypes.find((wt) => wt.type === widget.type)
    const Icon = widgetType?.icon || Star

    return (
      <Card
        key={widget.id}
        className={`relative ${widget.isLocked ? "border-orange-200" : ""} ${!widget.isVisible ? "opacity-50" : ""}`}
        style={{
          gridColumn: `span ${widget.size.width}`,
          gridRow: `span ${widget.size.height}`,
        }}
      >
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4" />
              <CardTitle className="text-sm">{widget.title}</CardTitle>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleUpdateWidget(widget.id, { isVisible: !widget.isVisible })}
              >
                {widget.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedWidget(widget)
                  setIsEditDialogOpen(true)
                }}
              >
                <Settings className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleDeleteWidget(widget.id)}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <CardDescription className="text-xs">{widget.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {widget.type === "analytics" && (
            <div className="space-y-2">
              <div className="text-2xl font-bold">267</div>
              <div className="text-xs text-muted-foreground">Total Members</div>
              <div className="text-xs text-green-600">+12% this month</div>
            </div>
          )}
          {widget.type === "members" && (
            <div className="space-y-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-primary/20 border-2 border-background" />
                ))}
              </div>
              <div className="text-xs text-muted-foreground">23 members online</div>
            </div>
          )}
          {widget.type === "activity" && (
            <div className="space-y-1">
              <div className="text-xs">John posted in #general</div>
              <div className="text-xs">Sarah joined the community</div>
              <div className="text-xs">Mike commented on a post</div>
            </div>
          )}
          {widget.type === "calendar" && (
            <div className="space-y-1">
              <div className="text-xs">Team Meeting - Today 2PM</div>
              <div className="text-xs">Workshop - Tomorrow 10AM</div>
              <div className="text-xs">Community Call - Friday 3PM</div>
            </div>
          )}
          {widget.type === "custom" && (
            <div
              className="text-xs"
              dangerouslySetInnerHTML={{ __html: widget.config.html || "Custom widget content" }}
            />
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Custom Widgets</h1>
          <p className="text-muted-foreground">Create and manage custom dashboard widgets</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsPreviewMode(!isPreviewMode)}>
            <Eye className="w-4 h-4 mr-2" />
            {isPreviewMode ? "Edit Mode" : "Preview Mode"}
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Widget
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Widget</DialogTitle>
                <DialogDescription>Choose a widget type to add to your dashboard</DialogDescription>
              </DialogHeader>
              <div className="grid gap-3">
                {widgetTypes.map((widgetType) => (
                  <Button
                    key={widgetType.type}
                    variant="outline"
                    className="justify-start h-auto p-4"
                    onClick={() => handleAddWidget(widgetType.type)}
                  >
                    <div className="flex items-start gap-3">
                      <widgetType.icon className="w-5 h-5 mt-0.5" />
                      <div className="text-left">
                        <div className="font-medium">{widgetType.name}</div>
                        <div className="text-sm text-muted-foreground">{widgetType.description}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={handleSaveWidgets}>Save Layout</Button>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 auto-rows-min">{widgets.map(renderWidget)}</div>

          {widgets.length === 0 && (
            <div className="text-center py-12">
              <Star className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No widgets yet</h3>
              <p className="text-muted-foreground mb-4">
                Add your first widget to get started with your custom dashboard
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Widget
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Widget Management</CardTitle>
              <CardDescription>Configure your widgets and dashboard layout</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {widgets.map((widget) => {
                  const widgetType = widgetTypes.find((wt) => wt.type === widget.type)
                  const Icon = widgetType?.icon || Star

                  return (
                    <div key={widget.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{widget.title}</div>
                          <div className="text-sm text-muted-foreground">{widget.description}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={widget.isVisible}
                          onCheckedChange={(checked) => handleUpdateWidget(widget.id, { isVisible: checked })}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedWidget(widget)
                            setIsEditDialogOpen(true)
                          }}
                        >
                          <Settings className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteWidget(widget.id)}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Widget Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Widget</DialogTitle>
            <DialogDescription>Configure widget settings and appearance</DialogDescription>
          </DialogHeader>
          {selectedWidget && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={selectedWidget.title}
                    onChange={(e) =>
                      setSelectedWidget({
                        ...selectedWidget,
                        title: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input
                    value={selectedWidget.description}
                    onChange={(e) =>
                      setSelectedWidget({
                        ...selectedWidget,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Width</Label>
                  <Select
                    value={selectedWidget.size.width.toString()}
                    onValueChange={(value) =>
                      setSelectedWidget({
                        ...selectedWidget,
                        size: { ...selectedWidget.size, width: Number.parseInt(value) },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 column</SelectItem>
                      <SelectItem value="2">2 columns</SelectItem>
                      <SelectItem value="3">3 columns</SelectItem>
                      <SelectItem value="4">4 columns</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Height</Label>
                  <Select
                    value={selectedWidget.size.height.toString()}
                    onValueChange={(value) =>
                      setSelectedWidget({
                        ...selectedWidget,
                        size: { ...selectedWidget.size, height: Number.parseInt(value) },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 row</SelectItem>
                      <SelectItem value="2">2 rows</SelectItem>
                      <SelectItem value="3">3 rows</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {selectedWidget.type === "custom" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>HTML Content</Label>
                    <Textarea
                      value={selectedWidget.config.html || ""}
                      onChange={(e) =>
                        setSelectedWidget({
                          ...selectedWidget,
                          config: { ...selectedWidget.config, html: e.target.value },
                        })
                      }
                      placeholder="Enter your HTML content here..."
                      rows={4}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>CSS Styles</Label>
                    <Textarea
                      value={selectedWidget.config.css || ""}
                      onChange={(e) =>
                        setSelectedWidget({
                          ...selectedWidget,
                          config: { ...selectedWidget.config, css: e.target.value },
                        })
                      }
                      placeholder="Enter your CSS styles here..."
                      rows={3}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    handleUpdateWidget(selectedWidget.id, selectedWidget)
                    setIsEditDialogOpen(false)
                  }}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

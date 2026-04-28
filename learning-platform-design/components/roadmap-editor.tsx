"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { Plus, GripVertical, Edit, Trash2, Save, Eye, Share2, Target, Calendar, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Roadmap, Module } from "@/types"

interface RoadmapEditorProps {
  roadmap: Roadmap
  onSave: (roadmap: Roadmap) => void
  onPreview: () => void
  onShare: () => void
}

export function RoadmapEditor({ roadmap: initialRoadmap, onSave, onPreview, onShare }: RoadmapEditorProps) {
  const { toast } = useToast()
  const [roadmap, setRoadmap] = useState<Roadmap>(initialRoadmap)
  const [editingModule, setEditingModule] = useState<string | null>(null)
  const [newModuleTitle, setNewModuleTitle] = useState("")
  const [newModuleDescription, setNewModuleDescription] = useState("")
  const [newModuleType, setNewModuleType] = useState<"skill" | "project">("skill")

  // Handle roadmap metadata changes
  const handleRoadmapChange = (field: keyof Roadmap, value: any) => {
    setRoadmap((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Handle adding a new module
  const handleAddModule = () => {
    if (!newModuleTitle.trim()) {
      toast({
        title: "Error",
        description: "Module title is required",
        variant: "destructive",
      })
      return
    }

    const newModule: Module = {
      id: `module-${Date.now()}`,
      title: newModuleTitle,
      description: newModuleDescription,
      type: newModuleType,
      status: "not-started",
      steps: [],
    }

    setRoadmap((prev) => ({
      ...prev,
      modules: [...prev.modules, newModule],
    }))

    // Reset form
    setNewModuleTitle("")
    setNewModuleDescription("")
    setNewModuleType("skill")

    toast({
      title: "Module Added",
      description: "New module has been added to your roadmap",
    })
  }

  // Handle module reordering
  const handleDragEnd = (result: any) => {
    if (!result.destination) return

    const items = Array.from(roadmap.modules)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setRoadmap((prev) => ({
      ...prev,
      modules: items,
    }))

    toast({
      title: "Modules Reordered",
      description: "Module order has been updated",
    })
  }

  // Handle module deletion
  const handleDeleteModule = (moduleId: string) => {
    setRoadmap((prev) => ({
      ...prev,
      modules: prev.modules.filter((m) => m.id !== moduleId),
    }))

    toast({
      title: "Module Deleted",
      description: "Module has been removed from your roadmap",
    })
  }

  // Handle module editing
  const handleEditModule = (moduleId: string, updates: Partial<Module>) => {
    setRoadmap((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === moduleId ? { ...m, ...updates } : m)),
    }))
  }

  // Handle saving roadmap
  const handleSave = () => {
    onSave(roadmap)
    toast({
      title: "Roadmap Saved",
      description: "Your roadmap has been saved successfully",
    })
  }

  // Auto-generate weekly goals
  const handleGenerateWeeklyGoals = () => {
    const incompleteModules = roadmap.modules.filter((m) => m.status !== "completed")
    const weeklyGoals = incompleteModules.slice(0, 3).map((module) => ({
      id: `goal-${Date.now()}-${module.id}`,
      text: `Work on ${module.title}`,
      status: "not-started",
      priority: "medium",
      estimatedTime: module.type === "project" ? 120 : 60,
      moduleRef: {
        id: module.id,
        title: module.title,
      },
    }))

    toast({
      title: "Weekly Goals Generated",
      description: `${weeklyGoals.length} goals have been generated for this week`,
    })

    // In a real app, this would update the goals in the planner
    console.log("Generated weekly goals:", weeklyGoals)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Edit Roadmap</h2>
          <p className="text-muted-foreground">Customize your learning path</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onPreview} className="gap-2">
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" onClick={onShare} className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="modules">Modules</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Roadmap Details</CardTitle>
              <CardDescription>Basic information about your roadmap</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={roadmap.title}
                  onChange={(e) => handleRoadmapChange("title", e.target.value)}
                  placeholder="e.g., Frontend Developer Path"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={roadmap.description}
                  onChange={(e) => handleRoadmapChange("description", e.target.value)}
                  placeholder="Describe what this roadmap covers"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Type</Label>
                <Select value={roadmap.type} onValueChange={(value) => handleRoadmapChange("type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select roadmap type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frontend">Frontend</SelectItem>
                    <SelectItem value="backend">Backend</SelectItem>
                    <SelectItem value="fullstack">Full Stack</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                    <SelectItem value="design">UI/UX Design</SelectItem>
                    <SelectItem value="devops">DevOps</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input
                  id="skills"
                  value={roadmap.skills.join(", ")}
                  onChange={(e) =>
                    handleRoadmapChange(
                      "skills",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder="e.g., React, JavaScript, CSS"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules" className="space-y-4">
          {/* Add New Module */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Module</CardTitle>
              <CardDescription>Create a new learning module</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="module-title">Module Title</Label>
                  <Input
                    id="module-title"
                    value={newModuleTitle}
                    onChange={(e) => setNewModuleTitle(e.target.value)}
                    placeholder="e.g., React Fundamentals"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="module-type">Type</Label>
                  <Select value={newModuleType} onValueChange={(value: "skill" | "project") => setNewModuleType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="skill">Skill</SelectItem>
                      <SelectItem value="project">Project</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="module-description">Description</Label>
                <Textarea
                  id="module-description"
                  value={newModuleDescription}
                  onChange={(e) => setNewModuleDescription(e.target.value)}
                  placeholder="Describe what this module covers"
                />
              </div>
              <Button onClick={handleAddModule} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Module
              </Button>
            </CardContent>
          </Card>

          {/* Modules List */}
          <Card>
            <CardHeader>
              <CardTitle>Modules ({roadmap.modules.length})</CardTitle>
              <CardDescription>Drag to reorder, click to edit</CardDescription>
            </CardHeader>
            <CardContent>
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="modules">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                      {roadmap.modules.map((module, index) => (
                        <Draggable key={module.id} draggableId={module.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className="flex items-center gap-3 p-3 border rounded-lg bg-background"
                            >
                              <div {...provided.dragHandleProps}>
                                <GripVertical className="h-4 w-4 text-muted-foreground" />
                              </div>

                              <div className="flex-1">
                                {editingModule === module.id ? (
                                  <div className="space-y-2">
                                    <Input
                                      value={module.title}
                                      onChange={(e) => handleEditModule(module.id, { title: e.target.value })}
                                      className="font-medium"
                                    />
                                    <Textarea
                                      value={module.description || ""}
                                      onChange={(e) => handleEditModule(module.id, { description: e.target.value })}
                                      placeholder="Module description"
                                    />
                                  </div>
                                ) : (
                                  <div>
                                    <div className="font-medium">{module.title}</div>
                                    {module.description && (
                                      <div className="text-sm text-muted-foreground">{module.description}</div>
                                    )}
                                  </div>
                                )}
                              </div>

                              <Badge variant={module.type === "skill" ? "default" : "secondary"}>{module.type}</Badge>

                              <Badge
                                variant={
                                  module.status === "completed"
                                    ? "default"
                                    : module.status === "in-progress"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {module.status.replace("-", " ")}
                              </Badge>

                              <div className="flex items-center gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => setEditingModule(editingModule === module.id ? null : module.id)}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => handleDeleteModule(module.id)}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Smart Automation</CardTitle>
              <CardDescription>Let AI help you plan and adapt your roadmap</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">Weekly Goal Generation</h3>
                    <p className="text-sm text-muted-foreground">
                      Automatically generate weekly goals based on your roadmap progress
                    </p>
                  </div>
                  <Button onClick={handleGenerateWeeklyGoals} className="gap-2">
                    <Target className="h-4 w-4" />
                    Generate Goals
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">Adaptive Scheduling</h3>
                    <p className="text-sm text-muted-foreground">
                      Adjust module difficulty and timing based on your progress
                    </p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    Configure
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">Progress Tracking</h3>
                    <p className="text-sm text-muted-foreground">
                      Track time spent and automatically update module status
                    </p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Clock className="h-4 w-4" />
                    Setup
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

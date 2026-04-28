"use client"

import { useState } from "react"
import { Calendar, Filter, Plus, Edit, Trash2, Share2, Eye, EyeOff, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppContext } from "@/context/app-context"
import type { TeachLog } from "@/mock/data/teach-logs"

interface EnhancedTeachLogTimelineProps {
  teachLogs: TeachLog[]
  userId?: string
  limit?: number
  showFilters?: boolean
  editable?: boolean
}

export default function EnhancedTeachLogTimeline({
  teachLogs,
  userId,
  limit,
  showFilters = true,
  editable = false,
}: EnhancedTeachLogTimelineProps) {
  const { isCreateTeachLogModalOpen, setCreateTeachLogModalOpen } = useAppContext()
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")
  const [dateFilter, setDateFilter] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [logToDelete, setLogToDelete] = useState<string | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingLog, setEditingLog] = useState<TeachLog | null>(null)

  // Form state for creating/editing logs
  const [formTitle, setFormTitle] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [formType, setFormType] = useState("livestream")
  const [formIsPublic, setFormIsPublic] = useState(true)

  // Filter logs by type if filter is active
  let filteredLogs = teachLogs
    .filter((log) => (userId ? log.userId === userId : true))
    .filter((log) => (activeFilter ? log.type === activeFilter : true))
    .filter((log) => {
      if (activeTab === "all") return true
      if (activeTab === "public") return log.isPublic
      if (activeTab === "private") return !log.isPublic
      return true
    })
    .filter((log) => {
      if (!dateFilter) return true

      const logDate = new Date(log.date)
      const now = new Date()

      switch (dateFilter) {
        case "today":
          return logDate.toDateString() === now.toDateString()
        case "week":
          const weekAgo = new Date()
          weekAgo.setDate(now.getDate() - 7)
          return logDate >= weekAgo
        case "month":
          const monthAgo = new Date()
          monthAgo.setMonth(now.getMonth() - 1)
          return logDate >= monthAgo
        case "year":
          const yearAgo = new Date()
          yearAgo.setFullYear(now.getFullYear() - 1)
          return logDate >= yearAgo
        default:
          return true
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  filteredLogs = filteredLogs.slice(0, limit || filteredLogs.length)

  const handleCreateLog = () => {
    // In a real app, this would make an API call
    console.log("Creating new teach log:", {
      title: formTitle,
      description: formDescription,
      type: formType,
      isPublic: formIsPublic,
    })

    // Reset form and close dialog
    resetForm()
    setCreateTeachLogModalOpen(false)
  }

  const handleUpdateLog = () => {
    if (!editingLog) return

    // In a real app, this would make an API call
    console.log("Updating teach log:", {
      id: editingLog.id,
      title: formTitle,
      description: formDescription,
      type: formType,
      isPublic: formIsPublic,
    })

    // Reset form and close dialog
    resetForm()
    setIsEditDialogOpen(false)
  }

  const handleDeleteLog = () => {
    if (!logToDelete) return

    // In a real app, this would make an API call
    console.log("Deleting teach log:", logToDelete)

    // Reset and close dialog
    setLogToDelete(null)
    setIsDeleteDialogOpen(false)
  }

  const resetForm = () => {
    setFormTitle("")
    setFormDescription("")
    setFormType("livestream")
    setFormIsPublic(true)
    setEditingLog(null)
  }

  const openEditDialog = (log: TeachLog) => {
    setEditingLog(log)
    setFormTitle(log.title)
    setFormDescription(log.description)
    setFormType(log.type)
    setFormIsPublic(log.isPublic)
    setIsEditDialogOpen(true)
  }

  const openDeleteDialog = (logId: string) => {
    setLogToDelete(logId)
    setIsDeleteDialogOpen(true)
  }

  // Get log type icon
  const getLogTypeIcon = (type: string) => {
    switch (type) {
      case "livestream":
        return "🎥"
      case "course":
        return "📚"
      case "project":
        return "🛠️"
      case "article":
        return "📝"
      case "snippet":
        return "💻"
      case "milestone":
        return "🏆"
      default:
        return "📌"
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Teaching Timeline</CardTitle>
          {showFilters && (
            <div className="flex items-center space-x-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-xs h-8 px-2">
                    <Filter className="h-3 w-3 mr-1" />
                    Filter
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setActiveFilter(null)} className={!activeFilter ? "bg-accent" : ""}>
                    All Types
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("livestream")}
                    className={activeFilter === "livestream" ? "bg-accent" : ""}
                  >
                    Livestreams
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("course")}
                    className={activeFilter === "course" ? "bg-accent" : ""}
                  >
                    Courses
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("project")}
                    className={activeFilter === "project" ? "bg-accent" : ""}
                  >
                    Projects
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("article")}
                    className={activeFilter === "article" ? "bg-accent" : ""}
                  >
                    Articles
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("snippet")}
                    className={activeFilter === "snippet" ? "bg-accent" : ""}
                  >
                    Snippets
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setActiveFilter("milestone")}
                    className={activeFilter === "milestone" ? "bg-accent" : ""}
                  >
                    Milestones
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-xs h-8 px-2">
                    <Calendar className="h-3 w-3 mr-1" />
                    Date
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setDateFilter(null)} className={!dateFilter ? "bg-accent" : ""}>
                    All Time
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setDateFilter("today")}
                    className={dateFilter === "today" ? "bg-accent" : ""}
                  >
                    Today
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setDateFilter("week")}
                    className={dateFilter === "week" ? "bg-accent" : ""}
                  >
                    This Week
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setDateFilter("month")}
                    className={dateFilter === "month" ? "bg-accent" : ""}
                  >
                    This Month
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setDateFilter("year")}
                    className={dateFilter === "year" ? "bg-accent" : ""}
                  >
                    This Year
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {editable && (
                <Button size="sm" className="text-xs h-8" onClick={() => setCreateTeachLogModalOpen(true)}>
                  <Plus className="h-3 w-3 mr-1" />
                  Add Log
                </Button>
              )}
            </div>
          )}
        </div>
        {showFilters && (
          <Tabs defaultValue="all" className="w-full mt-2" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="public">Public</TabsTrigger>
              <TabsTrigger value="private">Private</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-6">
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
              <div key={log.id} className="relative pl-6 pb-6 border-l border-border">
                <div className="absolute left-0 top-0 -translate-x-1/2 w-6 h-6 rounded-full bg-background border border-border flex items-center justify-center">
                  <span>{getLogTypeIcon(log.type)}</span>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="outline" className="text-xs capitalize">
                    {log.type}
                  </Badge>
                  <div className="flex items-center">
                    <span className="text-xs text-muted flex items-center mr-2">
                      <Calendar className="h-3 w-3 mr-1" />
                      {formatDate(log.date)}
                    </span>

                    {editable && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <MoreHorizontal className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditDialog(log)}>
                            <Edit className="h-3 w-3 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => (log.isPublic ? console.log("Make private") : console.log("Make public"))}
                          >
                            {log.isPublic ? (
                              <>
                                <EyeOff className="h-3 w-3 mr-2" />
                                Make Private
                              </>
                            ) : (
                              <>
                                <Eye className="h-3 w-3 mr-2" />
                                Make Public
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Share2 className="h-3 w-3 mr-2" />
                            Share
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-500" onClick={() => openDeleteDialog(log.id)}>
                            <Trash2 className="h-3 w-3 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                </div>
                <h3 className="text-sm font-medium">{log.title}</h3>
                <p className="text-xs text-muted mt-1">{log.description}</p>
                {log.metrics && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {log.metrics.views && (
                      <Badge variant="secondary" className="text-xs">
                        {log.metrics.views} views
                      </Badge>
                    )}
                    {log.metrics.likes && (
                      <Badge variant="secondary" className="text-xs">
                        {log.metrics.likes} likes
                      </Badge>
                    )}
                    {log.metrics.students && (
                      <Badge variant="secondary" className="text-xs">
                        {log.metrics.students} students
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted">No teaching logs found</p>
              {editable && (
                <Button variant="outline" size="sm" className="mt-2" onClick={() => setCreateTeachLogModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Your First Log
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>

      {/* Create/Edit Teach Log Dialog */}
      <Dialog
        open={isCreateTeachLogModalOpen || isEditDialogOpen}
        onOpenChange={(open) => {
          if (isCreateTeachLogModalOpen) {
            setCreateTeachLogModalOpen(open)
          } else {
            setIsEditDialogOpen(open)
          }
          if (!open) resetForm()
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingLog ? "Edit Teaching Log" : "Create Teaching Log"}</DialogTitle>
            <DialogDescription>
              {editingLog
                ? "Update your teaching activity"
                : "Record your teaching activity to build your public timeline"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="log-title" className="text-sm font-medium">
                Title
              </label>
              <Input
                id="log-title"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="e.g., Livestreamed React Hooks Tutorial"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="log-description" className="text-sm font-medium">
                Description
              </label>
              <Textarea
                id="log-description"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="Briefly describe what you taught or created"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="log-type" className="text-sm font-medium">
                  Type
                </label>
                <Select value={formType} onValueChange={setFormType}>
                  <SelectTrigger id="log-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="livestream">Livestream</SelectItem>
                    <SelectItem value="course">Course</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="article">Article</SelectItem>
                    <SelectItem value="snippet">Snippet</SelectItem>
                    <SelectItem value="milestone">Milestone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label htmlFor="log-visibility" className="text-sm font-medium">
                  Visibility
                </label>
                <Select
                  value={formIsPublic ? "public" : "private"}
                  onValueChange={(value) => setFormIsPublic(value === "public")}
                >
                  <SelectTrigger id="log-visibility">
                    <SelectValue placeholder="Select visibility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                if (isCreateTeachLogModalOpen) {
                  setCreateTeachLogModalOpen(false)
                } else {
                  setIsEditDialogOpen(false)
                }
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button onClick={editingLog ? handleUpdateLog : handleCreateLog}>{editingLog ? "Update" : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Teaching Log</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this teaching log? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteLog}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

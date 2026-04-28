"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Save,
  Trash2,
  Eye,
  Edit,
  Clock,
  Search,
  Calendar,
  User,
  Upload,
  Copy,
  CheckCircle,
  Play,
  MoreHorizontal,
} from "lucide-react"

interface Draft {
  id: string
  title: string
  content: string
  type: "course" | "lesson" | "article" | "tutorial"
  status: "editing" | "review" | "ready" | "scheduled"
  lastSaved: Date
  lastModified: Date
  author: string
  tags: string[]
  wordCount: number
  estimatedReadTime: number
  autoSaveEnabled: boolean
  scheduledDate?: Date
}

export default function DraftManagement() {
  const [drafts, setDrafts] = useState<Draft[]>([
    {
      id: "1",
      title: "Introduction to React Hooks",
      content:
        "React Hooks are a powerful feature that allows you to use state and other React features without writing a class component. In this comprehensive guide, we'll explore the most commonly used hooks and how to implement them effectively in your applications...",
      type: "tutorial",
      status: "editing",
      lastSaved: new Date("2024-01-17T10:30:00"),
      lastModified: new Date("2024-01-17T10:35:00"),
      author: "John Doe",
      tags: ["react", "hooks", "javascript"],
      wordCount: 1250,
      estimatedReadTime: 5,
      autoSaveEnabled: true,
    },
    {
      id: "2",
      title: "Advanced TypeScript Patterns",
      content:
        "TypeScript offers powerful type system features that can help you write more robust and maintainable code. This article covers advanced patterns including conditional types, mapped types, and template literal types...",
      type: "article",
      status: "review",
      lastSaved: new Date("2024-01-16T15:45:00"),
      lastModified: new Date("2024-01-16T15:45:00"),
      author: "Jane Smith",
      tags: ["typescript", "advanced", "patterns"],
      wordCount: 2100,
      estimatedReadTime: 8,
      autoSaveEnabled: true,
      scheduledDate: new Date("2024-01-20T09:00:00"),
    },
    {
      id: "3",
      title: "Building Scalable APIs with Node.js",
      content:
        "Creating scalable and maintainable APIs is crucial for modern web applications. This course will teach you best practices for building robust APIs using Node.js, Express, and modern development patterns...",
      type: "course",
      status: "ready",
      lastSaved: new Date("2024-01-15T14:20:00"),
      lastModified: new Date("2024-01-15T14:20:00"),
      author: "Mike Johnson",
      tags: ["nodejs", "api", "backend"],
      wordCount: 850,
      estimatedReadTime: 3,
      autoSaveEnabled: false,
    },
  ])

  const [selectedDraft, setSelectedDraft] = useState<Draft | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | Draft["status"]>("all")
  const [filterType, setFilterType] = useState<"all" | Draft["type"]>("all")
  const [isEditing, setIsEditing] = useState(false)
  const [autoSaveInterval, setAutoSaveInterval] = useState<NodeJS.Timeout | null>(null)

  const getStatusColor = (status: Draft["status"]) => {
    switch (status) {
      case "editing":
        return "bg-blue-100 text-blue-800"
      case "review":
        return "bg-yellow-100 text-yellow-800"
      case "ready":
        return "bg-green-100 text-green-800"
      case "scheduled":
        return "bg-purple-100 text-purple-800"
    }
  }

  const getStatusIcon = (status: Draft["status"]) => {
    switch (status) {
      case "editing":
        return <Edit className="h-4 w-4" />
      case "review":
        return <Eye className="h-4 w-4" />
      case "ready":
        return <CheckCircle className="h-4 w-4" />
      case "scheduled":
        return <Calendar className="h-4 w-4" />
    }
  }

  const getTypeIcon = (type: Draft["type"]) => {
    switch (type) {
      case "course":
        return "📚"
      case "lesson":
        return "📖"
      case "article":
        return "📄"
      case "tutorial":
        return "🎯"
    }
  }

  const filteredDrafts = drafts.filter((draft) => {
    const matchesSearch =
      draft.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      draft.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      draft.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesStatus = filterStatus === "all" || draft.status === filterStatus
    const matchesType = filterType === "all" || draft.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const calculateReadTime = (wordCount: number) => {
    return Math.ceil(wordCount / 250) // Average reading speed: 250 words per minute
  }

  const startAutoSave = (draft: Draft) => {
    if (autoSaveInterval) {
      clearInterval(autoSaveInterval)
    }

    if (draft.autoSaveEnabled) {
      const interval = setInterval(() => {
        saveDraft(draft.id)
      }, 30000) // Auto-save every 30 seconds

      setAutoSaveInterval(interval)
    }
  }

  const saveDraft = (draftId: string) => {
    setDrafts((prev) => prev.map((draft) => (draft.id === draftId ? { ...draft, lastSaved: new Date() } : draft)))
  }

  const updateDraft = (draftId: string, updates: Partial<Draft>) => {
    setDrafts((prev) =>
      prev.map((draft) =>
        draft.id === draftId
          ? {
              ...draft,
              ...updates,
              lastModified: new Date(),
              wordCount: updates.content ? updates.content.split(/\s+/).length : draft.wordCount,
              estimatedReadTime: updates.content
                ? calculateReadTime(updates.content.split(/\s+/).length)
                : draft.estimatedReadTime,
            }
          : draft,
      ),
    )
  }

  const deleteDraft = (draftId: string) => {
    setDrafts((prev) => prev.filter((draft) => draft.id !== draftId))
    if (selectedDraft?.id === draftId) {
      setSelectedDraft(null)
      setIsEditing(false)
    }
  }

  const duplicateDraft = (draft: Draft) => {
    const newDraft: Draft = {
      ...draft,
      id: Date.now().toString(),
      title: `${draft.title} (Copy)`,
      status: "editing",
      lastSaved: new Date(),
      lastModified: new Date(),
      scheduledDate: undefined,
    }
    setDrafts((prev) => [...prev, newDraft])
  }

  const createNewDraft = () => {
    const newDraft: Draft = {
      id: Date.now().toString(),
      title: "Untitled Draft",
      content: "",
      type: "article",
      status: "editing",
      lastSaved: new Date(),
      lastModified: new Date(),
      author: "Current User",
      tags: [],
      wordCount: 0,
      estimatedReadTime: 0,
      autoSaveEnabled: true,
    }
    setDrafts((prev) => [...prev, newDraft])
    setSelectedDraft(newDraft)
    setIsEditing(true)
  }

  const publishDraft = (draftId: string) => {
    updateDraft(draftId, { status: "ready" })
  }

  const scheduleDraft = (draftId: string, date: Date) => {
    updateDraft(draftId, { status: "scheduled", scheduledDate: date })
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Draft Management
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                {drafts.length} drafts
              </Badge>
              <Button onClick={createNewDraft}>
                <Edit className="h-4 w-4 mr-2" />
                New Draft
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="drafts" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="drafts">All Drafts</TabsTrigger>
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            </TabsList>

            <TabsContent value="drafts" className="space-y-4">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search drafts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="px-3 py-2 border rounded text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="editing">Editing</option>
                    <option value="review">Review</option>
                    <option value="ready">Ready</option>
                    <option value="scheduled">Scheduled</option>
                  </select>

                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as any)}
                    className="px-3 py-2 border rounded text-sm"
                  >
                    <option value="all">All Types</option>
                    <option value="course">Course</option>
                    <option value="lesson">Lesson</option>
                    <option value="article">Article</option>
                    <option value="tutorial">Tutorial</option>
                  </select>
                </div>
              </div>

              {/* Drafts List */}
              <div className="space-y-3">
                {filteredDrafts.map((draft) => (
                  <Card
                    key={draft.id}
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => {
                      setSelectedDraft(draft)
                      setIsEditing(false)
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="text-2xl">{getTypeIcon(draft.type)}</div>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{draft.title}</h3>
                              <Badge className={`${getStatusColor(draft.status)} flex items-center gap-1`}>
                                {getStatusIcon(draft.status)}
                                {draft.status}
                              </Badge>
                            </div>

                            <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                              {draft.content.substring(0, 150)}...
                            </p>

                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {draft.author}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {draft.lastModified.toLocaleDateString()}
                              </span>
                              <span>{draft.wordCount} words</span>
                              <span>{draft.estimatedReadTime} min read</span>
                              {draft.autoSaveEnabled && (
                                <span className="flex items-center gap-1 text-green-600">
                                  <Save className="h-3 w-3" />
                                  Auto-save
                                </span>
                              )}
                            </div>

                            {draft.tags.length > 0 && (
                              <div className="flex gap-1 mt-2">
                                {draft.tags.map((tag) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {draft.scheduledDate && (
                            <div className="text-xs text-purple-600 text-right">
                              <div>Scheduled</div>
                              <div>{draft.scheduledDate.toLocaleDateString()}</div>
                            </div>
                          )}

                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedDraft(draft)
                                setIsEditing(true)
                                startAutoSave(draft)
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                duplicateDraft(draft)
                              }}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteDraft(draft.id)
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredDrafts.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No drafts found</p>
                  <Button className="mt-4" onClick={createNewDraft}>
                    Create your first draft
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="editor" className="space-y-4">
              {selectedDraft ? (
                <div className="space-y-4">
                  {/* Editor Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <h2 className="text-xl font-semibold">
                        {isEditing ? "Editing" : "Viewing"}: {selectedDraft.title}
                      </h2>
                      <Badge className={getStatusColor(selectedDraft.status)}>{selectedDraft.status}</Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      {selectedDraft.autoSaveEnabled && (
                        <Badge variant="outline" className="text-green-600">
                          <Save className="h-3 w-3 mr-1" />
                          Auto-save enabled
                        </Badge>
                      )}
                      <Button
                        variant={isEditing ? "default" : "outline"}
                        onClick={() => {
                          setIsEditing(!isEditing)
                          if (!isEditing) {
                            startAutoSave(selectedDraft)
                          }
                        }}
                      >
                        {isEditing ? <Eye className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                        {isEditing ? "Preview" : "Edit"}
                      </Button>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Title</label>
                          <Input
                            value={selectedDraft.title}
                            onChange={(e) => updateDraft(selectedDraft.id, { title: e.target.value })}
                            placeholder="Draft title..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">Type</label>
                          <select
                            value={selectedDraft.type}
                            onChange={(e) => updateDraft(selectedDraft.id, { type: e.target.value as Draft["type"] })}
                            className="w-full p-2 border rounded"
                          >
                            <option value="article">Article</option>
                            <option value="tutorial">Tutorial</option>
                            <option value="course">Course</option>
                            <option value="lesson">Lesson</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Content</label>
                        <Textarea
                          value={selectedDraft.content}
                          onChange={(e) => updateDraft(selectedDraft.id, { content: e.target.value })}
                          placeholder="Start writing your content..."
                          rows={15}
                          className="font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                        <Input
                          value={selectedDraft.tags.join(", ")}
                          onChange={(e) =>
                            updateDraft(selectedDraft.id, {
                              tags: e.target.value
                                .split(",")
                                .map((tag) => tag.trim())
                                .filter(Boolean),
                            })
                          }
                          placeholder="react, javascript, tutorial..."
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{selectedDraft.wordCount} words</span>
                          <span>{selectedDraft.estimatedReadTime} min read</span>
                          <span>Last saved: {selectedDraft.lastSaved.toLocaleTimeString()}</span>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => saveDraft(selectedDraft.id)}>
                            <Save className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                          <Button onClick={() => publishDraft(selectedDraft.id)}>
                            <Upload className="h-4 w-4 mr-2" />
                            Publish
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="prose max-w-none">
                      <h1>{selectedDraft.title}</h1>
                      <div className="text-sm text-gray-600 mb-4">
                        By {selectedDraft.author} • {selectedDraft.lastModified.toLocaleDateString()} •{" "}
                        {selectedDraft.estimatedReadTime} min read
                      </div>
                      <div className="whitespace-pre-wrap">{selectedDraft.content}</div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Edit className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Select a draft to edit</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="scheduled" className="space-y-4">
              <div className="space-y-3">
                {drafts
                  .filter((draft) => draft.status === "scheduled")
                  .map((draft) => (
                    <Card key={draft.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{draft.title}</h3>
                            <p className="text-sm text-gray-600">
                              Scheduled for {draft.scheduledDate?.toLocaleDateString()} at{" "}
                              {draft.scheduledDate?.toLocaleTimeString()}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Schedule
                            </Button>
                            <Button size="sm">
                              <Play className="h-4 w-4 mr-2" />
                              Publish Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {drafts.filter((draft) => draft.status === "scheduled").length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No scheduled drafts</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

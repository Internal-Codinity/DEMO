"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GitBranch,
  Clock,
  User,
  Eye,
  Upload,
  ArrowRight,
  RotateCcw,
  Save,
  FileText,
  GitCommit,
  AlertCircle,
  CheckCircle,
  Tag,
  Diff,
} from "lucide-react"

interface ContentVersion {
  id: string
  version: string
  title: string
  content: string
  author: string
  createdAt: Date
  status: "draft" | "published" | "archived"
  changes: string[]
  commitMessage: string
  tags: string[]
  size: number
}

export default function ContentVersioning() {
  const [versions, setVersions] = useState<ContentVersion[]>([
    {
      id: "1",
      version: "1.0.0",
      title: "Introduction to React Hooks",
      content:
        "React Hooks are a powerful feature that allows you to use state and other React features without writing a class component...",
      author: "John Doe",
      createdAt: new Date("2024-01-15T10:00:00"),
      status: "published",
      changes: ["Initial version", "Added basic hook examples"],
      commitMessage: "Initial version of React Hooks tutorial",
      tags: ["react", "hooks", "tutorial"],
      size: 2048,
    },
    {
      id: "2",
      version: "1.1.0",
      title: "Introduction to React Hooks",
      content:
        "React Hooks are a powerful feature that allows you to use state and other React features without writing a class component. In this updated version, we'll explore useState, useEffect, and custom hooks...",
      author: "Jane Smith",
      createdAt: new Date("2024-01-16T14:30:00"),
      status: "published",
      changes: ["Added useEffect examples", "Improved code formatting", "Added custom hooks section"],
      commitMessage: "Enhanced tutorial with useEffect and custom hooks",
      tags: ["react", "hooks", "tutorial", "useeffect"],
      size: 3072,
    },
    {
      id: "3",
      version: "1.2.0-beta",
      title: "Introduction to React Hooks",
      content:
        "React Hooks are a powerful feature that allows you to use state and other React features without writing a class component. This comprehensive guide covers useState, useEffect, useContext, useReducer, and advanced patterns...",
      author: "John Doe",
      createdAt: new Date("2024-01-17T09:15:00"),
      status: "draft",
      changes: ["Added useContext examples", "Added useReducer section", "Improved performance tips"],
      commitMessage: "WIP: Adding advanced hooks and performance optimization",
      tags: ["react", "hooks", "tutorial", "advanced"],
      size: 4096,
    },
  ])

  const [selectedVersions, setSelectedVersions] = useState<string[]>([])
  const [currentVersion, setCurrentVersion] = useState<ContentVersion>(versions[0])
  const [isComparing, setIsComparing] = useState(false)
  const [newCommitMessage, setNewCommitMessage] = useState("")
  const [newTags, setNewTags] = useState("")

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getStatusColor = (status: ContentVersion["status"]) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "archived":
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: ContentVersion["status"]) => {
    switch (status) {
      case "published":
        return <CheckCircle className="h-4 w-4" />
      case "draft":
        return <AlertCircle className="h-4 w-4" />
      case "archived":
        return <FileText className="h-4 w-4" />
    }
  }

  const createNewVersion = () => {
    const latestVersion = versions[versions.length - 1]
    const newVersion: ContentVersion = {
      id: Date.now().toString(),
      version: incrementVersion(latestVersion.version),
      title: currentVersion.title,
      content: currentVersion.content,
      author: "Current User",
      createdAt: new Date(),
      status: "draft",
      changes: ["Modified content"],
      commitMessage: newCommitMessage || "Updated content",
      tags: newTags ? newTags.split(",").map((tag) => tag.trim()) : currentVersion.tags,
      size: currentVersion.content.length,
    }

    setVersions([...versions, newVersion])
    setCurrentVersion(newVersion)
    setNewCommitMessage("")
    setNewTags("")
  }

  const incrementVersion = (version: string) => {
    const parts = version.split(".")
    const patch = Number.parseInt(parts[2] || "0") + 1
    return `${parts[0]}.${parts[1]}.${patch}`
  }

  const revertToVersion = (version: ContentVersion) => {
    setCurrentVersion({ ...version })
  }

  const toggleVersionSelection = (versionId: string) => {
    setSelectedVersions((prev) => {
      if (prev.includes(versionId)) {
        return prev.filter((id) => id !== versionId)
      } else if (prev.length < 2) {
        return [...prev, versionId]
      } else {
        return [prev[1], versionId]
      }
    })
  }

  const compareVersions = () => {
    if (selectedVersions.length === 2) {
      setIsComparing(true)
    }
  }

  const getVersionDiff = (oldContent: string, newContent: string) => {
    // Simple diff implementation
    const oldLines = oldContent.split("\n")
    const newLines = newContent.split("\n")
    const maxLines = Math.max(oldLines.length, newLines.length)

    const diff = []
    for (let i = 0; i < maxLines; i++) {
      const oldLine = oldLines[i] || ""
      const newLine = newLines[i] || ""

      if (oldLine !== newLine) {
        if (oldLine && newLine) {
          diff.push({ type: "modified", old: oldLine, new: newLine, line: i + 1 })
        } else if (oldLine) {
          diff.push({ type: "removed", old: oldLine, line: i + 1 })
        } else {
          diff.push({ type: "added", new: newLine, line: i + 1 })
        }
      }
    }

    return diff
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5" />
              Content Versioning System
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <GitCommit className="h-3 w-3" />
                {versions.length} versions
              </Badge>
              <Button onClick={createNewVersion}>
                <Save className="h-4 w-4 mr-2" />
                Create Version
              </Button>
              {selectedVersions.length === 2 && (
                <Button variant="outline" onClick={compareVersions}>
                  <Diff className="h-4 w-4 mr-2" />
                  Compare
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="versions" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="versions">Version History</TabsTrigger>
              <TabsTrigger value="editor">Content Editor</TabsTrigger>
              <TabsTrigger value="compare">Compare</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="versions" className="space-y-4">
              <div className="space-y-3">
                {versions.map((version) => (
                  <Card
                    key={version.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedVersions.includes(version.id) ? "ring-2 ring-blue-500" : ""
                    } ${currentVersion.id === version.id ? "bg-blue-50" : ""}`}
                    onClick={() => toggleVersionSelection(version.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <GitCommit className="h-4 w-4 text-gray-500" />
                            <span className="font-mono text-sm font-medium">{version.version}</span>
                          </div>

                          <div>
                            <h3 className="font-medium">{version.title}</h3>
                            <p className="text-sm text-gray-600">{version.commitMessage}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {version.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {version.createdAt.toLocaleDateString()}
                            </div>
                          </div>

                          <Badge className={`${getStatusColor(version.status)} flex items-center gap-1`}>
                            {getStatusIcon(version.status)}
                            {version.status}
                          </Badge>

                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                setCurrentVersion(version)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                revertToVersion(version)
                              }}
                            >
                              <RotateCcw className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Changes */}
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span>{formatFileSize(version.size)}</span>
                          <span>•</span>
                          <span>{version.changes.length} changes</span>
                        </div>

                        <div className="space-y-1">
                          {version.changes.map((change, index) => (
                            <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                              <ArrowRight className="h-3 w-3" />
                              {change}
                            </div>
                          ))}
                        </div>

                        {version.tags.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {version.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                <Tag className="h-2 w-2 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="editor" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <Input
                    value={currentVersion.title}
                    onChange={(e) =>
                      setCurrentVersion({
                        ...currentVersion,
                        title: e.target.value,
                      })
                    }
                    placeholder="Content title..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <Textarea
                    value={currentVersion.content}
                    onChange={(e) =>
                      setCurrentVersion({
                        ...currentVersion,
                        content: e.target.value,
                      })
                    }
                    placeholder="Write your content here..."
                    rows={12}
                    className="font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Commit Message</label>
                    <Input
                      value={newCommitMessage}
                      onChange={(e) => setNewCommitMessage(e.target.value)}
                      placeholder="Describe your changes..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                    <Input
                      value={newTags}
                      onChange={(e) => setNewTags(e.target.value)}
                      placeholder="react, tutorial, hooks..."
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={createNewVersion}>
                    <Save className="h-4 w-4 mr-2" />
                    Save as New Version
                  </Button>
                  <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Publish
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="compare" className="space-y-4">
              {selectedVersions.length === 2 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Version Comparison</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{versions.find((v) => v.id === selectedVersions[0])?.version}</Badge>
                      <ArrowRight className="h-4 w-4" />
                      <Badge variant="outline">{versions.find((v) => v.id === selectedVersions[1])?.version}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {selectedVersions.map((versionId, index) => {
                      const version = versions.find((v) => v.id === versionId)!
                      return (
                        <Card key={versionId}>
                          <CardHeader>
                            <CardTitle className="text-base">Version {version.version}</CardTitle>
                            <p className="text-sm text-gray-600">
                              {version.author} • {version.createdAt.toLocaleDateString()}
                            </p>
                          </CardHeader>
                          <CardContent>
                            <div className="bg-gray-50 p-3 rounded text-sm font-mono max-h-96 overflow-auto">
                              {version.content}
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>

                  {/* Diff View */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Changes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-96 overflow-auto">
                        {getVersionDiff(
                          versions.find((v) => v.id === selectedVersions[0])!.content,
                          versions.find((v) => v.id === selectedVersions[1])!.content,
                        ).map((diff, index) => (
                          <div key={index} className="text-sm font-mono">
                            {diff.type === "added" && (
                              <div className="bg-green-50 border-l-4 border-green-500 p-2">
                                <span className="text-green-600">+ {diff.new}</span>
                              </div>
                            )}
                            {diff.type === "removed" && (
                              <div className="bg-red-50 border-l-4 border-red-500 p-2">
                                <span className="text-red-600">- {diff.old}</span>
                              </div>
                            )}
                            {diff.type === "modified" && (
                              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-2">
                                <div className="text-red-600">- {diff.old}</div>
                                <div className="text-green-600">+ {diff.new}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Diff className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Select two versions to compare</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Version Control Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Auto-save Interval</label>
                    <select className="w-full p-2 border rounded">
                      <option value="5">Every 5 minutes</option>
                      <option value="10">Every 10 minutes</option>
                      <option value="30">Every 30 minutes</option>
                      <option value="0">Disabled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Maximum Versions to Keep</label>
                    <Input type="number" defaultValue="50" min="1" max="100" />
                  </div>

                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="auto-tag" defaultChecked />
                    <label htmlFor="auto-tag" className="text-sm">
                      Automatically tag published versions
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="backup" defaultChecked />
                    <label htmlFor="backup" className="text-sm">
                      Create backup before major changes
                    </label>
                  </div>

                  <Button>Save Settings</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

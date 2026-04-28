"use client"

import React, { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Upload,
  Trash2,
  Folder,
  File,
  Video,
  FileText,
  Archive,
  Search,
  Grid,
  List,
  SortAsc,
  SortDesc,
  MoreHorizontal,
  Share,
  Star,
  ImageIcon,
} from "lucide-react"

interface FileItem {
  id: string
  name: string
  type: "folder" | "image" | "video" | "document" | "archive" | "other"
  size: number
  modified: Date
  owner: string
  shared: boolean
  starred: boolean
  path: string
  thumbnail?: string
}

export default function FileManagementSystem() {
  const [files, setFiles] = useState<FileItem[]>([
    {
      id: "1",
      name: "Course Materials",
      type: "folder",
      size: 0,
      modified: new Date("2024-01-15"),
      owner: "John Doe",
      shared: true,
      starred: false,
      path: "/course-materials",
    },
    {
      id: "2",
      name: "intro-video.mp4",
      type: "video",
      size: 52428800, // 50MB
      modified: new Date("2024-01-14"),
      owner: "John Doe",
      shared: false,
      starred: true,
      path: "/course-materials/intro-video.mp4",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "3",
      name: "lesson-notes.pdf",
      type: "document",
      size: 2097152, // 2MB
      modified: new Date("2024-01-13"),
      owner: "Jane Smith",
      shared: true,
      starred: false,
      path: "/course-materials/lesson-notes.pdf",
    },
    {
      id: "4",
      name: "code-examples.zip",
      type: "archive",
      size: 10485760, // 10MB
      modified: new Date("2024-01-12"),
      owner: "John Doe",
      shared: false,
      starred: false,
      path: "/course-materials/code-examples.zip",
    },
  ])

  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"name" | "modified" | "size">("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPath, setCurrentPath] = useState("/")
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({})

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: FileItem["type"]) => {
    switch (type) {
      case "folder":
        return <Folder className="h-5 w-5 text-blue-500" />
      case "image":
        return <ImageIcon className="h-5 w-5 text-green-500" />
      case "video":
        return <Video className="h-5 w-5 text-purple-500" />
      case "document":
        return <FileText className="h-5 w-5 text-red-500" />
      case "archive":
        return <Archive className="h-5 w-5 text-orange-500" />
      default:
        return <File className="h-5 w-5 text-gray-500" />
    }
  }

  const filteredFiles = files
    .filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()) && file.path.startsWith(currentPath))
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name)
          break
        case "modified":
          comparison = a.modified.getTime() - b.modified.getTime()
          break
        case "size":
          comparison = a.size - b.size
          break
      }
      return sortOrder === "asc" ? comparison : -comparison
    })

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files
      if (!files) return

      Array.from(files).forEach((file, index) => {
        const fileId = `upload-${Date.now()}-${index}`

        // Simulate upload progress
        let progress = 0
        const interval = setInterval(() => {
          progress += Math.random() * 30
          if (progress >= 100) {
            progress = 100
            clearInterval(interval)

            // Add file to list after upload completes
            const newFile: FileItem = {
              id: fileId,
              name: file.name,
              type: file.type.startsWith("image/")
                ? "image"
                : file.type.startsWith("video/")
                  ? "video"
                  : file.type.includes("pdf")
                    ? "document"
                    : "other",
              size: file.size,
              modified: new Date(),
              owner: "Current User",
              shared: false,
              starred: false,
              path: currentPath + file.name,
            }

            setFiles((prev) => [...prev, newFile])
            setUploadProgress((prev) => {
              const newProgress = { ...prev }
              delete newProgress[fileId]
              return newProgress
            })
          } else {
            setUploadProgress((prev) => ({ ...prev, [fileId]: progress }))
          }
        }, 200)
      })
    },
    [currentPath],
  )

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles((prev) => (prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]))
  }

  const deleteSelectedFiles = () => {
    setFiles((prev) => prev.filter((file) => !selectedFiles.includes(file.id)))
    setSelectedFiles([])
  }

  const toggleStarred = (fileId: string) => {
    setFiles((prev) => prev.map((file) => (file.id === fileId ? { ...file, starred: !file.starred } : file)))
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Folder className="h-5 w-5" />
              File Management System
            </CardTitle>
            <div className="flex items-center gap-2">
              <input type="file" multiple onChange={handleFileUpload} className="hidden" id="file-upload" />
              <label htmlFor="file-upload">
                <Button asChild>
                  <span className="cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </span>
                </Button>
              </label>
              {selectedFiles.length > 0 && (
                <Button variant="destructive" onClick={deleteSelectedFiles}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete ({selectedFiles.length})
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Upload Progress */}
          {Object.keys(uploadProgress).length > 0 && (
            <div className="mb-4 space-y-2">
              {Object.entries(uploadProgress).map(([fileId, progress]) => (
                <div key={fileId} className="bg-gray-100 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Uploading...</span>
                    <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1 border rounded text-sm"
              >
                <option value="name">Name</option>
                <option value="modified">Modified</option>
                <option value="size">Size</option>
              </select>

              <Button variant="outline" size="sm" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
                {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
            <Button variant="ghost" size="sm" onClick={() => setCurrentPath("/")}>
              Home
            </Button>
            {currentPath
              .split("/")
              .filter(Boolean)
              .map((segment, index, array) => (
                <React.Fragment key={index}>
                  <span>/</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPath("/" + array.slice(0, index + 1).join("/") + "/")}
                  >
                    {segment}
                  </Button>
                </React.Fragment>
              ))}
          </div>

          {/* File Grid/List */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredFiles.map((file) => (
                <Card
                  key={file.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedFiles.includes(file.id) ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => toggleFileSelection(file.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center space-y-2">
                      {file.thumbnail ? (
                        <img
                          src={file.thumbnail || "/placeholder.svg"}
                          alt={file.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <div className="w-16 h-16 flex items-center justify-center">{getFileIcon(file.type)}</div>
                      )}

                      <div className="text-center">
                        <p className="text-sm font-medium truncate w-full" title={file.name}>
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                      </div>

                      <div className="flex items-center gap-1">
                        {file.starred && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
                        {file.shared && <Share className="h-3 w-3 text-blue-500" />}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleStarred(file.id)
                          }}
                        >
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className={`flex items-center gap-4 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 ${
                    selectedFiles.includes(file.id) ? "bg-blue-50 border-blue-200" : ""
                  }`}
                  onClick={() => toggleFileSelection(file.id)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    {getFileIcon(file.type)}
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        Modified {file.modified.toLocaleDateString()} by {file.owner}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">{formatFileSize(file.size)}</span>
                    <div className="flex items-center gap-1">
                      {file.starred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                      {file.shared && <Share className="h-4 w-4 text-blue-500" />}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleStarred(file.id)
                      }}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredFiles.length === 0 && (
            <div className="text-center py-12">
              <Folder className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No files found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

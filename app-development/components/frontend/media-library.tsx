"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Upload,
  Trash2,
  Eye,
  ImageIcon,
  Video,
  Music,
  FileText,
  Folder,
  Search,
  Grid,
  List,
  Play,
  Pause,
  MoreHorizontal,
  Star,
} from "lucide-react"

interface MediaItem {
  id: string
  name: string
  type: "image" | "video" | "audio" | "document"
  url: string
  thumbnail: string
  size: number
  dimensions?: { width: number; height: number }
  duration?: number
  uploadDate: Date
  tags: string[]
  description: string
  starred: boolean
  folder: string
}

export default function MediaLibrary() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    {
      id: "1",
      name: "course-hero-image.jpg",
      type: "image",
      url: "/placeholder.svg?height=400&width=600",
      thumbnail: "/placeholder.svg?height=200&width=300",
      size: 1024000,
      dimensions: { width: 1920, height: 1080 },
      uploadDate: new Date("2024-01-15"),
      tags: ["hero", "course", "banner"],
      description: "Main hero image for the course landing page",
      starred: true,
      folder: "Course Assets",
    },
    {
      id: "2",
      name: "intro-video.mp4",
      type: "video",
      url: "/placeholder.svg?height=400&width=600",
      thumbnail: "/placeholder.svg?height=200&width=300",
      size: 52428800,
      dimensions: { width: 1920, height: 1080 },
      duration: 180,
      uploadDate: new Date("2024-01-14"),
      tags: ["intro", "video", "welcome"],
      description: "Course introduction video",
      starred: false,
      folder: "Videos",
    },
    {
      id: "3",
      name: "background-music.mp3",
      type: "audio",
      url: "/placeholder.svg?height=100&width=100",
      thumbnail: "/placeholder.svg?height=100&width=100",
      size: 5242880,
      duration: 240,
      uploadDate: new Date("2024-01-13"),
      tags: ["music", "background", "ambient"],
      description: "Background music for video content",
      starred: false,
      folder: "Audio",
    },
  ])

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filterType, setFilterType] = useState<"all" | "image" | "video" | "audio" | "document">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [playingAudio, setPlayingAudio] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getMediaIcon = (type: MediaItem["type"]) => {
    switch (type) {
      case "image":
        return <Image className="h-5 w-5 text-green-500" />
      case "video":
        return <Video className="h-5 w-5 text-purple-500" />
      case "audio":
        return <Music className="h-5 w-5 text-blue-500" />
      case "document":
        return <FileText className="h-5 w-5 text-red-500" />
    }
  }

  const filteredItems = mediaItems.filter((item) => {
    const matchesType = filterType === "all" || item.type === filterType
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesType && matchesSearch
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const newItem: MediaItem = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.type.startsWith("image/")
          ? "image"
          : file.type.startsWith("video/")
            ? "video"
            : file.type.startsWith("audio/")
              ? "audio"
              : "document",
        url: URL.createObjectURL(file),
        thumbnail: URL.createObjectURL(file),
        size: file.size,
        uploadDate: new Date(),
        tags: [],
        description: "",
        starred: false,
        folder: "Uploads",
      }
      setMediaItems((prev) => [...prev, newItem])
    })
  }

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const deleteSelectedItems = () => {
    setMediaItems((prev) => prev.filter((item) => !selectedItems.includes(item.id)))
    setSelectedItems([])
  }

  const toggleStarred = (itemId: string) => {
    setMediaItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, starred: !item.starred } : item)))
  }

  const openPreview = (item: MediaItem) => {
    setSelectedItem(item)
    setIsPreviewOpen(true)
  }

  const toggleAudioPlayback = (itemId: string) => {
    setPlayingAudio(playingAudio === itemId ? null : itemId)
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Media Library
            </CardTitle>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Media
              </Button>
              {selectedItems.length > 0 && (
                <Button variant="destructive" onClick={deleteSelectedItems}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete ({selectedItems.length})
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="library" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="library">Library</TabsTrigger>
              <TabsTrigger value="folders">Folders</TabsTrigger>
              <TabsTrigger value="starred">Starred</TabsTrigger>
            </TabsList>

            <TabsContent value="library" className="space-y-4">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search media..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as any)}
                    className="px-3 py-2 border rounded text-sm"
                  >
                    <option value="all">All Media</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="audio">Audio</option>
                    <option value="document">Documents</option>
                  </select>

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
                </div>
              </div>

              {/* Media Grid/List */}
              {viewMode === "grid" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredItems.map((item) => (
                    <Card
                      key={item.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedItems.includes(item.id) ? "ring-2 ring-blue-500" : ""
                      }`}
                      onClick={() => toggleItemSelection(item.id)}
                    >
                      <CardContent className="p-3">
                        <div className="space-y-2">
                          {/* Thumbnail */}
                          <div className="relative aspect-video bg-gray-100 rounded overflow-hidden">
                            <img
                              src={item.thumbnail || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />

                            {/* Overlay Icons */}
                            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all flex items-center justify-center">
                              <div className="opacity-0 hover:opacity-100 transition-opacity flex gap-2">
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    openPreview(item)
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {item.type === "audio" && (
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      toggleAudioPlayback(item.id)
                                    }}
                                  >
                                    {playingAudio === item.id ? (
                                      <Pause className="h-4 w-4" />
                                    ) : (
                                      <Play className="h-4 w-4" />
                                    )}
                                  </Button>
                                )}
                              </div>
                            </div>

                            {/* Type Badge */}
                            <div className="absolute top-2 left-2">{getMediaIcon(item.type)}</div>

                            {/* Duration Badge */}
                            {item.duration && (
                              <Badge className="absolute bottom-2 right-2 text-xs">
                                {formatDuration(item.duration)}
                              </Badge>
                            )}
                          </div>

                          {/* Info */}
                          <div>
                            <p className="text-sm font-medium truncate" title={item.name}>
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(item.size)}
                              {item.dimensions && ` • ${item.dimensions.width}×${item.dimensions.height}`}
                            </p>
                          </div>

                          {/* Tags */}
                          {item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {item.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              {item.tags.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{item.tags.length - 2}
                                </Badge>
                              )}
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex items-center justify-between">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleStarred(item.id)
                              }}
                            >
                              <Star className={`h-4 w-4 ${item.starred ? "text-yellow-500 fill-current" : ""}`} />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-4 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 ${
                        selectedItems.includes(item.id) ? "bg-blue-50 border-blue-200" : ""
                      }`}
                      onClick={() => toggleItemSelection(item.id)}
                    >
                      <img
                        src={item.thumbnail || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {getMediaIcon(item.type)}
                          <p className="font-medium">{item.name}</p>
                          {item.starred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                        </div>
                        <p className="text-sm text-gray-500">
                          {formatFileSize(item.size)} • {item.uploadDate.toLocaleDateString()}
                          {item.duration && ` • ${formatDuration(item.duration)}`}
                        </p>
                        {item.tags.length > 0 && (
                          <div className="flex gap-1 mt-1">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            openPreview(item)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {filteredItems.length === 0 && (
                <div className="text-center py-12">
                  <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No media files found</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="folders">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {["Course Assets", "Videos", "Audio", "Documents", "Uploads"].map((folder) => (
                  <Card key={folder} className="cursor-pointer hover:shadow-md">
                    <CardContent className="p-4 text-center">
                      <Folder className="h-12 w-12 text-blue-500 mx-auto mb-2" />
                      <p className="font-medium">{folder}</p>
                      <p className="text-sm text-gray-500">
                        {mediaItems.filter((item) => item.folder === folder).length} items
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="starred">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {mediaItems
                  .filter((item) => item.starred)
                  .map((item) => (
                    <Card key={item.id} className="cursor-pointer hover:shadow-md">
                      <CardContent className="p-3">
                        <div className="space-y-2">
                          <div className="relative aspect-video bg-gray-100 rounded overflow-hidden">
                            <img
                              src={item.thumbnail || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                            <Star className="absolute top-2 right-2 h-4 w-4 text-yellow-500 fill-current" />
                          </div>
                          <p className="text-sm font-medium truncate">{item.name}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Preview Modal */}
      {isPreviewOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedItem.name}</CardTitle>
                <Button variant="ghost" onClick={() => setIsPreviewOpen(false)}>
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedItem.type === "image" && (
                  <img
                    src={selectedItem.url || "/placeholder.svg"}
                    alt={selectedItem.name}
                    className="w-full max-h-96 object-contain rounded"
                  />
                )}
                {selectedItem.type === "video" && (
                  <video src={selectedItem.url} controls className="w-full max-h-96 rounded" />
                )}
                {selectedItem.type === "audio" && <audio src={selectedItem.url} controls className="w-full" />}

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">File Size:</p>
                    <p className="text-gray-600">{formatFileSize(selectedItem.size)}</p>
                  </div>
                  {selectedItem.dimensions && (
                    <div>
                      <p className="font-medium">Dimensions:</p>
                      <p className="text-gray-600">
                        {selectedItem.dimensions.width} × {selectedItem.dimensions.height}
                      </p>
                    </div>
                  )}
                  {selectedItem.duration && (
                    <div>
                      <p className="font-medium">Duration:</p>
                      <p className="text-gray-600">{formatDuration(selectedItem.duration)}</p>
                    </div>
                  )}
                  <div>
                    <p className="font-medium">Upload Date:</p>
                    <p className="text-gray-600">{selectedItem.uploadDate.toLocaleDateString()}</p>
                  </div>
                </div>

                {selectedItem.description && (
                  <div>
                    <p className="font-medium">Description:</p>
                    <p className="text-gray-600">{selectedItem.description}</p>
                  </div>
                )}

                {selectedItem.tags.length > 0 && (
                  <div>
                    <p className="font-medium mb-2">Tags:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

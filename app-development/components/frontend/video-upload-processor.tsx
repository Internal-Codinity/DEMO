"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Upload,
  Video,
  Play,
  RotateCcw,
  Volume2,
  Download,
  FileVideo,
  Clock,
  HardDrive,
  Zap,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react"

interface VideoFile {
  id: string
  name: string
  size: number
  duration: number
  format: string
  resolution: string
  bitrate: number
  file: File
  thumbnail: string
  uploadProgress: number
  processingProgress: number
  status: "uploading" | "processing" | "completed" | "error"
  error?: string
}

interface ProcessingOptions {
  quality: "720p" | "1080p" | "4K"
  format: "mp4" | "webm" | "mov"
  compression: "low" | "medium" | "high"
  generateThumbnails: boolean
  generateSubtitles: boolean
  generateChapters: boolean
}

export default function VideoUploadProcessor() {
  const [videos, setVideos] = useState<VideoFile[]>([])
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [processingOptions, setProcessingOptions] = useState<ProcessingOptions>({
    quality: "1080p",
    format: "mp4",
    compression: "medium",
    generateThumbnails: true,
    generateSubtitles: false,
    generateChapters: false,
  })
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((files: FileList) => {
    Array.from(files).forEach((file) => {
      if (file.type.startsWith("video/")) {
        const videoId = Date.now().toString() + Math.random().toString(36).substr(2, 9)

        // Create video element to get metadata
        const video = document.createElement("video")
        video.preload = "metadata"

        video.onloadedmetadata = () => {
          const newVideo: VideoFile = {
            id: videoId,
            name: file.name,
            size: file.size,
            duration: video.duration,
            format: file.type.split("/")[1],
            resolution: `${video.videoWidth}x${video.videoHeight}`,
            bitrate: 0, // Would be calculated from file
            file,
            thumbnail: "",
            uploadProgress: 0,
            processingProgress: 0,
            status: "uploading",
          }

          // Generate thumbnail
          const canvas = document.createElement("canvas")
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          const ctx = canvas.getContext("2d")
          ctx?.drawImage(video, 0, 0)
          newVideo.thumbnail = canvas.toDataURL()

          setVideos((prev) => [...prev, newVideo])

          // Simulate upload
          simulateUpload(videoId)
        }

        video.src = URL.createObjectURL(file)
      }
    })
  }, [])

  const simulateUpload = async (videoId: string) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setVideos((prev) => prev.map((video) => (video.id === videoId ? { ...video, uploadProgress: progress } : video)))
    }

    // Start processing
    setVideos((prev) => prev.map((video) => (video.id === videoId ? { ...video, status: "processing" } : video)))

    // Simulate processing
    for (let progress = 0; progress <= 100; progress += 5) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setVideos((prev) =>
        prev.map((video) => (video.id === videoId ? { ...video, processingProgress: progress } : video)),
      )
    }

    // Complete
    setVideos((prev) => prev.map((video) => (video.id === videoId ? { ...video, status: "completed" } : video)))
  }

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      handleFileSelect(e.dataTransfer.files)
    },
    [handleFileSelect],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const removeVideo = (videoId: string) => {
    setVideos((prev) => prev.filter((video) => video.id !== videoId))
    if (selectedVideo === videoId) {
      setSelectedVideo(null)
    }
  }

  const retryProcessing = (videoId: string) => {
    setVideos((prev) =>
      prev.map((video) =>
        video.id === videoId ? { ...video, status: "processing", processingProgress: 0, error: undefined } : video,
      ),
    )
    simulateUpload(videoId)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const selectedVideoData = videos.find((v) => v.id === selectedVideo)

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Sidebar - Video List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Video Upload Studio</h2>

          {/* Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
              isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400"
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600 mb-1">Drop videos here or click to browse</p>
            <p className="text-xs text-gray-500">Supports MP4, MOV, AVI, WebM</p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="video/*"
            onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
            className="hidden"
          />
        </div>

        {/* Video List */}
        <div className="flex-1 overflow-y-auto">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                selectedVideo === video.id ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
              }`}
              onClick={() => setSelectedVideo(video.id)}
            >
              <div className="flex items-start gap-3">
                <div className="w-16 h-12 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                  {video.thumbnail ? (
                    <img src={video.thumbnail || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Video className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate">{video.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      variant={
                        video.status === "completed"
                          ? "default"
                          : video.status === "error"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {video.status}
                    </Badge>
                    <span className="text-xs text-gray-500">{formatFileSize(video.size)}</span>
                  </div>

                  {video.status === "uploading" && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Uploading</span>
                        <span>{video.uploadProgress}%</span>
                      </div>
                      <Progress value={video.uploadProgress} className="h-1" />
                    </div>
                  )}

                  {video.status === "processing" && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Processing</span>
                        <span>{video.processingProgress}%</span>
                      </div>
                      <Progress value={video.processingProgress} className="h-1" />
                    </div>
                  )}

                  {video.status === "error" && (
                    <div className="mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-red-500" />
                      <span className="text-xs text-red-600">{video.error || "Processing failed"}</span>
                    </div>
                  )}
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeVideo(video.id)
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}

          {videos.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <FileVideo className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No videos uploaded yet</p>
              <p className="text-sm">Upload your first video to get started</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedVideoData ? (
          <>
            {/* Video Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold">{selectedVideoData.name}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatDuration(selectedVideoData.duration)}
                    </span>
                    <span className="flex items-center gap-1">
                      <HardDrive className="w-4 h-4" />
                      {formatFileSize(selectedVideoData.size)}
                    </span>
                    <span>{selectedVideoData.resolution}</span>
                    <span>{selectedVideoData.format.toUpperCase()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      selectedVideoData.status === "completed"
                        ? "default"
                        : selectedVideoData.status === "error"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {selectedVideoData.status}
                  </Badge>
                  {selectedVideoData.status === "error" && (
                    <Button size="sm" onClick={() => retryProcessing(selectedVideoData.id)}>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Retry
                    </Button>
                  )}
                  {selectedVideoData.status === "completed" && (
                    <Button size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Video Content */}
            <div className="flex-1 p-6">
              <Tabs defaultValue="preview" className="h-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="processing">Processing</TabsTrigger>
                  <TabsTrigger value="metadata">Metadata</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                </TabsList>

                <TabsContent value="preview" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <Card>
                        <CardContent className="p-0">
                          <div className="aspect-video bg-black rounded-lg overflow-hidden">
                            {selectedVideoData.thumbnail ? (
                              <div className="relative w-full h-full">
                                <img
                                  src={selectedVideoData.thumbnail || "/placeholder.svg"}
                                  alt="Video thumbnail"
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <Button size="lg" className="rounded-full w-16 h-16">
                                    <Play className="w-8 h-8" />
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Video className="w-16 h-16 text-gray-400" />
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Video Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Duration</span>
                            <span className="text-sm font-medium">{formatDuration(selectedVideoData.duration)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Size</span>
                            <span className="text-sm font-medium">{formatFileSize(selectedVideoData.size)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Resolution</span>
                            <span className="text-sm font-medium">{selectedVideoData.resolution}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Format</span>
                            <span className="text-sm font-medium">{selectedVideoData.format.toUpperCase()}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Processing Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                          {selectedVideoData.status === "uploading" && (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Upload Progress</span>
                                <span>{selectedVideoData.uploadProgress}%</span>
                              </div>
                              <Progress value={selectedVideoData.uploadProgress} />
                            </div>
                          )}

                          {selectedVideoData.status === "processing" && (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Processing</span>
                                <span>{selectedVideoData.processingProgress}%</span>
                              </div>
                              <Progress value={selectedVideoData.processingProgress} />
                            </div>
                          )}

                          {selectedVideoData.status === "completed" && (
                            <div className="flex items-center gap-2 text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm">Processing completed</span>
                            </div>
                          )}

                          {selectedVideoData.status === "error" && (
                            <div className="flex items-center gap-2 text-red-600">
                              <AlertCircle className="w-4 h-4" />
                              <span className="text-sm">{selectedVideoData.error || "Processing failed"}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="processing" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Processing Options</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="quality">Output Quality</Label>
                          <select
                            id="quality"
                            value={processingOptions.quality}
                            onChange={(e) =>
                              setProcessingOptions((prev) => ({
                                ...prev,
                                quality: e.target.value as ProcessingOptions["quality"],
                              }))
                            }
                            className="w-full mt-1 p-2 border rounded"
                          >
                            <option value="720p">720p HD</option>
                            <option value="1080p">1080p Full HD</option>
                            <option value="4K">4K Ultra HD</option>
                          </select>
                        </div>

                        <div>
                          <Label htmlFor="format">Output Format</Label>
                          <select
                            id="format"
                            value={processingOptions.format}
                            onChange={(e) =>
                              setProcessingOptions((prev) => ({
                                ...prev,
                                format: e.target.value as ProcessingOptions["format"],
                              }))
                            }
                            className="w-full mt-1 p-2 border rounded"
                          >
                            <option value="mp4">MP4</option>
                            <option value="webm">WebM</option>
                            <option value="mov">MOV</option>
                          </select>
                        </div>

                        <div>
                          <Label htmlFor="compression">Compression Level</Label>
                          <select
                            id="compression"
                            value={processingOptions.compression}
                            onChange={(e) =>
                              setProcessingOptions((prev) => ({
                                ...prev,
                                compression: e.target.value as ProcessingOptions["compression"],
                              }))
                            }
                            className="w-full mt-1 p-2 border rounded"
                          >
                            <option value="low">Low (Best Quality)</option>
                            <option value="medium">Medium (Balanced)</option>
                            <option value="high">High (Smallest Size)</option>
                          </select>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="thumbnails">Generate Thumbnails</Label>
                            <input
                              id="thumbnails"
                              type="checkbox"
                              checked={processingOptions.generateThumbnails}
                              onChange={(e) =>
                                setProcessingOptions((prev) => ({
                                  ...prev,
                                  generateThumbnails: e.target.checked,
                                }))
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <Label htmlFor="subtitles">Auto-generate Subtitles</Label>
                            <input
                              id="subtitles"
                              type="checkbox"
                              checked={processingOptions.generateSubtitles}
                              onChange={(e) =>
                                setProcessingOptions((prev) => ({
                                  ...prev,
                                  generateSubtitles: e.target.checked,
                                }))
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <Label htmlFor="chapters">Auto-detect Chapters</Label>
                            <input
                              id="chapters"
                              type="checkbox"
                              checked={processingOptions.generateChapters}
                              onChange={(e) =>
                                setProcessingOptions((prev) => ({
                                  ...prev,
                                  generateChapters: e.target.checked,
                                }))
                              }
                            />
                          </div>
                        </div>

                        <Button className="w-full">
                          <Zap className="w-4 h-4 mr-2" />
                          Start Processing
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Processing Queue</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {videos
                            .filter((v) => v.status === "processing" || v.status === "uploading")
                            .map((video) => (
                              <div key={video.id} className="p-3 border rounded-lg">
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="w-8 h-6 bg-gray-200 rounded overflow-hidden">
                                    {video.thumbnail && (
                                      <img
                                        src={video.thumbnail || "/placeholder.svg"}
                                        alt=""
                                        className="w-full h-full object-cover"
                                      />
                                    )}
                                  </div>
                                  <span className="text-sm font-medium truncate">{video.name}</span>
                                </div>
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span>{video.status === "uploading" ? "Uploading" : "Processing"}</span>
                                    <span>
                                      {video.status === "uploading" ? video.uploadProgress : video.processingProgress}%
                                    </span>
                                  </div>
                                  <Progress
                                    value={
                                      video.status === "uploading" ? video.uploadProgress : video.processingProgress
                                    }
                                    className="h-1"
                                  />
                                </div>
                              </div>
                            ))}

                          {videos.filter((v) => v.status === "processing" || v.status === "uploading").length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                              <Zap className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                              <p className="text-sm">No videos processing</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="metadata" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Video Metadata</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" defaultValue={selectedVideoData.name} />
                          </div>

                          <div>
                            <Label htmlFor="description">Description</Label>
                            <textarea
                              id="description"
                              className="w-full p-2 border rounded"
                              rows={4}
                              placeholder="Enter video description..."
                            />
                          </div>

                          <div>
                            <Label htmlFor="tags">Tags</Label>
                            <Input id="tags" placeholder="Enter tags separated by commas" />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="category">Category</Label>
                            <select id="category" className="w-full p-2 border rounded">
                              <option>Education</option>
                              <option>Technology</option>
                              <option>Programming</option>
                              <option>Tutorial</option>
                            </select>
                          </div>

                          <div>
                            <Label htmlFor="language">Language</Label>
                            <select id="language" className="w-full p-2 border rounded">
                              <option>English</option>
                              <option>Spanish</option>
                              <option>French</option>
                              <option>German</option>
                            </select>
                          </div>

                          <div>
                            <Label htmlFor="visibility">Visibility</Label>
                            <select id="visibility" className="w-full p-2 border rounded">
                              <option>Public</option>
                              <option>Unlisted</option>
                              <option>Private</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <Button>Save Metadata</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="analytics" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                          <Play className="w-8 h-8 text-blue-600" />
                          <div>
                            <div className="text-2xl font-bold">0</div>
                            <div className="text-sm text-gray-600">Views</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                          <Clock className="w-8 h-8 text-green-600" />
                          <div>
                            <div className="text-2xl font-bold">0%</div>
                            <div className="text-sm text-gray-600">Completion Rate</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                          <Volume2 className="w-8 h-8 text-purple-600" />
                          <div>
                            <div className="text-2xl font-bold">0</div>
                            <div className="text-sm text-gray-600">Engagement</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </>
        ) : (
          /* No Video Selected */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileVideo className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-600 mb-2">No Video Selected</h2>
              <p className="text-gray-500">Upload a video or select one from the sidebar</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

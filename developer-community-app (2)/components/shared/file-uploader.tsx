"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { toast } from "@/components/ui/use-toast"
import { Upload, X, File, ImageIcon, Video, FileText, Check, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  accept?: string
  maxSize?: number // in MB
  maxFiles?: number
  onUpload?: (files: File[]) => void
  className?: string
}

interface UploadedFile {
  file: File
  id: string
  progress: number
  status: "uploading" | "completed" | "error"
  url?: string
}

export function FileUploader({ accept = "*/*", maxSize = 10, maxFiles = 5, onUpload, className }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) return ImageIcon
    if (file.type.startsWith("video/")) return Video
    if (file.type.includes("text") || file.type.includes("document")) return FileText
    return File
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const validateFile = (file: File) => {
    if (file.size > maxSize * 1024 * 1024) {
      toast({
        title: "File too large",
        description: `${file.name} is larger than ${maxSize}MB`,
        variant: "destructive",
      })
      return false
    }
    return true
  }

  const simulateUpload = async (uploadedFile: UploadedFile) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((resolve) => setTimeout(resolve, 100))
      setFiles((prev) => prev.map((f) => (f.id === uploadedFile.id ? { ...f, progress } : f)))
    }

    // Mark as completed
    setFiles((prev) =>
      prev.map((f) => (f.id === uploadedFile.id ? { ...f, status: "completed", url: URL.createObjectURL(f.file) } : f)),
    )

    toast({
      title: "Upload completed",
      description: `${uploadedFile.file.name} has been uploaded successfully`,
    })
  }

  const handleFiles = useCallback(
    (newFiles: FileList | File[]) => {
      const fileArray = Array.from(newFiles)

      if (files.length + fileArray.length > maxFiles) {
        toast({
          title: "Too many files",
          description: `You can only upload up to ${maxFiles} files`,
          variant: "destructive",
        })
        return
      }

      const validFiles = fileArray.filter(validateFile)

      const uploadedFiles: UploadedFile[] = validFiles.map((file) => ({
        file,
        id: Math.random().toString(36).substring(2, 9),
        progress: 0,
        status: "uploading",
      }))

      setFiles((prev) => [...prev, ...uploadedFiles])

      // Start upload simulation for each file
      uploadedFiles.forEach(simulateUpload)

      if (onUpload) {
        onUpload(validFiles)
      }
    },
    [files.length, maxFiles, onUpload],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const droppedFiles = e.dataTransfer.files
      handleFiles(droppedFiles)
    },
    [handleFiles],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        handleFiles(e.target.files)
      }
    },
    [handleFiles],
  )

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
    toast({
      title: "File removed",
      description: "File has been removed from upload queue",
    })
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={cn("space-y-4", className)}>
      <Card
        className={cn(
          "border-2 border-dashed transition-colors cursor-pointer",
          isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25",
          "hover:border-primary hover:bg-primary/5",
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
      >
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <Upload className={cn("h-12 w-12 mb-4", isDragging ? "text-primary" : "text-muted-foreground")} />
          <h3 className="text-lg font-medium mb-2">{isDragging ? "Drop files here" : "Upload files"}</h3>
          <p className="text-sm text-muted-foreground mb-4">Drag and drop files here, or click to select files</p>
          <div className="text-xs text-muted-foreground">
            <p>Maximum file size: {maxSize}MB</p>
            <p>Maximum files: {maxFiles}</p>
          </div>
          <Button variant="outline" className="mt-4" onClick={openFileDialog}>
            Select Files
          </Button>
        </CardContent>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={maxFiles > 1}
        onChange={handleFileSelect}
        className="hidden"
      />

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Uploaded Files ({files.length})</h4>
          {files.map((uploadedFile) => {
            const Icon = getFileIcon(uploadedFile.file)
            return (
              <Card key={uploadedFile.id} className="p-3">
                <div className="flex items-center gap-3">
                  <Icon className="h-8 w-8 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">{uploadedFile.file.name}</p>
                      <div className="flex items-center gap-2">
                        {uploadedFile.status === "completed" && <Check className="h-4 w-4 text-green-500" />}
                        {uploadedFile.status === "error" && <AlertCircle className="h-4 w-4 text-red-500" />}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeFile(uploadedFile.id)
                          }}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{formatFileSize(uploadedFile.file.size)}</p>
                    {uploadedFile.status === "uploading" && <Progress value={uploadedFile.progress} className="h-1" />}
                    {uploadedFile.status === "completed" && <p className="text-xs text-green-600">Upload completed</p>}
                    {uploadedFile.status === "error" && <p className="text-xs text-red-600">Upload failed</p>}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

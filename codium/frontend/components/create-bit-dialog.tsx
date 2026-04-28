"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { showNotification } from "@/lib/utils/notifications"
import { Code, ImageIcon, LinkIcon, FileText, Upload, X, Hash, Check, Loader2, Globe, Lock, Users } from "lucide-react"

interface CreateBitDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateBitDialog({ open, onOpenChange }: CreateBitDialogProps) {
  const [activeTab, setActiveTab] = useState("post")
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [tags, setTags] = useState("")
  const [link, setLink] = useState("")
  const [visibility, setVisibility] = useState("public")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [codeLanguage, setCodeLanguage] = useState("javascript")
  const [codeContent, setCodeContent] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const resetForm = () => {
    setTitle("")
    setContent("")
    setCategory("")
    setTags("")
    setLink("")
    setVisibility("public")
    setUploadedImages([])
    setUploadedFiles([])
    setCodeLanguage("javascript")
    setCodeContent("")
    setActiveTab("post")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      showNotification({
        title: "Bit Created",
        description: "Your bit has been published successfully!",
        type: "success",
      })

      setIsSubmitting(false)
      onOpenChange(false)
      resetForm()
    }, 1500)
  }

  const handleImageUpload = () => {
    // Simulate image upload
    if (imageInputRef.current) {
      imageInputRef.current.click()
    }
  }

  const handleFileUpload = () => {
    // Simulate file upload
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const simulateImageUpload = () => {
    setUploadedImages([
      ...uploadedImages,
      `/placeholder.svg?height=200&width=300&text=Image+${uploadedImages.length + 1}`,
    ])
  }

  const simulateFileUpload = () => {
    setUploadedFiles([...uploadedFiles, `File ${uploadedFiles.length + 1}.pdf`])
  }

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index))
  }

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create a New Bit</DialogTitle>
            <DialogDescription>
              Share your coding achievements, learnings, or experiences with the community.
            </DialogDescription>
          </DialogHeader>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="post" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span>Post</span>
              </TabsTrigger>
              <TabsTrigger value="code" className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                <span>Code</span>
              </TabsTrigger>
              <TabsTrigger value="link" className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4" />
                <span>Link</span>
              </TabsTrigger>
              <TabsTrigger value="media" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                <span>Media</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="post" className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="What did you accomplish?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="content">Description</Label>
                <Textarea
                  id="content"
                  placeholder="Share details about your achievement..."
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>
            </TabsContent>

            <TabsContent value="code" className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="code-title">Title</Label>
                <Input
                  id="code-title"
                  placeholder="Name your code snippet"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="code-language">Language</Label>
                  <Select value={codeLanguage} onValueChange={setCodeLanguage}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                      <SelectItem value="typescript">TypeScript</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="csharp">C#</SelectItem>
                      <SelectItem value="cpp">C++</SelectItem>
                      <SelectItem value="go">Go</SelectItem>
                      <SelectItem value="rust">Rust</SelectItem>
                      <SelectItem value="php">PHP</SelectItem>
                      <SelectItem value="ruby">Ruby</SelectItem>
                      <SelectItem value="swift">Swift</SelectItem>
                      <SelectItem value="kotlin">Kotlin</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="css">CSS</SelectItem>
                      <SelectItem value="sql">SQL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Textarea
                  id="code-content"
                  placeholder="Paste your code here..."
                  rows={8}
                  value={codeContent}
                  onChange={(e) => setCodeContent(e.target.value)}
                  className="font-mono text-sm"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="code-description">Description</Label>
                <Textarea
                  id="code-description"
                  placeholder="Explain what your code does..."
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </TabsContent>

            <TabsContent value="link" className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="link-title">Title</Label>
                <Input
                  id="link-title"
                  placeholder="Title for your shared link"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="link-url">URL</Label>
                <Input
                  id="link-url"
                  type="url"
                  placeholder="https://example.com"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="link-description">Description</Label>
                <Textarea
                  id="link-description"
                  placeholder="Why are you sharing this link? What's interesting about it?"
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </TabsContent>

            <TabsContent value="media" className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="media-title">Title</Label>
                <Input
                  id="media-title"
                  placeholder="Title for your media"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label>Images</Label>
                <div className="border rounded-md p-4">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Uploaded ${index + 1}`}
                          className="rounded-md w-full h-32 object-cover"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="h-6 w-6 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeImage(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <input
                    type="file"
                    ref={imageInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={simulateImageUpload}
                    multiple
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleImageUpload}
                    disabled={uploadedImages.length >= 4}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Images
                  </Button>
                  {uploadedImages.length >= 4 && (
                    <p className="text-xs text-muted-foreground mt-2 text-center">Maximum 4 images allowed</p>
                  )}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Files</Label>
                <div className="border rounded-md p-4">
                  <div className="space-y-2 mb-4">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-muted p-2 rounded-md">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span className="text-sm">{file}</span>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => removeFile(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <input type="file" ref={fileInputRef} className="hidden" onChange={simulateFileUpload} multiple />
                  <Button type="button" variant="outline" className="w-full" onClick={handleFileUpload}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </Button>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="media-description">Description</Label>
                <Textarea
                  id="media-description"
                  placeholder="Describe your media..."
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="course">Course Completion</SelectItem>
                  <SelectItem value="leetcode">LeetCode Problem</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
                  <SelectItem value="bug">Bug Fix</SelectItem>
                  <SelectItem value="article">Article/Blog</SelectItem>
                  <SelectItem value="event">Event/Conference</SelectItem>
                  <SelectItem value="certification">Certification</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="tags"
                  placeholder="javascript, react, web development"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="visibility">Visibility</Label>
              <Select value={visibility} onValueChange={setVisibility}>
                <SelectTrigger id="visibility">
                  <SelectValue placeholder="Select visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      <span>Public</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="followers">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>Followers Only</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="private">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      <span>Private</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Publish Bit
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

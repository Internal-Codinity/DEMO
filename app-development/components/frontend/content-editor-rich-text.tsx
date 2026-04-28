"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bold,
  Italic,
  Underline,
  ImageIcon,
  Video,
  Code,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Save,
  Undo,
  Redo,
  FileText,
  Download,
} from "lucide-react"

interface ContentBlock {
  id: string
  type: "text" | "heading" | "image" | "video" | "code" | "quote" | "list"
  content: string
  metadata?: any
}

export default function ContentEditorRichText() {
  const [content, setContent] = useState<ContentBlock[]>([
    { id: "1", type: "heading", content: "Welcome to the Rich Text Editor" },
    { id: "2", type: "text", content: "Start creating amazing content with our powerful editor..." },
  ])
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null)
  const [isPreview, setIsPreview] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "unsaved">("saved")
  const editorRef = useRef<HTMLDivElement>(null)

  const addBlock = (type: ContentBlock["type"]) => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type,
      content: type === "heading" ? "New Heading" : "New content...",
    }
    setContent([...content, newBlock])
  }

  const updateBlock = (id: string, newContent: string) => {
    setContent(content.map((block) => (block.id === id ? { ...block, content: newContent } : block)))
    setSaveStatus("unsaved")
    updateWordCount()
  }

  const deleteBlock = (id: string) => {
    setContent(content.filter((block) => block.id !== id))
  }

  const updateWordCount = useCallback(() => {
    const totalWords = content.reduce((count, block) => {
      return count + block.content.split(/\s+/).filter((word) => word.length > 0).length
    }, 0)
    setWordCount(totalWords)
  }, [content])

  const saveContent = async () => {
    setSaveStatus("saving")
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSaveStatus("saved")
  }

  const exportContent = () => {
    const exportData = {
      content,
      metadata: {
        wordCount,
        createdAt: new Date().toISOString(),
        version: "1.0",
      },
    }
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "content-export.json"
    a.click()
  }

  const formatText = (command: string) => {
    document.execCommand(command, false, undefined)
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Rich Text Content Editor
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={saveStatus === "saved" ? "default" : "secondary"}>
                {saveStatus === "saving" ? "Saving..." : saveStatus === "saved" ? "Saved" : "Unsaved"}
              </Badge>
              <Badge variant="outline">{wordCount} words</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="editor" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>

            <TabsContent value="editor" className="space-y-4">
              {/* Toolbar */}
              <div className="border rounded-lg p-3 bg-gray-50">
                <div className="flex flex-wrap gap-2">
                  {/* Text Formatting */}
                  <div className="flex gap-1 border-r pr-2">
                    <Button size="sm" variant="ghost" onClick={() => formatText("bold")}>
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("italic")}>
                      <Italic className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("underline")}>
                      <Underline className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Headings */}
                  <div className="flex gap-1 border-r pr-2">
                    <Button size="sm" variant="ghost" onClick={() => addBlock("heading")}>
                      <Heading1 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("formatBlock")}>
                      <Heading2 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("formatBlock")}>
                      <Heading3 className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Lists */}
                  <div className="flex gap-1 border-r pr-2">
                    <Button size="sm" variant="ghost" onClick={() => formatText("insertUnorderedList")}>
                      <List className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("insertOrderedList")}>
                      <ListOrdered className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => addBlock("quote")}>
                      <Quote className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Media */}
                  <div className="flex gap-1 border-r pr-2">
                    <Button size="sm" variant="ghost" onClick={() => addBlock("image")}>
                      <ImageIcon className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => addBlock("video")}>
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => addBlock("code")}>
                      <Code className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Alignment */}
                  <div className="flex gap-1 border-r pr-2">
                    <Button size="sm" variant="ghost" onClick={() => formatText("justifyLeft")}>
                      <AlignLeft className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("justifyCenter")}>
                      <AlignCenter className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("justifyRight")}>
                      <AlignRight className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => formatText("undo")}>
                      <Undo className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => formatText("redo")}>
                      <Redo className="h-4 w-4" />
                    </Button>
                    <Button size="sm" onClick={saveContent}>
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={exportContent}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content Blocks */}
              <div className="space-y-4 min-h-96 border rounded-lg p-4">
                {content.map((block) => (
                  <div
                    key={block.id}
                    className={`group relative border rounded p-3 ${
                      selectedBlock === block.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
                    }`}
                    onClick={() => setSelectedBlock(block.id)}
                  >
                    {block.type === "heading" && (
                      <Input
                        value={block.content}
                        onChange={(e) => updateBlock(block.id, e.target.value)}
                        className="text-2xl font-bold border-none p-0 focus:ring-0"
                        placeholder="Enter heading..."
                      />
                    )}
                    {block.type === "text" && (
                      <Textarea
                        value={block.content}
                        onChange={(e) => updateBlock(block.id, e.target.value)}
                        className="border-none p-0 resize-none focus:ring-0"
                        placeholder="Start writing..."
                        rows={3}
                      />
                    )}
                    {block.type === "quote" && (
                      <div className="border-l-4 border-gray-400 pl-4">
                        <Textarea
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, e.target.value)}
                          className="border-none p-0 italic focus:ring-0"
                          placeholder="Enter quote..."
                        />
                      </div>
                    )}
                    {block.type === "code" && (
                      <div className="bg-gray-900 rounded p-3">
                        <Textarea
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, e.target.value)}
                          className="bg-transparent text-green-400 font-mono border-none p-0 focus:ring-0"
                          placeholder="Enter code..."
                        />
                      </div>
                    )}

                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
                      onClick={() => deleteBlock(block.id)}
                    >
                      ×
                    </Button>
                  </div>
                ))}

                <Button variant="dashed" className="w-full h-12 border-dashed" onClick={() => addBlock("text")}>
                  + Add Content Block
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="space-y-4">
              <div className="prose max-w-none">
                {content.map((block) => (
                  <div key={block.id}>
                    {block.type === "heading" && <h1 className="text-3xl font-bold">{block.content}</h1>}
                    {block.type === "text" && <p className="text-gray-700">{block.content}</p>}
                    {block.type === "quote" && (
                      <blockquote className="border-l-4 border-gray-400 pl-4 italic">{block.content}</blockquote>
                    )}
                    {block.type === "code" && (
                      <pre className="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
                        <code>{block.content}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

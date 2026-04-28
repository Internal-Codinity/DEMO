"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Quote,
  Code,
  ImageIcon,
  Eye,
  Edit,
  Heading1,
  Heading2,
  Heading3,
} from "lucide-react"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  height?: string
  showPreview?: boolean
}

export function MarkdownEditor({
  value,
  onChange,
  placeholder = "Write your content in Markdown...",
  height = "400px",
  showPreview = true,
}: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertText = (before: string, after = "", placeholder = "") => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const textToInsert = selectedText || placeholder

    const newText = value.substring(0, start) + before + textToInsert + after + value.substring(end)
    onChange(newText)

    // Set cursor position
    setTimeout(() => {
      const newCursorPos = start + before.length + textToInsert.length + after.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
      textarea.focus()
    }, 0)
  }

  const insertAtCursor = (text: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const newText = value.substring(0, start) + text + value.substring(start)
    onChange(newText)

    setTimeout(() => {
      textarea.setSelectionRange(start + text.length, start + text.length)
      textarea.focus()
    }, 0)
  }

  const formatBold = () => insertText("**", "**", "bold text")
  const formatItalic = () => insertText("*", "*", "italic text")
  const formatCode = () => insertText("`", "`", "code")
  const formatLink = () => insertText("[", "](url)", "link text")
  const formatImage = () => insertText("![", "](image-url)", "alt text")
  const formatQuote = () => insertText("> ", "", "quote")
  const formatList = () => insertText("- ", "", "list item")
  const formatOrderedList = () => insertText("1. ", "", "list item")
  const formatH1 = () => insertText("# ", "", "Heading 1")
  const formatH2 = () => insertText("## ", "", "Heading 2")
  const formatH3 = () => insertText("### ", "", "Heading 3")

  const insertTable = () => {
    const table = `
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | Data     |
| Row 2    | Data     | Data     |
`
    insertAtCursor(table)
  }

  const insertCodeBlock = () => {
    insertText("```\n", "\n```", "code block")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Handle keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case "b":
          e.preventDefault()
          formatBold()
          break
        case "i":
          e.preventDefault()
          formatItalic()
          break
        case "k":
          e.preventDefault()
          formatLink()
          break
        case "`":
          e.preventDefault()
          formatCode()
          break
      }
    }

    // Handle tab for indentation
    if (e.key === "Tab") {
      e.preventDefault()
      insertAtCursor("  ")
    }
  }

  const renderPreview = (markdown: string) => {
    // Simple markdown to HTML conversion for preview
    // In a real app, you'd use a proper markdown parser like marked or remark
    const html = markdown
      .replace(/^### (.*$)/gim, "<h3>$1</h3>")
      .replace(/^## (.*$)/gim, "<h2>$1</h2>")
      .replace(/^# (.*$)/gim, "<h1>$1</h1>")
      .replace(/\*\*(.*)\*\*/gim, "<strong>$1</strong>")
      .replace(/\*(.*)\*/gim, "<em>$1</em>")
      .replace(/`(.*)`/gim, "<code>$1</code>")
      .replace(/\[([^\]]+)\]$$([^)]+)$$/gim, '<a href="$2">$1</a>')
      .replace(/!\[([^\]]*)\]$$([^)]+)$$/gim, '<img alt="$1" src="$2" />')
      .replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>")
      .replace(/^- (.*$)/gim, "<li>$1</li>")
      .replace(/^\d+\. (.*$)/gim, "<li>$1</li>")
      .replace(/\n/gim, "<br>")

    return html
  }

  const toolbarButtons = [
    { icon: Bold, action: formatBold, tooltip: "Bold (Ctrl+B)" },
    { icon: Italic, action: formatItalic, tooltip: "Italic (Ctrl+I)" },
    { icon: Code, action: formatCode, tooltip: "Inline Code (Ctrl+`)" },
    { icon: Link, action: formatLink, tooltip: "Link (Ctrl+K)" },
    { icon: ImageIcon, action: formatImage, tooltip: "Image" },
    { icon: Quote, action: formatQuote, tooltip: "Quote" },
    { icon: List, action: formatList, tooltip: "Bullet List" },
    { icon: ListOrdered, action: formatOrderedList, tooltip: "Numbered List" },
    { icon: Heading1, action: formatH1, tooltip: "Heading 1" },
    { icon: Heading2, action: formatH2, tooltip: "Heading 2" },
    { icon: Heading3, action: formatH3, tooltip: "Heading 3" },
  ]

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Markdown Editor</CardTitle>
          {showPreview && (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "edit" | "preview")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="edit" className="flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Edit
                </TabsTrigger>
                <TabsTrigger value="preview" className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Preview
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {showPreview ? (
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "edit" | "preview")}>
            <TabsContent value="edit" className="mt-0">
              <div className="space-y-3">
                {/* Toolbar */}
                <div className="flex flex-wrap gap-1 p-2 border rounded-md bg-muted/30">
                  {toolbarButtons.map((button, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={button.action}
                      title={button.tooltip}
                      className="h-8 w-8 p-0"
                    >
                      <button.icon className="h-4 w-4" />
                    </Button>
                  ))}
                  <div className="border-l mx-2" />
                  <Button variant="ghost" size="sm" onClick={insertCodeBlock} title="Code Block" className="h-8 px-2">
                    Code Block
                  </Button>
                  <Button variant="ghost" size="sm" onClick={insertTable} title="Table" className="h-8 px-2">
                    Table
                  </Button>
                </div>

                {/* Editor */}
                <Textarea
                  ref={textareaRef}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  className="font-mono resize-none"
                  style={{ height }}
                />

                {/* Help text */}
                <div className="text-xs text-muted-foreground">
                  <p>
                    <strong>Shortcuts:</strong> Ctrl+B (bold), Ctrl+I (italic), Ctrl+K (link), Ctrl+` (code), Tab
                    (indent)
                  </p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="preview" className="mt-0">
              <div
                className="prose prose-sm max-w-none p-4 border rounded-md bg-muted/10"
                style={{ minHeight: height }}
                dangerouslySetInnerHTML={{ __html: renderPreview(value) }}
              />
            </TabsContent>
          </Tabs>
        ) : (
          <div className="space-y-3">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-1 p-2 border rounded-md bg-muted/30">
              {toolbarButtons.map((button, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={button.action}
                  title={button.tooltip}
                  className="h-8 w-8 p-0"
                >
                  <button.icon className="h-4 w-4" />
                </Button>
              ))}
            </div>

            {/* Editor */}
            <Textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="font-mono resize-none"
              style={{ height }}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

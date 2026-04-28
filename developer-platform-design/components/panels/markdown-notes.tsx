"use client"

import { useState, useRef } from "react"
import { Save, FileText, Eye, EyeOff, Plus, FolderTree } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TreeView, TreeItem } from "@/components/panels/tree-view"

// Sample notes data
const sampleNotes = [
  {
    id: "note-1",
    title: "Project Overview",
    content: `# Project Overview

This document provides an overview of our current project architecture and goals.

## Architecture

Our application follows a microservices architecture with the following components:

- **Frontend**: React with Next.js
- **API Gateway**: Express.js
- **Auth Service**: Node.js with JWT
- **Database**: PostgreSQL

## Goals for Q2

1. Implement user authentication
2. Set up CI/CD pipeline
3. Deploy to production

## Code Example

\`\`\`javascript
// Example authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
\`\`\`

![Architecture Diagram](/placeholder.svg?height=200&width=400)

> Note: This is a work in progress and subject to change.
`,
    lastEdited: "2023-05-15 14:32",
    folder: "Projects",
  },
  {
    id: "note-2",
    title: "API Documentation",
    content: `# API Documentation

## Authentication

### POST /api/auth/login

Authenticates a user and returns a JWT token.

**Request:**

\`\`\`json
{
  "email": "user@example.com",
  "password": "password123"
}
\`\`\`

**Response:**

\`\`\`json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
\`\`\`

## Users

### GET /api/users

Returns a list of users.

**Headers:**
- Authorization: Bearer [token]

**Response:**

\`\`\`json
{
  "users": [
    {
      "id": "123",
      "email": "user@example.com",
      "name": "John Doe"
    }
  ]
}
\`\`\`
`,
    lastEdited: "2023-05-14 10:15",
    folder: "Documentation",
  },
  {
    id: "note-3",
    title: "Meeting Notes",
    content: `# Team Meeting - May 13, 2023

## Attendees
- John Doe
- Sarah Chen
- Alex Kim
- Miguel Rodriguez

## Agenda
1. Project status update
2. Roadmap review
3. Open issues

## Discussion

### Project Status
- Frontend is 80% complete
- Backend APIs are implemented but need testing
- Database schema is finalized

### Roadmap
- Launch beta by end of month
- Full release scheduled for July

### Action Items
- [ ] John: Complete user profile page
- [ ] Sarah: Fix authentication bugs
- [ ] Alex: Write API documentation
- [ ] Miguel: Set up monitoring

## Next Meeting
May 20, 2023 at 10:00 AM
`,
    lastEdited: "2023-05-13 15:45",
    folder: "Meetings",
  },
]

// Sample folder structure
const folderStructure = [
  {
    id: "root",
    name: "Notes",
    children: [
      {
        id: "projects",
        name: "Projects",
        children: [{ id: "note-1", name: "Project Overview", type: "file" }],
      },
      {
        id: "documentation",
        name: "Documentation",
        children: [{ id: "note-2", name: "API Documentation", type: "file" }],
      },
      {
        id: "meetings",
        name: "Meetings",
        children: [{ id: "note-3", name: "Meeting Notes", type: "file" }],
      },
    ],
  },
]

interface MarkdownNotesProps {
  initialContent?: string
}

export function MarkdownNotes({ initialContent = "" }: MarkdownNotesProps) {
  const [activeNote, setActiveNote] = useState(sampleNotes[0])
  const [content, setContent] = useState(activeNote.content)
  const [title, setTitle] = useState(activeNote.title)
  const [view, setView] = useState<"edit" | "preview" | "split">("split")
  const [showFolders, setShowFolders] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleNoteSelect = (note: (typeof sampleNotes)[0]) => {
    setActiveNote(note)
    setContent(note.content)
    setTitle(note.title)
  }

  const handleInsertImage = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const insertTextAtCursor = (text: string) => {
    const textarea = document.getElementById("markdown-editor") as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const newContent = content.substring(0, start) + text + content.substring(end)
    setContent(newContent)

    // Set cursor position after the inserted text
    setTimeout(() => {
      textarea.focus()
      textarea.selectionStart = start + text.length
      textarea.selectionEnd = start + text.length
    }, 0)
  }

  const handleToolbarAction = (action: string) => {
    switch (action) {
      case "heading":
        insertTextAtCursor("# Heading\n")
        break
      case "bold":
        insertTextAtCursor("**Bold Text**")
        break
      case "italic":
        insertTextAtCursor("*Italic Text*")
        break
      case "link":
        insertTextAtCursor("[Link Text](https://example.com)")
        break
      case "image":
        insertTextAtCursor("![Alt Text](/placeholder.svg?height=200&width=400)")
        break
      case "code":
        insertTextAtCursor("```javascript\n// Your code here\n```")
        break
      case "list":
        insertTextAtCursor("\n- Item 1\n- Item 2\n- Item 3\n")
        break
      default:
        break
    }
  }

  // Simple markdown to HTML converter
  const renderMarkdown = (md: string) => {
    // This is a very basic implementation
    // In a real app, you would use a library like marked or remark
    let html = md
      // Headers
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold my-4">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold my-3">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold my-2">$1</h3>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      // Italic
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      // Code blocks
      .replace(
        /```(.*?)\n([\s\S]*?)```/g,
        '<pre class="bg-secondary p-4 rounded-md my-4 overflow-auto"><code>$2</code></pre>',
      )
      // Inline code
      .replace(/`(.*?)`/g, '<code class="bg-secondary px-1 rounded">$1</code>')
      // Lists
      .replace(/^- (.*$)/gm, '<li class="ml-4">$1</li>')
      // Links
      .replace(/\[(.*?)\]$$(.*?)$$/g, '<a href="$2" class="text-primary hover:underline">$1</a>')
      // Images
      .replace(/!\[(.*?)\]$$(.*?)$$/g, '<img src="$2" alt="$1" class="my-4 rounded-md max-w-full" />')
      // Blockquotes
      .replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-primary pl-4 italic my-4">$1</blockquote>')
      // Paragraphs
      .replace(/\n\n/g, '</p><p class="my-4">')

    // Wrap in paragraph tags if not already
    if (!html.startsWith("<h") && !html.startsWith("<p")) {
      html = `<p class="my-4">${html}</p>`
    }

    return html
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Markdown Notes</CardTitle>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-8" onClick={() => setShowFolders(!showFolders)}>
              <FolderTree className="mr-2 h-3.5 w-3.5" />
              {showFolders ? "Hide" : "Show"} Folders
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Save className="mr-2 h-3.5 w-3.5" />
              Save
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex h-[calc(100%-2.5rem)]">
          {/* Folder Structure */}
          {showFolders && (
            <div className="w-60 border-r border-border">
              <div className="flex h-10 items-center justify-between border-b border-border px-3">
                <h3 className="text-sm font-medium">Notes</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
              <ScrollArea className="h-[calc(100%-2.5rem)]">
                <div className="p-2">
                  <TreeView>
                    {folderStructure.map((folder) => (
                      <TreeItem
                        key={folder.id}
                        id={folder.id}
                        label={folder.name}
                        icon={<FolderTree className="h-4 w-4 text-muted-foreground" />}
                        defaultExpanded
                      >
                        {folder.children?.map((child) =>
                          child.type === "file" ? (
                            <TreeItem
                              key={child.id}
                              id={child.id}
                              label={child.name}
                              icon={<FileText className="h-4 w-4 text-muted-foreground" />}
                              onClick={() => {
                                const note = sampleNotes.find((n) => n.id === child.id)
                                if (note) handleNoteSelect(note)
                              }}
                            />
                          ) : (
                            <TreeItem
                              key={child.id}
                              id={child.id}
                              label={child.name}
                              icon={<FolderTree className="h-4 w-4 text-muted-foreground" />}
                              defaultExpanded
                            >
                              {child.children?.map((grandchild) => (
                                <TreeItem
                                  key={grandchild.id}
                                  id={grandchild.id}
                                  label={grandchild.name}
                                  icon={<FileText className="h-4 w-4 text-muted-foreground" />}
                                  onClick={() => {
                                    const note = sampleNotes.find((n) => n.id === grandchild.id)
                                    if (note) handleNoteSelect(note)
                                  }}
                                />
                              ))}
                            </TreeItem>
                          ),
                        )}
                      </TreeItem>
                    ))}
                  </TreeView>
                </div>
              </ScrollArea>
            </div>
          )}

          {/* Editor */}
          <div className="flex flex-1 flex-col">
            <div className="flex h-10 items-center justify-between border-b border-border px-3">
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-7 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                placeholder="Note title..."
              />
              <div className="flex gap-1">
                <Button
                  variant={view === "edit" ? "default" : "outline"}
                  size="sm"
                  className="h-7"
                  onClick={() => setView("edit")}
                >
                  <EyeOff className="mr-2 h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  variant={view === "preview" ? "default" : "outline"}
                  size="sm"
                  className="h-7"
                  onClick={() => setView("preview")}
                >
                  <Eye className="mr-2 h-3.5 w-3.5" />
                  Preview
                </Button>
                <Button
                  variant\

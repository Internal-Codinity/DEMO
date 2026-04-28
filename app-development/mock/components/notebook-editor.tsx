"use client"

import { useState } from "react"
import { Trash2, Plus, Code, ImageIcon, FileText, PenTool } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Notebook, NotebookBlock } from "../data/notebooks"

interface NotebookEditorProps {
  notebook?: Notebook
  readOnly?: boolean
  onSave?: (notebook: Notebook) => void
}

export default function NotebookEditor({ notebook, readOnly = false, onSave }: NotebookEditorProps) {
  const [title, setTitle] = useState(notebook?.title || "Untitled Notebook")
  const [description, setDescription] = useState(notebook?.description || "")
  const [blocks, setBlocks] = useState<NotebookBlock[]>(
    notebook?.blocks || [
      {
        id: "b1",
        type: "markdown",
        content: "# New Notebook\n\nStart writing your content here...",
        order: 1,
      },
    ],
  )
  const [activeBlockId, setActiveBlockId] = useState(blocks[0]?.id)
  const [isEditing, setIsEditing] = useState(!readOnly)

  const handleAddBlock = (type: NotebookBlock["type"]) => {
    const newBlock: NotebookBlock = {
      id: `b${Date.now()}`,
      type,
      content: type === "markdown" ? "Write your content here..." : type === "code" ? "// Your code here" : "",
      language: type === "code" ? "javascript" : undefined,
      order: blocks.length + 1,
    }

    setBlocks([...blocks, newBlock])
    setActiveBlockId(newBlock.id)
  }

  const handleUpdateBlock = (id: string, content: string) => {
    setBlocks(
      blocks.map((block) => {
        if (block.id === id) {
          return { ...block, content }
        }
        return block
      }),
    )
  }

  const handleDeleteBlock = (id: string) => {
    if (blocks.length <= 1) return // Don't delete the last block
    setBlocks(blocks.filter((block) => block.id !== id))
    if (activeBlockId === id) {
      setActiveBlockId(blocks[0].id)
    }
  }

  const handleMoveBlock = (id: string, direction: "up" | "down") => {
    const blockIndex = blocks.findIndex((block) => block.id === id)
    if ((direction === "up" && blockIndex === 0) || (direction === "down" && blockIndex === blocks.length - 1)) {
      return // Can't move further
    }

    const newBlocks = [...blocks]
    const targetIndex = direction === "up" ? blockIndex - 1 : blockIndex + 1
    const temp = newBlocks[blockIndex]
    newBlocks[blockIndex] = newBlocks[targetIndex]
    newBlocks[targetIndex] = temp

    // Update order
    newBlocks.forEach((block, index) => {
      block.order = index + 1
    })

    setBlocks(newBlocks)
  }

  const handleSave = () => {
    if (onSave && notebook) {
      onSave({
        ...notebook,
        title,
        description,
        blocks,
        updatedAt: new Date().toISOString(),
      })
    }
    setIsEditing(false)
  }

  const renderBlockContent = (block: NotebookBlock) => {
    if (isEditing && activeBlockId === block.id) {
      return (
        <div className="relative">
          {block.type === "markdown" && (
            <Textarea
              value={block.content}
              onChange={(e) => handleUpdateBlock(block.id, e.target.value)}
              className="min-h-[200px] font-mono"
            />
          )}
          {block.type === "code" && (
            <div>
              <div className="flex items-center mb-2">
                <select
                  value={block.language || "javascript"}
                  onChange={(e) =>
                    setBlocks(
                      blocks.map((b) => {
                        if (b.id === block.id) {
                          return { ...b, language: e.target.value }
                        }
                        return b
                      }),
                    )
                  }
                  className="text-xs border border-border rounded px-2 py-1 bg-background"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                </select>
              </div>
              <Textarea
                value={block.content}
                onChange={(e) => handleUpdateBlock(block.id, e.target.value)}
                className="min-h-[200px] font-mono"
              />
            </div>
          )}
          {block.type === "image" && (
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="Image URL"
                value={block.content}
                onChange={(e) => handleUpdateBlock(block.id, e.target.value)}
              />
              {block.content && (
                <div className="mt-2">
                  <img src={block.content || "/placeholder.svg"} alt="Preview" className="max-h-[300px] rounded-lg" />
                </div>
              )}
            </div>
          )}
          {block.type === "diagram" && (
            <Textarea
              value={block.content}
              onChange={(e) => handleUpdateBlock(block.id, e.target.value)}
              className="min-h-[200px] font-mono"
              placeholder="Enter Mermaid diagram code"
            />
          )}
          <div className="absolute right-2 top-2 flex space-x-1">
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleMoveBlock(block.id, "up")}>
              ↑
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleMoveBlock(block.id, "down")}>
              ↓
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-destructive"
              onClick={() => handleDeleteBlock(block.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )
    }

    // Render preview
    if (block.type === "markdown") {
      return (
        <div
          className="prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: "Markdown content would render here" }}
        />
      )
    }

    if (block.type === "code") {
      return (
        <div>
          <div className="bg-muted text-xs px-3 py-1 rounded-t-lg border border-border">
            {block.language || "javascript"}
          </div>
          <pre className="bg-card border border-t-0 border-border rounded-b-lg p-4 overflow-x-auto">
            <code>{block.content}</code>
          </pre>
        </div>
      )
    }

    if (block.type === "image") {
      return <img src={block.content || "/placeholder.svg"} alt="Image" className="max-h-[400px] rounded-lg" />
    }

    if (block.type === "diagram") {
      return (
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-muted">Diagram would render here</div>
        </div>
      )
    }

    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {isEditing ? (
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold h-auto py-2"
            placeholder="Notebook Title"
          />
        ) : (
          <h1 className="text-2xl font-bold">{title}</h1>
        )}

        <div className="flex space-x-2">
          {isEditing ? (
            <Button onClick={handleSave}>Save</Button>
          ) : (
            !readOnly && <Button onClick={() => setIsEditing(true)}>Edit</Button>
          )}
        </div>
      </div>

      {isEditing ? (
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a description for your notebook"
          className="resize-none"
        />
      ) : (
        <p className="text-muted">{description}</p>
      )}

      <div className="space-y-8">
        {blocks.map((block) => (
          <div
            key={block.id}
            className={`p-4 rounded-lg ${
              isEditing && activeBlockId === block.id ? "bg-muted/50 border border-border" : ""
            }`}
            onClick={() => !readOnly && setActiveBlockId(block.id)}
          >
            {renderBlockContent(block)}
          </div>
        ))}
      </div>

      {isEditing && (
        <div className="flex justify-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add Block
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => handleAddBlock("markdown")}>
                <FileText className="h-4 w-4 mr-2" />
                Text
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAddBlock("code")}>
                <Code className="h-4 w-4 mr-2" />
                Code
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAddBlock("image")}>
                <ImageIcon className="h-4 w-4 mr-2" />
                Image
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAddBlock("diagram")}>
                <PenTool className="h-4 w-4 mr-2" />
                Diagram
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  )
}

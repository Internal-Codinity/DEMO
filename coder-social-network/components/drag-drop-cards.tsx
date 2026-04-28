"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GripVertical, Plus, Trash2, Edit, Star, Clock, User } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface DragItem {
  id: string
  title: string
  description: string
  type: "task" | "idea" | "bug" | "feature"
  priority: "low" | "medium" | "high"
  assignee?: string
  dueDate?: string
  tags: string[]
}

const initialItems: DragItem[] = [
  {
    id: "1",
    title: "Implement user authentication",
    description: "Add login and registration functionality",
    type: "feature",
    priority: "high",
    assignee: "Alex Chen",
    dueDate: "2025-05-30",
    tags: ["auth", "security", "backend"],
  },
  {
    id: "2",
    title: "Fix responsive layout bug",
    description: "Mobile layout breaks on small screens",
    type: "bug",
    priority: "medium",
    assignee: "Sarah Kim",
    dueDate: "2025-05-28",
    tags: ["ui", "mobile", "css"],
  },
  {
    id: "3",
    title: "Add dark mode support",
    description: "Implement theme switching functionality",
    type: "feature",
    priority: "low",
    assignee: "David Park",
    tags: ["ui", "theme", "accessibility"],
  },
  {
    id: "4",
    title: "Performance optimization ideas",
    description: "Research ways to improve app performance",
    type: "idea",
    priority: "medium",
    tags: ["performance", "optimization", "research"],
  },
]

const typeColors = {
  task: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  idea: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  bug: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  feature: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
}

const priorityColors = {
  low: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function DragDropCards() {
  const [items, setItems] = useState<DragItem[]>(initialItems)
  const [draggedItem, setDraggedItem] = useState<string | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const dragCounter = useRef(0)

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedItem(itemId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/html", itemId)
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
    setDragOverIndex(null)
    dragCounter.current = 0
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    setDragOverIndex(index)
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current++
  }

  const handleDragLeave = () => {
    dragCounter.current--
    if (dragCounter.current === 0) {
      setDragOverIndex(null)
    }
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    const draggedItemId = e.dataTransfer.getData("text/html")

    if (!draggedItemId || draggedItemId === draggedItem) return

    const draggedItemIndex = items.findIndex((item) => item.id === draggedItemId)
    if (draggedItemIndex === -1) return

    const newItems = [...items]
    const [draggedItemData] = newItems.splice(draggedItemIndex, 1)
    newItems.splice(dropIndex, 0, draggedItemData)

    setItems(newItems)
    setDraggedItem(null)
    setDragOverIndex(null)
    dragCounter.current = 0

    showNotification({
      title: "Item Moved",
      description: `"${draggedItemData.title}" has been reordered.`,
      type: "success",
    })
  }

  const addNewItem = () => {
    const newItem: DragItem = {
      id: Date.now().toString(),
      title: "New Item",
      description: "Click to edit this item",
      type: "task",
      priority: "medium",
      tags: ["new"],
    }
    setItems([...items, newItem])
    showNotification({
      title: "Item Added",
      description: "New item has been added to the list.",
      type: "success",
    })
  }

  const deleteItem = (itemId: string) => {
    const item = items.find((i) => i.id === itemId)
    setItems(items.filter((i) => i.id !== itemId))
    showNotification({
      title: "Item Deleted",
      description: `"${item?.title}" has been removed.`,
      type: "info",
    })
  }

  const togglePriority = (itemId: string) => {
    const priorities: Array<"low" | "medium" | "high"> = ["low", "medium", "high"]
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          const currentIndex = priorities.indexOf(item.priority)
          const nextIndex = (currentIndex + 1) % priorities.length
          return { ...item, priority: priorities[nextIndex] }
        }
        return item
      }),
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Drag & Drop Cards</h3>
          <p className="text-sm text-muted-foreground">Reorder items by dragging them around</p>
        </div>
        <Button onClick={addNewItem} size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Add Item
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <Card
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, item.id)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            className={`cursor-move transition-all duration-200 ${
              draggedItem === item.id ? "opacity-50 scale-95" : ""
            } ${dragOverIndex === index ? "border-primary border-2 shadow-lg" : ""} hover:shadow-md`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <GripVertical className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base leading-tight">{item.title}</CardTitle>
                    <CardDescription className="mt-1">{item.description}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => deleteItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={typeColors[item.type]} variant="secondary">
                    {item.type}
                  </Badge>
                  <Badge
                    className={`cursor-pointer ${priorityColors[item.priority]}`}
                    variant="secondary"
                    onClick={() => togglePriority(item.id)}
                  >
                    {item.priority}
                  </Badge>
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {item.assignee && (
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {item.assignee}
                    </div>
                  )}
                  {item.dueDate && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(item.dueDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {items.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Star className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No items yet</h3>
            <p className="text-muted-foreground text-center mb-4">Add your first item to start organizing your tasks</p>
            <Button onClick={addNewItem} className="gap-2">
              <Plus className="h-4 w-4" />
              Add First Item
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useCallback } from "react"

export interface DragItem {
  id: string
  type: string
  data: any
}

export interface DropResult {
  draggedItem: DragItem
  targetId: string
  position: number
}

export function useDragAndDrop<T extends { id: string }>(items: T[], onReorder: (newItems: T[]) => void) {
  const [draggedItem, setDraggedItem] = useState<DragItem | null>(null)
  const [dragOverId, setDragOverId] = useState<string | null>(null)

  const handleDragStart = useCallback((item: T, type: string) => {
    setDraggedItem({
      id: item.id,
      type,
      data: item,
    })
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    setDragOverId(targetId)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent, targetId: string) => {
      e.preventDefault()

      if (!draggedItem) return

      const draggedIndex = items.findIndex((item) => item.id === draggedItem.id)
      const targetIndex = items.findIndex((item) => item.id === targetId)

      if (draggedIndex === -1 || targetIndex === -1) return

      const newItems = [...items]
      const [removed] = newItems.splice(draggedIndex, 1)
      newItems.splice(targetIndex, 0, removed)

      onReorder(newItems)
      setDraggedItem(null)
      setDragOverId(null)
    },
    [items, draggedItem, onReorder],
  )

  const handleDragEnd = useCallback(() => {
    setDraggedItem(null)
    setDragOverId(null)
  }, [])

  return {
    draggedItem,
    dragOverId,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
  }
}

// Advanced drag and drop with nested items
export function useNestedDragDrop<T extends { id: string; children?: T[] }>(
  items: T[],
  onReorder: (newItems: T[]) => void,
  onNest: (draggedId: string, targetId: string) => void,
) {
  const [draggedItem, setDraggedItem] = useState<DragItem | null>(null)
  const [dropZone, setDropZone] = useState<{ id: string; position: "before" | "after" | "inside" } | null>(null)

  const handleComplexDrop = useCallback(
    (e: React.DragEvent, targetId: string, position: "before" | "after" | "inside") => {
      e.preventDefault()

      if (!draggedItem) return

      if (position === "inside") {
        onNest(draggedItem.id, targetId)
      } else {
        // Handle reordering logic
        const flatItems = flattenItems(items)
        const draggedIndex = flatItems.findIndex((item) => item.id === draggedItem.id)
        const targetIndex = flatItems.findIndex((item) => item.id === targetId)

        if (draggedIndex !== -1 && targetIndex !== -1) {
          const newItems = reorderNestedItems(items, draggedItem.id, targetId, position)
          onReorder(newItems)
        }
      }

      setDraggedItem(null)
      setDropZone(null)
    },
    [items, draggedItem, onReorder, onNest],
  )

  return {
    draggedItem,
    dropZone,
    setDraggedItem,
    setDropZone,
    handleComplexDrop,
  }
}

function flattenItems<T extends { id: string; children?: T[] }>(items: T[]): T[] {
  return items.reduce((acc, item) => {
    acc.push(item)
    if (item.children) {
      acc.push(...flattenItems(item.children))
    }
    return acc
  }, [] as T[])
}

function reorderNestedItems<T extends { id: string; children?: T[] }>(
  items: T[],
  draggedId: string,
  targetId: string,
  position: "before" | "after",
): T[] {
  // Complex nested reordering logic
  // This would implement the actual reordering of nested structures
  return items // Simplified for now
}

"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Copy,
  ScissorsIcon as Cut,
  ClipboardPasteIcon as Paste,
  Edit,
  Trash2,
  Share,
  Download,
  Eye,
  MoreHorizontal,
  Folder,
  FileText,
  Image,
  Code,
  Info,
} from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface ContextMenuItem {
  id: string
  label: string
  icon: React.ElementType
  shortcut?: string
  action: () => void
  disabled?: boolean
  danger?: boolean
  separator?: boolean
}

interface ContextMenuProps {
  x: number
  y: number
  visible: boolean
  onClose: () => void
  items: ContextMenuItem[]
}

function ContextMenu({ x, y, visible, onClose, items }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    if (visible) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [visible, onClose])

  if (!visible) return null

  return (
    <div
      ref={menuRef}
      className="fixed z-50 min-w-[200px] bg-popover border rounded-md shadow-lg animate-in fade-in-0 zoom-in-95"
      style={{ left: x, top: y }}
    >
      <div className="p-1">
        {items.map((item, index) => (
          <div key={item.id}>
            {item.separator && index > 0 && <Separator className="my-1" />}
            <button
              className={`w-full flex items-center justify-between px-2 py-1.5 text-sm rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors ${
                item.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              } ${item.danger ? "text-destructive hover:bg-destructive hover:text-destructive-foreground" : ""}`}
              onClick={() => {
                if (!item.disabled) {
                  item.action()
                  onClose()
                }
              }}
              disabled={item.disabled}
            >
              <div className="flex items-center gap-2">
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </div>
              {item.shortcut && (
                <Badge variant="secondary" className="text-xs">
                  {item.shortcut}
                </Badge>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ContextMenuDemo() {
  const [contextMenu, setContextMenu] = useState<{
    x: number
    y: number
    visible: boolean
    type: string
  }>({
    x: 0,
    y: 0,
    visible: false,
    type: "",
  })

  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())

  const handleContextMenu = (e: React.MouseEvent, type: string) => {
    e.preventDefault()
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      visible: true,
      type,
    })
  }

  const closeContextMenu = () => {
    setContextMenu((prev) => ({ ...prev, visible: false }))
  }

  const toggleSelection = (id: string) => {
    setSelectedItems((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const getContextMenuItems = (type: string): ContextMenuItem[] => {
    const baseItems: ContextMenuItem[] = [
      {
        id: "copy",
        label: "Copy",
        icon: Copy,
        shortcut: "⌘C",
        action: () =>
          showNotification({
            title: "Copied",
            description: "Item copied to clipboard",
            type: "success",
          }),
      },
      {
        id: "cut",
        label: "Cut",
        icon: Cut,
        shortcut: "⌘X",
        action: () =>
          showNotification({
            title: "Cut",
            description: "Item cut to clipboard",
            type: "info",
          }),
      },
      {
        id: "paste",
        label: "Paste",
        icon: Paste,
        shortcut: "⌘V",
        action: () =>
          showNotification({
            title: "Pasted",
            description: "Item pasted from clipboard",
            type: "success",
          }),
        disabled: Math.random() > 0.5, // Randomly disable to show disabled state
      },
    ]

    if (type === "file") {
      return [
        ...baseItems,
        {
          id: "separator1",
          label: "",
          icon: Separator,
          action: () => {},
          separator: true,
        },
        {
          id: "edit",
          label: "Edit",
          icon: Edit,
          shortcut: "⌘E",
          action: () =>
            showNotification({
              title: "Edit",
              description: "Opening file for editing",
              type: "info",
            }),
        },
        {
          id: "rename",
          label: "Rename",
          icon: Edit,
          shortcut: "F2",
          action: () =>
            showNotification({
              title: "Rename",
              description: "Renaming file...",
              type: "info",
            }),
        },
        {
          id: "separator2",
          label: "",
          icon: Separator,
          action: () => {},
          separator: true,
        },
        {
          id: "download",
          label: "Download",
          icon: Download,
          action: () =>
            showNotification({
              title: "Download",
              description: "Downloading file...",
              type: "info",
            }),
        },
        {
          id: "share",
          label: "Share",
          icon: Share,
          action: () =>
            showNotification({
              title: "Share",
              description: "Opening share dialog...",
              type: "info",
            }),
        },
        {
          id: "separator3",
          label: "",
          icon: Separator,
          action: () => {},
          separator: true,
        },
        {
          id: "delete",
          label: "Delete",
          icon: Trash2,
          shortcut: "Del",
          action: () =>
            showNotification({
              title: "Deleted",
              description: "File moved to trash",
              type: "info",
            }),
          danger: true,
        },
      ]
    }

    if (type === "text") {
      return [
        ...baseItems,
        {
          id: "separator1",
          label: "",
          icon: Separator,
          action: () => {},
          separator: true,
        },
        {
          id: "select-all",
          label: "Select All",
          icon: MoreHorizontal,
          shortcut: "⌘A",
          action: () =>
            showNotification({
              title: "Selected",
              description: "All text selected",
              type: "info",
            }),
        },
        {
          id: "find",
          label: "Find",
          icon: Eye,
          shortcut: "⌘F",
          action: () =>
            showNotification({
              title: "Find",
              description: "Opening find dialog...",
              type: "info",
            }),
        },
      ]
    }

    return baseItems
  }

  const demoItems = [
    {
      id: "file1",
      name: "README.md",
      type: "file",
      icon: FileText,
      size: "2.4 KB",
    },
    {
      id: "file2",
      name: "components.tsx",
      type: "file",
      icon: Code,
      size: "15.7 KB",
    },
    {
      id: "file3",
      name: "hero-image.png",
      type: "file",
      icon: Image,
      size: "245 KB",
    },
    {
      id: "folder1",
      name: "src",
      type: "folder",
      icon: Folder,
      size: "12 items",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Context Menus</h3>
          <p className="text-sm text-muted-foreground">Right-click on items to see context menus</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* File Explorer Demo */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">File Explorer</CardTitle>
            <CardDescription>Right-click on files and folders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {demoItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-3 rounded-md border cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedItems.has(item.id) ? "bg-primary/10 border-primary" : ""
                  }`}
                  onContextMenu={(e) => handleContextMenu(e, "file")}
                  onClick={() => toggleSelection(item.id)}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.size}</div>
                    </div>
                  </div>
                  {selectedItems.has(item.id) && <Badge variant="secondary">Selected</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Text Editor Demo */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Text Editor</CardTitle>
            <CardDescription>Right-click on the text area</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className="min-h-[200px] p-4 border rounded-md bg-muted/30 cursor-text"
              onContextMenu={(e) => handleContextMenu(e, "text")}
            >
              <div className="space-y-2 text-sm">
                <p>
                  This is a sample text editor. Right-click anywhere in this area to see the context menu with
                  text-specific options.
                </p>
                <p>
                  You can copy, cut, paste, select all, or find text using the context menu options. Some options may be
                  disabled based on the current state.
                </p>
                <p>
                  The context menu will appear at the cursor position and can be dismissed by clicking outside or
                  pressing the Escape key.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Context Menu Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Info className="h-4 w-4" />
            How to Use
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">File Context Menu</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Copy, Cut, Paste operations</li>
                <li>• Edit and Rename files</li>
                <li>• Download and Share options</li>
                <li>• Delete with confirmation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Text Context Menu</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Standard text operations</li>
                <li>• Select All functionality</li>
                <li>• Find and search options</li>
                <li>• Keyboard shortcuts shown</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Context Menu Component */}
      <ContextMenu
        x={contextMenu.x}
        y={contextMenu.y}
        visible={contextMenu.visible}
        onClose={closeContextMenu}
        items={getContextMenuItems(contextMenu.type)}
      />
    </div>
  )
}

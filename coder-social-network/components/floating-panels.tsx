"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Maximize2,
  Minimize2,
  X,
  Move,
  Layers,
  Palette,
  Settings,
  Code,
  FileText,
  ImageIcon,
  Music,
  Video,
  Zap,
  Plus,
} from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface FloatingPanel {
  id: string
  title: string
  icon: React.ElementType
  content: React.ReactNode
  position: { x: number; y: number }
  size: { width: number; height: number }
  isMinimized: boolean
  zIndex: number
}

const initialPanels: FloatingPanel[] = [
  {
    id: "layers",
    title: "Layers",
    icon: Layers,
    content: (
      <div className="space-y-2">
        <div className="text-sm font-medium">Document Layers</div>
        {["Background", "Content", "Navigation", "Overlay"].map((layer, i) => (
          <div key={layer} className="flex items-center gap-2 p-2 hover:bg-muted rounded">
            <div className="w-4 h-4 bg-primary/20 rounded border" />
            <span className="text-sm">{layer}</span>
            <Badge variant="outline" className="ml-auto text-xs">
              {i === 0 ? "Locked" : "Visible"}
            </Badge>
          </div>
        ))}
      </div>
    ),
    position: { x: 50, y: 100 },
    size: { width: 250, height: 300 },
    isMinimized: false,
    zIndex: 1,
  },
  {
    id: "properties",
    title: "Properties",
    icon: Settings,
    content: (
      <div className="space-y-4">
        <div>
          <div className="text-sm font-medium mb-2">Position</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">X</label>
              <input className="w-full px-2 py-1 text-sm border rounded" defaultValue="120" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Y</label>
              <input className="w-full px-2 py-1 text-sm border rounded" defaultValue="80" />
            </div>
          </div>
        </div>
        <div>
          <div className="text-sm font-medium mb-2">Size</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">Width</label>
              <input className="w-full px-2 py-1 text-sm border rounded" defaultValue="200" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Height</label>
              <input className="w-full px-2 py-1 text-sm border rounded" defaultValue="150" />
            </div>
          </div>
        </div>
      </div>
    ),
    position: { x: 320, y: 150 },
    size: { width: 280, height: 250 },
    isMinimized: false,
    zIndex: 2,
  },
  {
    id: "tools",
    title: "Tools",
    icon: Palette,
    content: (
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: Move, name: "Move" },
          { icon: Code, name: "Code" },
          { icon: FileText, name: "Text" },
          { icon: ImageIcon, name: "Image" },
          { icon: Music, name: "Audio" },
          { icon: Video, name: "Video" },
        ].map((tool) => (
          <Button key={tool.name} variant="outline" size="sm" className="h-12 flex flex-col gap-1">
            <tool.icon className="h-4 w-4" />
            <span className="text-xs">{tool.name}</span>
          </Button>
        ))}
      </div>
    ),
    position: { x: 620, y: 120 },
    size: { width: 200, height: 180 },
    isMinimized: false,
    zIndex: 3,
  },
]

export function FloatingPanels() {
  const [panels, setPanels] = useState<FloatingPanel[]>(initialPanels)
  const [dragState, setDragState] = useState<{
    isDragging: boolean
    panelId: string | null
    offset: { x: number; y: number }
  }>({
    isDragging: false,
    panelId: null,
    offset: { x: 0, y: 0 },
  })

  const containerRef = useRef<HTMLDivElement>(null)

  const bringToFront = (panelId: string) => {
    setPanels((prev) => {
      const maxZ = Math.max(...prev.map((p) => p.zIndex))
      return prev.map((panel) => (panel.id === panelId ? { ...panel, zIndex: maxZ + 1 } : panel))
    })
  }

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, panelId: string) => {
      if (!containerRef.current) return

      const panel = panels.find((p) => p.id === panelId)
      if (!panel) return

      const rect = containerRef.current.getBoundingClientRect()
      const panelRect = (e.currentTarget as HTMLElement).getBoundingClientRect()

      setDragState({
        isDragging: true,
        panelId,
        offset: {
          x: e.clientX - panelRect.left,
          y: e.clientY - panelRect.top,
        },
      })

      bringToFront(panelId)

      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return

        const containerRect = containerRef.current.getBoundingClientRect()
        const newX = e.clientX - containerRect.left - dragState.offset.x
        const newY = e.clientY - containerRect.top - dragState.offset.y

        setPanels((prev) =>
          prev.map((panel) =>
            panel.id === panelId
              ? {
                  ...panel,
                  position: {
                    x: Math.max(0, Math.min(newX, containerRect.width - panel.size.width)),
                    y: Math.max(0, Math.min(newY, containerRect.height - panel.size.height)),
                  },
                }
              : panel,
          ),
        )
      }

      const handleMouseUp = () => {
        setDragState({
          isDragging: false,
          panelId: null,
          offset: { x: 0, y: 0 },
        })
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    },
    [panels, dragState.offset],
  )

  const toggleMinimize = (panelId: string) => {
    setPanels((prev) =>
      prev.map((panel) => (panel.id === panelId ? { ...panel, isMinimized: !panel.isMinimized } : panel)),
    )
  }

  const closePanel = (panelId: string) => {
    setPanels((prev) => prev.filter((panel) => panel.id !== panelId))
    showNotification({
      title: "Panel Closed",
      description: "Panel has been closed.",
      type: "info",
    })
  }

  const addNewPanel = () => {
    const newPanel: FloatingPanel = {
      id: `panel-${Date.now()}`,
      title: "New Panel",
      icon: Zap,
      content: (
        <div className="text-center py-8">
          <Zap className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">This is a new floating panel</p>
        </div>
      ),
      position: { x: 100 + Math.random() * 200, y: 100 + Math.random() * 200 },
      size: { width: 250, height: 200 },
      isMinimized: false,
      zIndex: Math.max(...panels.map((p) => p.zIndex)) + 1,
    }

    setPanels((prev) => [...prev, newPanel])
    showNotification({
      title: "Panel Added",
      description: "New floating panel has been created.",
      type: "success",
    })
  }

  const resetPanels = () => {
    setPanels(initialPanels)
    showNotification({
      title: "Reset Complete",
      description: "All panels have been reset to default positions.",
      type: "info",
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Floating Panels</h3>
          <p className="text-sm text-muted-foreground">Drag panels around like in Figma or design tools</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={addNewPanel} size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Panel
          </Button>
          <Button onClick={resetPanels} variant="outline" size="sm">
            Reset
          </Button>
        </div>
      </div>

      {/* Floating Panels Container */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Design Canvas</CardTitle>
          <CardDescription>Drag the panels around the canvas</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div
            ref={containerRef}
            className="relative w-full h-[600px] bg-muted/20 border-2 border-dashed border-muted overflow-hidden"
            style={{ userSelect: "none" }}
          >
            {panels.map((panel) => (
              <div
                key={panel.id}
                className={`absolute bg-background border rounded-lg shadow-lg transition-shadow hover:shadow-xl ${
                  dragState.panelId === panel.id ? "shadow-2xl" : ""
                }`}
                style={{
                  left: panel.position.x,
                  top: panel.position.y,
                  width: panel.size.width,
                  height: panel.isMinimized ? "auto" : panel.size.height,
                  zIndex: panel.zIndex,
                  cursor: dragState.panelId === panel.id ? "grabbing" : "grab",
                }}
                onMouseDown={(e) => handleMouseDown(e, panel.id)}
                onClick={() => bringToFront(panel.id)}
              >
                {/* Panel Header */}
                <div className="flex items-center justify-between p-2 border-b bg-muted/30">
                  <div className="flex items-center gap-2">
                    <panel.icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{panel.title}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleMinimize(panel.id)
                      }}
                    >
                      {panel.isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation()
                        closePanel(panel.id)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Panel Content */}
                {!panel.isMinimized && (
                  <div className="p-3 overflow-auto" style={{ height: panel.size.height - 50 }}>
                    {panel.content}
                  </div>
                )}
              </div>
            ))}

            {/* Canvas Instructions */}
            {panels.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Layers className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Panels</h3>
                  <p className="text-muted-foreground mb-4">Add a panel to get started</p>
                  <Button onClick={addNewPanel} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add First Panel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Panel Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Panel Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Active Panels</h4>
              <div className="space-y-2">
                {panels.map((panel) => (
                  <div key={panel.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                    <div className="flex items-center gap-2">
                      <panel.icon className="h-4 w-4" />
                      <span className="text-sm">{panel.title}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Badge variant="outline" className="text-xs">
                        Z: {panel.zIndex}
                      </Badge>
                      {panel.isMinimized && (
                        <Badge variant="secondary" className="text-xs">
                          Minimized
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Instructions</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Drag panels by clicking and holding</li>
                <li>• Click to bring panel to front</li>
                <li>• Use minimize/maximize buttons</li>
                <li>• Close panels with the X button</li>
                <li>• Add new panels with the Add button</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  Settings,
  Code,
  FileText,
  Terminal,
  Layers,
} from "lucide-react"

interface Panel {
  id: string
  title: string
  content: React.ReactNode
  icon: React.ElementType
  minWidth?: number
  minHeight?: number
  defaultWidth?: number
  defaultHeight?: number
}

const panels: Panel[] = [
  {
    id: "explorer",
    title: "File Explorer",
    icon: Layers,
    content: (
      <div className="space-y-2">
        <div className="text-sm font-medium">Project Files</div>
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2 p-1 hover:bg-muted rounded">
            <FileText className="h-4 w-4" />
            <span>README.md</span>
          </div>
          <div className="flex items-center gap-2 p-1 hover:bg-muted rounded">
            <Code className="h-4 w-4" />
            <span>index.tsx</span>
          </div>
          <div className="flex items-center gap-2 p-1 hover:bg-muted rounded">
            <Code className="h-4 w-4" />
            <span>components/</span>
          </div>
          <div className="flex items-center gap-2 p-1 hover:bg-muted rounded ml-4">
            <Code className="h-4 w-4" />
            <span>Button.tsx</span>
          </div>
          <div className="flex items-center gap-2 p-1 hover:bg-muted rounded ml-4">
            <Code className="h-4 w-4" />
            <span>Card.tsx</span>
          </div>
        </div>
      </div>
    ),
    minWidth: 200,
    defaultWidth: 250,
  },
  {
    id: "editor",
    title: "Code Editor",
    icon: Code,
    content: (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline">TypeScript</Badge>
          <div className="text-xs text-muted-foreground">index.tsx</div>
        </div>
        <div className="bg-muted/30 rounded-md p-4 font-mono text-sm">
          <div className="space-y-1">
            <div>
              <span className="text-blue-600">import</span> <span className="text-green-600">React</span>{" "}
              <span className="text-blue-600">from</span> <span className="text-orange-600">'react'</span>
            </div>
            <div>
              <span className="text-blue-600">import</span> <span className="text-green-600">{"{ Button }"}</span>{" "}
              <span className="text-blue-600">from</span> <span className="text-orange-600">'./components'</span>
            </div>
            <div className="mt-4">
              <span className="text-blue-600">export default function</span>{" "}
              <span className="text-yellow-600">App</span>() {"{"}
            </div>
            <div className="ml-4">
              <span className="text-blue-600">return</span> (
            </div>
            <div className="ml-8">
              {"<"}
              <span className="text-red-600">div</span> <span className="text-green-600">className</span>=
              <span className="text-orange-600">"app"</span>
              {">"}
            </div>
            <div className="ml-12">
              {"<"}
              <span className="text-red-600">Button</span>
              {">"}Hello World{"</"}
              <span className="text-red-600">Button</span>
              {">"}
            </div>
            <div className="ml-8">
              {"</"}
              <span className="text-red-600">div</span>
              {">"}
            </div>
            <div className="ml-4">)</div>
            <div>{"}"}</div>
          </div>
        </div>
      </div>
    ),
    minWidth: 300,
    defaultWidth: 500,
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: Terminal,
    content: (
      <div className="space-y-2">
        <div className="bg-black text-green-400 rounded-md p-4 font-mono text-sm">
          <div className="space-y-1">
            <div>$ npm run dev</div>
            <div className="text-gray-400">&gt; next dev</div>
            <div className="text-blue-400">ready - started server on 0.0.0.0:3000, url: http://localhost:3000</div>
            <div className="text-gray-400">event - compiled client and server successfully in 2.3s (173 modules)</div>
            <div className="flex">
              <span>$ </span>
              <span className="animate-pulse">|</span>
            </div>
          </div>
        </div>
      </div>
    ),
    minHeight: 150,
    defaultHeight: 200,
  },
]

export function ResizablePanels() {
  const [panelSizes, setPanelSizes] = useState<Record<string, { width: number; height: number }>>(() => {
    const sizes: Record<string, { width: number; height: number }> = {}
    panels.forEach((panel) => {
      sizes[panel.id] = {
        width: panel.defaultWidth || 300,
        height: panel.defaultHeight || 400,
      }
    })
    return sizes
  })

  const [collapsedPanels, setCollapsedPanels] = useState<Set<string>>(new Set())
  const [isResizing, setIsResizing] = useState<string | null>(null)
  const resizeRef = useRef<{ startX: number; startY: number; startWidth: number; startHeight: number }>()

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, panelId: string, direction: "horizontal" | "vertical") => {
      e.preventDefault()
      setIsResizing(panelId)

      const currentSize = panelSizes[panelId]
      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startWidth: currentSize.width,
        startHeight: currentSize.height,
      }

      const handleMouseMove = (e: MouseEvent) => {
        if (!resizeRef.current) return

        const deltaX = e.clientX - resizeRef.current.startX
        const deltaY = e.clientY - resizeRef.current.startY

        const panel = panels.find((p) => p.id === panelId)
        if (!panel) return

        setPanelSizes((prev) => ({
          ...prev,
          [panelId]: {
            width:
              direction === "horizontal"
                ? Math.max(panel.minWidth || 200, resizeRef.current!.startWidth + deltaX)
                : prev[panelId].width,
            height:
              direction === "vertical"
                ? Math.max(panel.minHeight || 150, resizeRef.current!.startHeight + deltaY)
                : prev[panelId].height,
          },
        }))
      }

      const handleMouseUp = () => {
        setIsResizing(null)
        resizeRef.current = undefined
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    },
    [panelSizes],
  )

  const toggleCollapse = (panelId: string) => {
    setCollapsedPanels((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(panelId)) {
        newSet.delete(panelId)
      } else {
        newSet.add(panelId)
      }
      return newSet
    })
  }

  const resetSizes = () => {
    const defaultSizes: Record<string, { width: number; height: number }> = {}
    panels.forEach((panel) => {
      defaultSizes[panel.id] = {
        width: panel.defaultWidth || 300,
        height: panel.defaultHeight || 400,
      }
    })
    setPanelSizes(defaultSizes)
    setCollapsedPanels(new Set())
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Resizable Panels</h3>
          <p className="text-sm text-muted-foreground">Drag the edges to resize panels</p>
        </div>
        <Button onClick={resetSizes} variant="outline" size="sm" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset Layout
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Horizontal Layout */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Horizontal Resize</h4>
          <div className="flex gap-2 overflow-hidden">
            {panels.slice(0, 2).map((panel, index) => {
              const isCollapsed = collapsedPanels.has(panel.id)
              const size = panelSizes[panel.id]

              return (
                <div key={panel.id} className="flex">
                  <Card
                    className="flex-shrink-0 transition-all duration-200"
                    style={{
                      width: isCollapsed ? "auto" : `${size.width}px`,
                      height: "300px",
                    }}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <panel.icon className="h-4 w-4" />
                          <CardTitle className="text-sm">{panel.title}</CardTitle>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => toggleCollapse(panel.id)}
                          >
                            {isCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    {!isCollapsed && <CardContent className="pt-0 h-full overflow-auto">{panel.content}</CardContent>}
                  </Card>

                  {index < panels.slice(0, 2).length - 1 && !isCollapsed && (
                    <div
                      className="w-1 bg-border hover:bg-primary cursor-col-resize flex-shrink-0 transition-colors"
                      onMouseDown={(e) => handleMouseDown(e, panel.id, "horizontal")}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Vertical Layout */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Vertical Resize</h4>
          <div className="space-y-2">
            {panels.slice(1, 3).map((panel, index) => {
              const isCollapsed = collapsedPanels.has(panel.id)
              const size = panelSizes[panel.id]

              return (
                <div key={panel.id}>
                  <Card
                    className="transition-all duration-200"
                    style={{
                      height: isCollapsed ? "auto" : `${size.height}px`,
                    }}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <panel.icon className="h-4 w-4" />
                          <CardTitle className="text-sm">{panel.title}</CardTitle>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => toggleCollapse(panel.id)}
                          >
                            {isCollapsed ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    {!isCollapsed && <CardContent className="pt-0 overflow-auto">{panel.content}</CardContent>}
                  </Card>

                  {index < panels.slice(1, 3).length - 1 && !isCollapsed && (
                    <div
                      className="h-1 bg-border hover:bg-primary cursor-row-resize transition-colors"
                      onMouseDown={(e) => handleMouseDown(e, panel.id, "vertical")}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Panel Size Info */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Panel Sizes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {panels.map((panel) => {
              const size = panelSizes[panel.id]
              const isCollapsed = collapsedPanels.has(panel.id)

              return (
                <div key={panel.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                  <div className="flex items-center gap-2">
                    <panel.icon className="h-4 w-4" />
                    <span>{panel.title}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {isCollapsed ? <Badge variant="secondary">Collapsed</Badge> : `${size.width}×${size.height}`}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Eye, Split, RotateCcw, FileText, Smartphone, Tablet, Monitor, Settings } from "lucide-react"

const sampleCode = `import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Counter Example</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary">
            {count}
          </div>
          <p className="text-muted-foreground">Current count</p>
        </div>
        
        <div className="flex gap-2 justify-center">
          <Button 
            variant="outline" 
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setCount(0)}
          >
            Reset
          </Button>
          <Button 
            onClick={() => setCount(count + 1)}
          >
            Increase
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}`

const sampleMarkdown = `# Welcome to DevBits

This is a **markdown editor** with live preview functionality.

## Features

- Real-time preview
- Syntax highlighting
- Split view layout
- Responsive design

### Code Example

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))
\`\`\`

### Task List

- [x] Implement split view
- [x] Add markdown support
- [ ] Add syntax highlighting
- [ ] Add export functionality

> This is a blockquote with some important information.

### Table Example

| Feature | Status | Priority |
|---------|--------|----------|
| Split View | ✅ Done | High |
| Live Preview | ✅ Done | High |
| Export | ⏳ Pending | Medium |`

interface ViewMode {
  id: string
  name: string
  icon: React.ElementType
  width: string
}

const viewModes: ViewMode[] = [
  { id: "mobile", name: "Mobile", icon: Smartphone, width: "375px" },
  { id: "tablet", name: "Tablet", icon: Tablet, width: "768px" },
  { id: "desktop", name: "Desktop", icon: Monitor, width: "100%" },
]

export function SplitView() {
  const [splitRatio, setSplitRatio] = useState(50)
  const [activeTab, setActiveTab] = useState("code")
  const [viewMode, setViewMode] = useState("desktop")
  const [isResizing, setIsResizing] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsResizing(true)

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const newRatio = ((e.clientX - rect.left) / rect.width) * 100
      setSplitRatio(Math.max(20, Math.min(80, newRatio)))
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }, [])

  const resetSplit = () => {
    setSplitRatio(50)
  }

  const renderPreview = () => {
    if (activeTab === "code") {
      return (
        <div className="h-full bg-muted/30 rounded-md p-4">
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">0</div>
              <p className="text-muted-foreground">Current count</p>
            </div>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" size="sm">
                Decrease
              </Button>
              <Button variant="outline" size="sm">
                Reset
              </Button>
              <Button size="sm">Increase</Button>
            </div>
          </div>
        </div>
      )
    } else {
      return (
        <div className="h-full bg-background rounded-md p-4 prose prose-sm max-w-none">
          <h1>Welcome to DevBits</h1>
          <p>
            This is a <strong>markdown editor</strong> with live preview functionality.
          </p>
          <h2>Features</h2>
          <ul>
            <li>Real-time preview</li>
            <li>Syntax highlighting</li>
            <li>Split view layout</li>
            <li>Responsive design</li>
          </ul>
          <h3>Code Example</h3>
          <pre className="bg-muted p-3 rounded text-sm">
            <code>{`function greet(name) {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))`}</code>
          </pre>
          <blockquote className="border-l-4 border-primary pl-4 italic">
            This is a blockquote with some important information.
          </blockquote>
        </div>
      )
    }
  }

  const currentViewMode = viewModes.find((mode) => mode.id === viewMode)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Split View Editor</h3>
          <p className="text-sm text-muted-foreground">Code editor with live preview</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 border rounded-md p-1">
            {viewModes.map((mode) => (
              <Button
                key={mode.id}
                variant={viewMode === mode.id ? "default" : "ghost"}
                size="sm"
                className="h-8 px-2"
                onClick={() => setViewMode(mode.id)}
              >
                <mode.icon className="h-4 w-4" />
              </Button>
            ))}
          </div>
          <Button onClick={resetSplit} variant="outline" size="sm" className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Split className="h-4 w-4" />
              <CardTitle className="text-sm">Editor & Preview</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {Math.round(splitRatio)}% / {Math.round(100 - splitRatio)}%
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {currentViewMode?.name}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="px-6 pt-2">
              <TabsList>
                <TabsTrigger value="code" className="gap-2">
                  <Code className="h-4 w-4" />
                  React Component
                </TabsTrigger>
                <TabsTrigger value="markdown" className="gap-2">
                  <FileText className="h-4 w-4" />
                  Markdown
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6 pt-4">
              <div
                ref={containerRef}
                className="flex h-[500px] border rounded-md overflow-hidden"
                style={{ maxWidth: currentViewMode?.width }}
              >
                {/* Editor Panel */}
                <div className="flex flex-col border-r" style={{ width: `${splitRatio}%` }}>
                  <div className="flex items-center justify-between p-3 border-b bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Code className="h-4 w-4" />
                      <span className="text-sm font-medium">Editor</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {activeTab === "code" ? "TSX" : "MD"}
                    </Badge>
                  </div>
                  <div className="flex-1 p-4 overflow-auto">
                    <TabsContent value="code" className="mt-0">
                      <pre className="text-sm font-mono whitespace-pre-wrap">
                        <code>{sampleCode}</code>
                      </pre>
                    </TabsContent>
                    <TabsContent value="markdown" className="mt-0">
                      <pre className="text-sm font-mono whitespace-pre-wrap">
                        <code>{sampleMarkdown}</code>
                      </pre>
                    </TabsContent>
                  </div>
                </div>

                {/* Resize Handle */}
                <div
                  className={`w-1 bg-border hover:bg-primary cursor-col-resize transition-colors ${
                    isResizing ? "bg-primary" : ""
                  }`}
                  onMouseDown={handleMouseDown}
                />

                {/* Preview Panel */}
                <div className="flex flex-col" style={{ width: `${100 - splitRatio}%` }}>
                  <div className="flex items-center justify-between p-3 border-b bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <span className="text-sm font-medium">Preview</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Live
                    </Badge>
                  </div>
                  <div className="flex-1 p-4 overflow-auto">{renderPreview()}</div>
                </div>
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {/* Split Controls */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Split Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium min-w-0">Split Ratio:</span>
              <div className="flex-1">
                <input
                  type="range"
                  min="20"
                  max="80"
                  value={splitRatio}
                  onChange={(e) => setSplitRatio(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <span className="text-sm text-muted-foreground min-w-0">{Math.round(splitRatio)}%</span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setSplitRatio(25)}>
                25/75
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSplitRatio(50)}>
                50/50
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSplitRatio(75)}>
                75/25
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

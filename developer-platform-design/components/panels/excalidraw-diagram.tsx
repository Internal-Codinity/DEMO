"use client"

import { useState, useEffect } from "react"
import {
  Save,
  Download,
  Share,
  Trash,
  Undo,
  Redo,
  Square,
  Circle,
  ArrowRight,
  Pencil,
  Type,
  ImageIcon,
  Lock,
  Unlock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ScrollArea } from "@/components/ui/scroll-area"

// Sample diagram templates
const templates = [
  { id: "blank", name: "Blank Canvas", thumbnail: "/placeholder.svg?height=60&width=80" },
  { id: "flowchart", name: "Flowchart", thumbnail: "/placeholder.svg?height=60&width=80" },
  { id: "wireframe", name: "Wireframe", thumbnail: "/placeholder.svg?height=60&width=80" },
  { id: "erd", name: "ER Diagram", thumbnail: "/placeholder.svg?height=60&width=80" },
  { id: "mindmap", name: "Mind Map", thumbnail: "/placeholder.svg?height=60&width=80" },
  { id: "uml", name: "UML Diagram", thumbnail: "/placeholder.svg?height=60&width=80" },
]

interface ExcalidrawDiagramProps {
  initialData?: string
  readOnly?: boolean
}

export function ExcalidrawDiagram({ initialData, readOnly = false }: ExcalidrawDiagramProps) {
  const [activeTab, setActiveTab] = useState("draw")
  const [selectedTool, setSelectedTool] = useState("select")
  const [strokeWidth, setStrokeWidth] = useState(2)
  const [strokeColor, setStrokeColor] = useState("#000000")
  const [fillColor, setFillColor] = useState("transparent")
  const [fontSize, setFontSize] = useState(16)
  const [isLocked, setIsLocked] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)

  // Simulate canvas initialization
  useEffect(() => {
    // In a real implementation, this would initialize the Excalidraw component
    const canvas = document.getElementById("excalidraw-canvas") as HTMLCanvasElement
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Clear canvas
    ctx.fillStyle = "#f8f9fa"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "#e9ecef"
    ctx.lineWidth = 1

    const gridSize = 20
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }

    // Draw some sample shapes
    // Rectangle
    ctx.strokeStyle = "#1e88e5"
    ctx.lineWidth = 2
    ctx.strokeRect(100, 100, 150, 100)

    // Circle
    ctx.beginPath()
    ctx.arc(350, 150, 50, 0, 2 * Math.PI)
    ctx.strokeStyle = "#43a047"
    ctx.stroke()

    // Arrow
    ctx.beginPath()
    ctx.moveTo(250, 150)
    ctx.lineTo(300, 150)
    ctx.strokeStyle = "#e53935"
    ctx.lineWidth = 2
    ctx.stroke()

    // Arrow head
    ctx.beginPath()
    ctx.moveTo(300, 150)
    ctx.lineTo(290, 145)
    ctx.lineTo(290, 155)
    ctx.closePath()
    ctx.fillStyle = "#e53935"
    ctx.fill()

    // Text
    ctx.font = "16px sans-serif"
    ctx.fillStyle = "#212121"
    ctx.fillText("Start", 150, 150)
    ctx.fillText("End", 350, 150)
  }, [])

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Diagram Editor</CardTitle>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-8">
              <Save className="mr-2 h-3.5 w-3.5" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Download className="mr-2 h-3.5 w-3.5" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Share className="mr-2 h-3.5 w-3.5" />
              Share
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {showTemplates ? (
          <div className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium">Choose a Template</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowTemplates(false)}>
                Cancel
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="cursor-pointer rounded-md border border-border p-2 hover:border-primary"
                  onClick={() => setShowTemplates(false)}
                >
                  <div className="mb-2 flex items-center justify-center rounded bg-secondary p-2">
                    <img src={template.thumbnail || "/placeholder.svg"} alt={template.name} className="h-15 w-20" />
                  </div>
                  <p className="text-center text-sm">{template.name}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(100%-2.5rem)]">
            {/* Left Toolbar */}
            <div className="w-12 border-r border-border">
              <div className="flex flex-col items-center gap-1 p-2">
                <ToggleGroup
                  type="single"
                  value={selectedTool}
                  onValueChange={(value) => value && setSelectedTool(value)}
                  className="flex flex-col"
                >
                  <ToggleGroupItem value="select" aria-label="Select" className="h-8 w-8 p-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
                    </svg>
                  </ToggleGroupItem>
                  <ToggleGroupItem value="rectangle" aria-label="Rectangle" className="h-8 w-8 p-0">
                    <Square className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="circle" aria-label="Circle" className="h-8 w-8 p-0">
                    <Circle className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="arrow" aria-label="Arrow" className="h-8 w-8 p-0">
                    <ArrowRight className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="draw" aria-label="Draw" className="h-8 w-8 p-0">
                    <Pencil className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="text" aria-label="Text" className="h-8 w-8 p-0">
                    <Type className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="image" aria-label="Image" className="h-8 w-8 p-0">
                    <ImageIcon className="h-4 w-4" />
                  </ToggleGroupItem>
                </ToggleGroup>

                <div className="mt-auto flex flex-col gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsLocked(!isLocked)}>
                    {isLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Undo className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Redo className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Canvas */}
            <div className="relative flex-1">
              <canvas id="excalidraw-canvas" className="h-full w-full"></canvas>
            </div>

            {/* Right Properties Panel */}
            <div className="w-60 border-l border-border">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="draw">Style</TabsTrigger>
                  <TabsTrigger value="layers">Layers</TabsTrigger>
                </TabsList>
                <TabsContent value="draw" className="p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium">Stroke Width</label>
                      <Slider
                        value={[strokeWidth]}
                        min={1}
                        max={10}
                        step={1}
                        onValueChange={(value) => setStrokeWidth(value[0])}
                      />
                      <div className="mt-1 text-right text-xs text-muted-foreground">{strokeWidth}px</div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">Stroke Color</label>
                      <div className="flex gap-2">
                        {["#000000", "#e53935", "#43a047", "#1e88e5", "#fdd835", "#8e24aa"].map((color) => (
                          <button
                            key={color}
                            className={`h-6 w-6 rounded-full ${
                              strokeColor === color ? "ring-2 ring-primary ring-offset-2" : ""
                            }`}
                            style={{ backgroundColor: color }}
                            onClick={() => setStrokeColor(color)}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">Fill Color</label>
                      <div className="flex gap-2">
                        {["transparent", "#ffcdd2", "#c8e6c9", "#bbdefb", "#fff9c4", "#e1bee7"].map((color) => (
                          <button
                            key={color}
                            className={`h-6 w-6 rounded-full ${
                              fillColor === color ? "ring-2 ring-primary ring-offset-2" : ""
                            } ${color === "transparent" ? "bg-transparent ring-1 ring-border" : ""}`}
                            style={{ backgroundColor: color }}
                            onClick={() => setFillColor(color)}
                          />
                        ))}
                      </div>
                    </div>

                    {selectedTool === "text" && (
                      <div>
                        <label className="mb-2 block text-sm font-medium">Font Size</label>
                        <Select
                          value={fontSize.toString()}
                          onValueChange={(value) => setFontSize(Number.parseInt(value))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select font size" />
                          </SelectTrigger>
                          <SelectContent>
                            {[12, 14, 16, 18, 20, 24, 28, 32].map((size) => (
                              <SelectItem key={size} value={size.toString()}>
                                {size}px
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <div>
                      <Button variant="outline" className="w-full" onClick={() => setShowTemplates(true)}>
                        Choose Template
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="layers" className="p-0">
                  <ScrollArea className="h-[calc(100vh-12rem)]">
                    <div className="p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-sm font-medium">Layers</h3>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                          Add Layer
                        </Button>
                      </div>
                      <div className="space-y-1">
                        {["Rectangle", "Circle", "Arrow", "Text: Start", "Text: End"].map((layer, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-md p-2 hover:bg-secondary"
                          >
                            <div className="flex items-center">
                              <div
                                className={`mr-2 h-3 w-3 rounded-full ${
                                  index === 0
                                    ? "bg-blue-500"
                                    : index === 1
                                      ? "bg-green-500"
                                      : index === 2
                                        ? "bg-red-500"
                                        : "bg-gray-500"
                                }`}
                              ></div>
                              <span className="text-sm">{layer}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M12 19V5" />
                                  <path d="M5 12l7-7 7 7" />
                                </svg>
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M12 5v14" />
                                  <path d="M19 12l-7 7-7-7" />
                                </svg>
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M18 6 6 18" />
                                  <path d="m6 6 12 12" />
                                </svg>
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

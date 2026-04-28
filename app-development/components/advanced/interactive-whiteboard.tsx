"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import {
  Pen,
  Eraser,
  Square,
  Circle,
  ArrowRight,
  Type,
  ImageIcon,
  Undo,
  Redo,
  Trash2,
  Save,
  Download,
  Upload,
  Palette,
  MousePointer,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Copy,
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Grid,
  Ruler,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface DrawingTool {
  type: "pen" | "eraser" | "rectangle" | "circle" | "arrow" | "text" | "image" | "select"
  size: number
  color: string
  opacity: number
}

interface DrawingElement {
  id: string
  type: DrawingTool["type"]
  points: { x: number; y: number }[]
  color: string
  size: number
  opacity: number
  text?: string
  fontSize?: number
  locked: boolean
  layerId: string
  timestamp: number
}

interface Layer {
  id: string
  name: string
  visible: boolean
  locked: boolean
  opacity: number
  elements: DrawingElement[]
}

interface WhiteboardState {
  elements: DrawingElement[]
  layers: Layer[]
  activeLayerId: string
  history: DrawingElement[][]
  historyIndex: number
  zoom: number
  pan: { x: number; y: number }
  gridEnabled: boolean
  snapToGrid: boolean
  rulerEnabled: boolean
}

export default function InteractiveWhiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentTool, setCurrentTool] = useState<DrawingTool>({
    type: "pen",
    size: 3,
    color: "#000000",
    opacity: 1,
  })

  const [whiteboardState, setWhiteboardState] = useState<WhiteboardState>({
    elements: [],
    layers: [
      { id: "layer1", name: "Background", visible: true, locked: false, opacity: 1, elements: [] },
      { id: "layer2", name: "Main", visible: true, locked: false, opacity: 1, elements: [] },
    ],
    activeLayerId: "layer2",
    history: [[]],
    historyIndex: 0,
    zoom: 1,
    pan: { x: 0, y: 0 },
    gridEnabled: false,
    snapToGrid: false,
    rulerEnabled: false,
  })

  const [selectedElements, setSelectedElements] = useState<string[]>([])
  const [collaborators, setCollaborators] = useState([
    { id: "1", name: "Alice", color: "#ff6b6b", cursor: { x: 100, y: 100 } },
    { id: "2", name: "Bob", color: "#4ecdc4", cursor: { x: 200, y: 150 } },
  ])
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [textInput, setTextInput] = useState("")
  const [isAddingText, setIsAddingText] = useState(false)
  const [textPosition, setTextPosition] = useState({ x: 0, y: 0 })

  const colors = [
    "#000000",
    "#ffffff",
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#96ceb4",
    "#ffeaa7",
    "#dda0dd",
    "#98d8c8",
    "#f7dc6f",
  ]

  const tools = [
    { type: "select" as const, icon: MousePointer, label: "Select" },
    { type: "pen" as const, icon: Pen, label: "Pen" },
    { type: "eraser" as const, icon: Eraser, label: "Eraser" },
    { type: "rectangle" as const, icon: Square, label: "Rectangle" },
    { type: "circle" as const, icon: Circle, label: "Circle" },
    { type: "arrow" as const, icon: ArrowRight, label: "Arrow" },
    { type: "text" as const, icon: Type, label: "Text" },
    { type: "image" as const, icon: ImageIcon, label: "Image" },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth * window.devicePixelRatio
    canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw grid if enabled
    if (whiteboardState.gridEnabled) {
      drawGrid(ctx, canvas)
    }

    // Draw all elements from all visible layers
    whiteboardState.layers
      .filter((layer) => layer.visible)
      .forEach((layer) => {
        layer.elements.forEach((element) => {
          drawElement(ctx, element)
        })
      })

    // Draw collaborator cursors
    collaborators.forEach((collaborator) => {
      drawCollaboratorCursor(ctx, collaborator)
    })

    // Draw selection boxes
    selectedElements.forEach((elementId) => {
      const element = whiteboardState.elements.find((el) => el.id === elementId)
      if (element) {
        drawSelectionBox(ctx, element)
      }
    })
  }, [whiteboardState, selectedElements, collaborators])

  const drawGrid = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const gridSize = 20 * whiteboardState.zoom
    ctx.strokeStyle = "#e0e0e0"
    ctx.lineWidth = 0.5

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
  }

  const drawElement = (ctx: CanvasRenderingContext2D, element: DrawingElement) => {
    ctx.globalAlpha = element.opacity
    ctx.strokeStyle = element.color
    ctx.fillStyle = element.color
    ctx.lineWidth = element.size
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    switch (element.type) {
      case "pen":
        if (element.points.length > 1) {
          ctx.beginPath()
          ctx.moveTo(element.points[0].x, element.points[0].y)
          for (let i = 1; i < element.points.length; i++) {
            ctx.lineTo(element.points[i].x, element.points[i].y)
          }
          ctx.stroke()
        }
        break

      case "rectangle":
        if (element.points.length >= 2) {
          const start = element.points[0]
          const end = element.points[element.points.length - 1]
          ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y)
        }
        break

      case "circle":
        if (element.points.length >= 2) {
          const start = element.points[0]
          const end = element.points[element.points.length - 1]
          const radius = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2))
          ctx.beginPath()
          ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI)
          ctx.stroke()
        }
        break

      case "arrow":
        if (element.points.length >= 2) {
          const start = element.points[0]
          const end = element.points[element.points.length - 1]
          drawArrow(ctx, start.x, start.y, end.x, end.y)
        }
        break

      case "text":
        if (element.text && element.points.length > 0) {
          ctx.font = `${element.fontSize || 16}px Arial`
          ctx.fillText(element.text, element.points[0].x, element.points[0].y)
        }
        break
    }

    ctx.globalAlpha = 1
  }

  const drawArrow = (ctx: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number) => {
    const headLength = 15
    const angle = Math.atan2(toY - fromY, toX - fromX)

    // Draw line
    ctx.beginPath()
    ctx.moveTo(fromX, fromY)
    ctx.lineTo(toX, toY)
    ctx.stroke()

    // Draw arrowhead
    ctx.beginPath()
    ctx.moveTo(toX, toY)
    ctx.lineTo(toX - headLength * Math.cos(angle - Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6))
    ctx.moveTo(toX, toY)
    ctx.lineTo(toX - headLength * Math.cos(angle + Math.PI / 6), toY - headLength * Math.sin(angle + Math.PI / 6))
    ctx.stroke()
  }

  const drawCollaboratorCursor = (ctx: CanvasRenderingContext2D, collaborator: any) => {
    ctx.fillStyle = collaborator.color
    ctx.beginPath()
    ctx.arc(collaborator.cursor.x, collaborator.cursor.y, 5, 0, 2 * Math.PI)
    ctx.fill()

    // Draw name label
    ctx.fillStyle = "#000000"
    ctx.font = "12px Arial"
    ctx.fillText(collaborator.name, collaborator.cursor.x + 10, collaborator.cursor.y - 10)
  }

  const drawSelectionBox = (ctx: CanvasRenderingContext2D, element: DrawingElement) => {
    if (element.points.length === 0) return

    const minX = Math.min(...element.points.map((p) => p.x))
    const maxX = Math.max(...element.points.map((p) => p.x))
    const minY = Math.min(...element.points.map((p) => p.y))
    const maxY = Math.max(...element.points.map((p) => p.y))

    ctx.strokeStyle = "#007bff"
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    ctx.strokeRect(minX - 5, minY - 5, maxX - minX + 10, maxY - minY + 10)
    ctx.setLineDash([])
  }

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left) / whiteboardState.zoom - whiteboardState.pan.x,
      y: (e.clientY - rect.top) / whiteboardState.zoom - whiteboardState.pan.y,
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getMousePos(e)

    if (currentTool.type === "text") {
      setIsAddingText(true)
      setTextPosition(pos)
      return
    }

    setIsDrawing(true)

    const newElement: DrawingElement = {
      id: Date.now().toString(),
      type: currentTool.type,
      points: [pos],
      color: currentTool.color,
      size: currentTool.size,
      opacity: currentTool.opacity,
      locked: false,
      layerId: whiteboardState.activeLayerId,
      timestamp: Date.now(),
    }

    setWhiteboardState((prev) => ({
      ...prev,
      elements: [...prev.elements, newElement],
    }))
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const pos = getMousePos(e)

    setWhiteboardState((prev) => {
      const newElements = [...prev.elements]
      const currentElement = newElements[newElements.length - 1]

      if (currentTool.type === "pen" || currentTool.type === "eraser") {
        currentElement.points.push(pos)
      } else {
        // For shapes, update the end point
        currentElement.points = [currentElement.points[0], pos]
      }

      return { ...prev, elements: newElements }
    })
  }

  const stopDrawing = () => {
    if (!isDrawing) return

    setIsDrawing(false)

    // Add to history for undo/redo
    setWhiteboardState((prev) => ({
      ...prev,
      history: [...prev.history.slice(0, prev.historyIndex + 1), prev.elements],
      historyIndex: prev.historyIndex + 1,
    }))
  }

  const addText = () => {
    if (!textInput.trim()) return

    const newElement: DrawingElement = {
      id: Date.now().toString(),
      type: "text",
      points: [textPosition],
      color: currentTool.color,
      size: currentTool.size,
      opacity: currentTool.opacity,
      text: textInput,
      fontSize: currentTool.size * 4,
      locked: false,
      layerId: whiteboardState.activeLayerId,
      timestamp: Date.now(),
    }

    setWhiteboardState((prev) => ({
      ...prev,
      elements: [...prev.elements, newElement],
    }))

    setTextInput("")
    setIsAddingText(false)
  }

  const undo = () => {
    setWhiteboardState((prev) => {
      if (prev.historyIndex > 0) {
        return {
          ...prev,
          elements: prev.history[prev.historyIndex - 1],
          historyIndex: prev.historyIndex - 1,
        }
      }
      return prev
    })
  }

  const redo = () => {
    setWhiteboardState((prev) => {
      if (prev.historyIndex < prev.history.length - 1) {
        return {
          ...prev,
          elements: prev.history[prev.historyIndex + 1],
          historyIndex: prev.historyIndex + 1,
        }
      }
      return prev
    })
  }

  const clearCanvas = () => {
    setWhiteboardState((prev) => ({
      ...prev,
      elements: [],
      history: [...prev.history, []],
      historyIndex: prev.historyIndex + 1,
    }))
  }

  const saveWhiteboard = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement("a")
    link.download = `whiteboard-${Date.now()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const zoomIn = () => {
    setWhiteboardState((prev) => ({
      ...prev,
      zoom: Math.min(prev.zoom * 1.2, 5),
    }))
  }

  const zoomOut = () => {
    setWhiteboardState((prev) => ({
      ...prev,
      zoom: Math.max(prev.zoom / 1.2, 0.1),
    }))
  }

  const resetZoom = () => {
    setWhiteboardState((prev) => ({
      ...prev,
      zoom: 1,
      pan: { x: 0, y: 0 },
    }))
  }

  const addLayer = () => {
    const newLayer: Layer = {
      id: `layer${Date.now()}`,
      name: `Layer ${whiteboardState.layers.length + 1}`,
      visible: true,
      locked: false,
      opacity: 1,
      elements: [],
    }

    setWhiteboardState((prev) => ({
      ...prev,
      layers: [...prev.layers, newLayer],
      activeLayerId: newLayer.id,
    }))
  }

  const toggleLayerVisibility = (layerId: string) => {
    setWhiteboardState((prev) => ({
      ...prev,
      layers: prev.layers.map((layer) => (layer.id === layerId ? { ...layer, visible: !layer.visible } : layer)),
    }))
  }

  const toggleLayerLock = (layerId: string) => {
    setWhiteboardState((prev) => ({
      ...prev,
      layers: prev.layers.map((layer) => (layer.id === layerId ? { ...layer, locked: !layer.locked } : layer)),
    }))
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Toolbar */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
        {tools.map((tool) => (
          <Button
            key={tool.type}
            variant={currentTool.type === tool.type ? "default" : "ghost"}
            size="sm"
            className="w-12 h-12 p-0"
            onClick={() => setCurrentTool((prev) => ({ ...prev, type: tool.type }))}
            title={tool.label}
          >
            <tool.icon className="h-5 w-5" />
          </Button>
        ))}

        <div className="border-t border-gray-200 pt-2 space-y-2">
          <Button variant="ghost" size="sm" className="w-12 h-12 p-0" onClick={undo} title="Undo">
            <Undo className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" className="w-12 h-12 p-0" onClick={redo} title="Redo">
            <Redo className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" className="w-12 h-12 p-0" onClick={clearCanvas} title="Clear">
            <Trash2 className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" className="w-12 h-12 p-0" onClick={saveWhiteboard} title="Save">
            <Save className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Color Picker */}
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-8 h-8 p-0 border-2"
                  style={{ backgroundColor: currentTool.color }}
                  onClick={() => setShowColorPicker(!showColorPicker)}
                >
                  <Palette className="h-4 w-4" style={{ color: currentTool.color === "#ffffff" ? "#000" : "#fff" }} />
                </Button>
                {showColorPicker && (
                  <div className="absolute top-10 left-0 bg-white border border-gray-200 rounded-lg p-3 shadow-lg z-10">
                    <div className="grid grid-cols-5 gap-2 mb-3">
                      {colors.map((color) => (
                        <button
                          key={color}
                          className="w-6 h-6 rounded border-2 border-gray-300 hover:border-gray-500"
                          style={{ backgroundColor: color }}
                          onClick={() => {
                            setCurrentTool((prev) => ({ ...prev, color }))
                            setShowColorPicker(false)
                          }}
                        />
                      ))}
                    </div>
                    <Input
                      type="color"
                      value={currentTool.color}
                      onChange={(e) => setCurrentTool((prev) => ({ ...prev, color: e.target.value }))}
                      className="w-full h-8"
                    />
                  </div>
                )}
              </div>

              {/* Brush Size */}
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Size:</span>
                <Slider
                  value={[currentTool.size]}
                  onValueChange={(value) => setCurrentTool((prev) => ({ ...prev, size: value[0] }))}
                  max={50}
                  min={1}
                  step={1}
                  className="w-24"
                />
                <span className="text-sm text-gray-600 w-8">{currentTool.size}</span>
              </div>

              {/* Opacity */}
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Opacity:</span>
                <Slider
                  value={[currentTool.opacity * 100]}
                  onValueChange={(value) => setCurrentTool((prev) => ({ ...prev, opacity: value[0] / 100 }))}
                  max={100}
                  min={10}
                  step={10}
                  className="w-24"
                />
                <span className="text-sm text-gray-600 w-12">{Math.round(currentTool.opacity * 100)}%</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Zoom Controls */}
              <Button variant="outline" size="sm" onClick={zoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium w-16 text-center">{Math.round(whiteboardState.zoom * 100)}%</span>
              <Button variant="outline" size="sm" onClick={zoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={resetZoom}>
                <RotateCcw className="h-4 w-4" />
              </Button>

              {/* Grid Toggle */}
              <Button
                variant={whiteboardState.gridEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => setWhiteboardState((prev) => ({ ...prev, gridEnabled: !prev.gridEnabled }))}
              >
                <Grid className="h-4 w-4" />
              </Button>

              {/* Ruler Toggle */}
              <Button
                variant={whiteboardState.rulerEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => setWhiteboardState((prev) => ({ ...prev, rulerEnabled: !prev.rulerEnabled }))}
              >
                <Ruler className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            style={{
              transform: `scale(${whiteboardState.zoom}) translate(${whiteboardState.pan.x}px, ${whiteboardState.pan.y}px)`,
              transformOrigin: "0 0",
            }}
          />

          {/* Collaborator Indicators */}
          <div className="absolute top-4 left-4 space-y-2">
            {collaborators.map((collaborator) => (
              <div
                key={collaborator.id}
                className="flex items-center space-x-2 bg-white rounded-full px-3 py-1 shadow-md"
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: collaborator.color }} />
                <span className="text-sm font-medium">{collaborator.name}</span>
              </div>
            ))}
          </div>

          {/* Text Input Modal */}
          {isAddingText && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <div className="bg-white rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold">Add Text</h3>
                <Input
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Enter text..."
                  autoFocus
                  onKeyPress={(e) => e.key === "Enter" && addText()}
                />
                <div className="flex space-x-2">
                  <Button onClick={addText} disabled={!textInput.trim()}>
                    Add Text
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddingText(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        <Tabs defaultValue="layers" className="flex-1">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="layers">Layers</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="layers" className="flex-1 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Layers</h3>
              <Button size="sm" onClick={addLayer}>
                <Layers className="h-4 w-4 mr-2" />
                Add Layer
              </Button>
            </div>

            <div className="space-y-2">
              {whiteboardState.layers.map((layer) => (
                <div
                  key={layer.id}
                  className={`p-3 border rounded-lg ${
                    layer.id === whiteboardState.activeLayerId ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                  onClick={() => setWhiteboardState((prev) => ({ ...prev, activeLayerId: layer.id }))}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{layer.name}</span>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-6 h-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleLayerVisibility(layer.id)
                        }}
                      >
                        {layer.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-6 h-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleLayerLock(layer.id)
                        }}
                      >
                        {layer.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-600">Opacity:</span>
                      <Slider
                        value={[layer.opacity * 100]}
                        onValueChange={(value) => {
                          setWhiteboardState((prev) => ({
                            ...prev,
                            layers: prev.layers.map((l) => (l.id === layer.id ? { ...l, opacity: value[0] / 100 } : l)),
                          }))
                        }}
                        max={100}
                        min={0}
                        step={10}
                        className="flex-1"
                      />
                      <span className="text-xs text-gray-600 w-8">{Math.round(layer.opacity * 100)}%</span>
                    </div>
                  </div>
                  <div className="mt-1 text-xs text-gray-500">{layer.elements.length} elements</div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="flex-1 p-4 space-y-4">
            <h3 className="font-semibold">History</h3>
            <div className="space-y-2">
              {whiteboardState.history.map((state, index) => (
                <div
                  key={index}
                  className={`p-2 border rounded cursor-pointer ${
                    index === whiteboardState.historyIndex ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                  onClick={() => {
                    setWhiteboardState((prev) => ({
                      ...prev,
                      elements: state,
                      historyIndex: index,
                    }))
                  }}
                >
                  <div className="text-sm font-medium">State {index + 1}</div>
                  <div className="text-xs text-gray-600">{state.length} elements</div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="export" className="flex-1 p-4 space-y-4">
            <h3 className="font-semibold">Export & Share</h3>

            <div className="space-y-3">
              <Button className="w-full" onClick={saveWhiteboard}>
                <Download className="h-4 w-4 mr-2" />
                Download as PNG
              </Button>

              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Export as PDF
              </Button>

              <Button variant="outline" className="w-full">
                <Copy className="h-4 w-4 mr-2" />
                Copy Share Link
              </Button>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Whiteboard Stats</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Elements:</span>
                  <span className="font-medium">{whiteboardState.elements.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Layer:</span>
                  <span className="font-medium">
                    {whiteboardState.layers.find((l) => l.id === whiteboardState.activeLayerId)?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Zoom Level:</span>
                  <span className="font-medium">{Math.round(whiteboardState.zoom * 100)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Collaborators:</span>
                  <span className="font-medium">{collaborators.length}</span>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Users, Info, Filter, BarChart3 } from "lucide-react"
import { collabData } from "@/lib/profile-data/collab-data"

export function ProfileCollabHeatmap() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedCollaborator, setSelectedCollaborator] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"grid" | "network">("grid")

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (!parent) return

      canvas.width = parent.clientWidth
      canvas.height = 200

      // Redraw when resized
      if (viewMode === "grid") {
        drawCollabHeatmap(ctx, canvas.width, canvas.height)
      } else {
        drawCollabNetwork(ctx, canvas.width, canvas.height)
      }
    }

    // Initial resize
    resizeCanvas()

    // Listen for window resize
    window.addEventListener("resize", resizeCanvas)

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [viewMode])

  // Function to draw the collaboration heatmap
  const drawCollabHeatmap = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    // Get top collaborators (first 8)
    const collaborators = collabData.collaborators.slice(0, 8)

    // Calculate grid dimensions
    const gridSize = Math.ceil(Math.sqrt(collaborators.length))
    const cellSize = Math.min(width, height) / (gridSize + 1)
    const startX = (width - cellSize * gridSize) / 2
    const startY = (height - cellSize * gridSize) / 2

    // Draw grid
    collaborators.forEach((collab, index) => {
      const row = Math.floor(index / gridSize)
      const col = index % gridSize

      const x = startX + col * cellSize
      const y = startY + row * cellSize

      // Draw cell with color based on strength
      ctx.beginPath()
      ctx.rect(x, y, cellSize, cellSize)

      // Create gradient based on collaboration strength
      const r = Math.round(255 - collab.strength * 200)
      const g = Math.round(100 + collab.strength * 100)
      const b = Math.round(255)
      const a = 0.2 + collab.strength * 0.8

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`
      ctx.fill()

      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw avatar placeholder
      ctx.beginPath()
      ctx.arc(x + cellSize / 2, y + cellSize / 2 - 10, cellSize / 4, 0, Math.PI * 2)
      ctx.fillStyle = "#ffffff"
      ctx.fill()
      ctx.strokeStyle = "#6366F1"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw name
      ctx.font = "10px Inter, sans-serif"
      ctx.fillStyle = "#000000"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(collab.name, x + cellSize / 2, y + cellSize / 2 + 15)

      // Draw strength indicator
      ctx.font = "bold 10px Inter, sans-serif"
      ctx.fillText(`${Math.round(collab.strength * 100)}%`, x + cellSize / 2, y + cellSize / 2 + 30)
    })

    // Add click event listener
    canvasRef.current.onclick = (event) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const rect = canvas.getBoundingClientRect()
      const mouseX = event.clientX - rect.left
      const mouseY = event.clientY - rect.top

      collaborators.forEach((collab, index) => {
        const row = Math.floor(index / gridSize)
        const col = index % gridSize
        const cellX = startX + col * cellSize
        const cellY = startY + row * cellSize

        if (mouseX >= cellX && mouseX <= cellX + cellSize && mouseY >= cellY && mouseY <= cellY + cellSize) {
          setSelectedCollaborator(collab)
        }
      })
    }
  }

  // Function to draw the collaboration network
  const drawCollabNetwork = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) / 3

    // Draw connections first (so they appear behind nodes)
    collabData.collaborationNetwork.forEach((connection) => {
      const sourceIndex = collabData.collaborators.findIndex((c) => c.id === connection.source)
      const targetIndex = collabData.collaborators.findIndex((c) => c.id === connection.target)

      if (sourceIndex !== -1 && targetIndex !== -1) {
        const sourceAngle = (sourceIndex / collabData.collaborators.length) * Math.PI * 2
        const targetAngle = (targetIndex / collabData.collaborators.length) * Math.PI * 2

        const sourceX = centerX + Math.cos(sourceAngle) * radius
        const sourceY = centerY + Math.sin(sourceAngle) * radius
        const targetX = centerX + Math.cos(targetAngle) * radius
        const targetY = centerY + Math.sin(targetAngle) * radius

        // Draw connection line with strength as opacity
        ctx.beginPath()
        ctx.moveTo(sourceX, sourceY)
        ctx.lineTo(targetX, targetY)
        ctx.strokeStyle = `rgba(100, 116, 255, ${connection.strength})`
        ctx.lineWidth = connection.strength * 3
        ctx.stroke()
      }
    })

    // Draw nodes
    collabData.collaborators.slice(0, 12).forEach((collab, index) => {
      const angle = (index / collabData.collaborators.length) * Math.PI * 2
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius
      const nodeRadius = 10 + collab.strength * 10

      // Draw node
      ctx.beginPath()
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2)

      // Create gradient based on collaboration strength
      const r = Math.round(255 - collab.strength * 200)
      const g = Math.round(100 + collab.strength * 100)
      const b = Math.round(255)

      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw name
      ctx.font = "9px Inter, sans-serif"
      ctx.fillStyle = "#000000"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      // Position name outside the node
      const nameX = centerX + Math.cos(angle) * (radius + 20)
      const nameY = centerY + Math.sin(angle) * (radius + 20)

      ctx.fillText(collab.name, nameX, nameY)
    })

    // Add click event listener for network view
    canvasRef.current.onclick = (event) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const rect = canvas.getBoundingClientRect()
      const mouseX = event.clientX - rect.left
      const mouseY = event.clientY - rect.top

      collabData.collaborators.slice(0, 12).forEach((collab, index) => {
        const angle = (index / collabData.collaborators.length) * Math.PI * 2
        const x = centerX + Math.cos(angle) * radius
        const y = centerY + Math.sin(angle) * radius
        const nodeRadius = 10 + collab.strength * 10

        // Check if click is within node
        const distance = Math.sqrt(Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2))
        if (distance <= nodeRadius) {
          setSelectedCollaborator(collab)
        }
      })
    }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Users className="mr-2 h-5 w-5 text-indigo-500" />
            <CardTitle className="text-xl font-bold">Collab Heatmap</CardTitle>
          </div>
          <div className="flex space-x-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode("grid")}
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Grid View</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={viewMode === "network" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode("network")}
                  >
                    <BarChart3 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Network View</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click on a collaborator to see details</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
        <CardDescription>Developers you frequently collaborate with</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <canvas ref={canvasRef} className="w-full h-[200px]"></canvas>

          {selectedCollaborator && (
            <div className="absolute top-0 right-0 bg-white/90 backdrop-blur-sm p-3 rounded-md border shadow-sm text-xs w-[180px]">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold">{selectedCollaborator.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 -mr-1 -mt-1"
                  onClick={() => setSelectedCollaborator(null)}
                >
                  ×
                </Button>
              </div>
              <div className="space-y-1">
                <p className="text-gray-600">{selectedCollaborator.role}</p>
                <p className="font-medium">Collaboration: {Math.round(selectedCollaborator.strength * 100)}%</p>
                <p>Projects: {selectedCollaborator.projects?.length || 0}</p>
                <p>Skills: {selectedCollaborator.skills?.slice(0, 2).join(", ")}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

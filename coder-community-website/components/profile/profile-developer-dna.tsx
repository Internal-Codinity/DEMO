"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Share2, Download } from "lucide-react"

export function ProfileDeveloperDna() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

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
      canvas.height = 300

      // Redraw when resized
      drawHexagonalBadge(ctx, canvas.width, canvas.height)
    }

    // Initial resize
    resizeCanvas()

    // Listen for window resize
    window.addEventListener("resize", resizeCanvas)

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  // Function to draw the hexagonal badge
  const drawHexagonalBadge = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2
    const size = Math.min(width, height) * 0.4

    // Draw hexagon
    ctx.beginPath()
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6
      const x = centerX + size * Math.cos(angle)
      const y = centerY + size * Math.sin(angle)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.closePath()

    // Create gradient fill
    const gradient = ctx.createLinearGradient(centerX - size, centerY - size, centerX + size, centerY + size)
    gradient.addColorStop(0, "#8B5CF6")
    gradient.addColorStop(0.5, "#6366F1")
    gradient.addColorStop(1, "#3B82F6")

    ctx.fillStyle = gradient
    ctx.fill()

    // Draw border
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 4
    ctx.stroke()

    // Draw inner hexagon
    ctx.beginPath()
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6
      const x = centerX + size * 0.7 * Math.cos(angle)
      const y = centerY + size * 0.7 * Math.sin(angle)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.closePath()

    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw center icon (simplified code symbol)
    ctx.beginPath()
    ctx.moveTo(centerX - size * 0.2, centerY - size * 0.1)
    ctx.lineTo(centerX, centerY - size * 0.3)
    ctx.lineTo(centerX + size * 0.2, centerY - size * 0.1)
    ctx.lineTo(centerX, centerY + size * 0.3)
    ctx.closePath()

    ctx.fillStyle = "#ffffff"
    ctx.fill()

    // Draw text
    ctx.font = "bold 16px Inter, sans-serif"
    ctx.fillStyle = "#ffffff"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("OPEN SOURCERER", centerX, centerY + size * 1.2)

    // Draw small icons around hexagon
    const iconPositions = [
      { angle: 0, icon: "🚀" },
      { angle: Math.PI / 3, icon: "💻" },
      { angle: (2 * Math.PI) / 3, icon: "🧠" },
      { angle: Math.PI, icon: "🔧" },
      { angle: (4 * Math.PI) / 3, icon: "📊" },
      { angle: (5 * Math.PI) / 3, icon: "🌐" },
    ]

    iconPositions.forEach((pos) => {
      const x = centerX + size * 1.2 * Math.cos(pos.angle - Math.PI / 6)
      const y = centerY + size * 1.2 * Math.sin(pos.angle - Math.PI / 6)

      ctx.font = "20px sans-serif"
      ctx.fillText(pos.icon, x, y)
    })
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold">Developer DNA</CardTitle>
            <CardDescription>Your unique developer identity</CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          <canvas ref={canvasRef} className="w-full h-[200px]"></canvas>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Open Sourcerer</Badge>
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Solo Builder</Badge>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Explorer</Badge>
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Full-Stack</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

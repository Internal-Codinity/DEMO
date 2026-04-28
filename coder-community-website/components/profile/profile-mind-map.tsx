"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ZoomIn, ZoomOut, RotateCw, Maximize2 } from "lucide-react"

export function ProfileMindMap() {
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
      canvas.height = 600

      // Redraw when resized
      drawMindMap(ctx, canvas.width, canvas.height)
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

  // Function to draw the mind map
  const drawMindMap = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2

    // Define nodes
    const mainNode = {
      x: centerX,
      y: centerY,
      radius: 60,
      label: "Developer Skills",
      color: "#8B5CF6",
    }

    const domains = [
      {
        name: "Frontend",
        angle: -Math.PI / 6,
        distance: 200,
        color: "#3B82F6",
        skills: [
          { name: "React", angle: -Math.PI / 4, distance: 100 },
          { name: "TypeScript", angle: -Math.PI / 8, distance: 90 },
          { name: "CSS/Tailwind", angle: 0, distance: 110 },
        ],
      },
      {
        name: "Backend",
        angle: Math.PI / 2,
        distance: 200,
        color: "#10B981",
        skills: [
          { name: "Node.js", angle: Math.PI / 3, distance: 100 },
          { name: "Python", angle: Math.PI / 2, distance: 90 },
          { name: "Databases", angle: (2 * Math.PI) / 3, distance: 110 },
        ],
      },
      {
        name: "DevOps",
        angle: (7 * Math.PI) / 6,
        distance: 200,
        color: "#F59E0B",
        skills: [
          { name: "Docker", angle: (5 * Math.PI) / 4, distance: 100 },
          { name: "AWS", angle: (7 * Math.PI) / 6, distance: 90 },
          { name: "CI/CD", angle: (9 * Math.PI) / 6, distance: 110 },
        ],
      },
      {
        name: "AI/ML",
        angle: (5 * Math.PI) / 3,
        distance: 200,
        color: "#EC4899",
        skills: [
          { name: "TensorFlow", angle: (5 * Math.PI) / 3 - 0.2, distance: 100 },
          { name: "PyTorch", angle: (5 * Math.PI) / 3, distance: 90 },
          { name: "NLP", angle: (5 * Math.PI) / 3 + 0.2, distance: 110 },
        ],
      },
    ]

    // Draw connections from main node to domains
    domains.forEach((domain) => {
      const domainX = mainNode.x + Math.cos(domain.angle) * domain.distance
      const domainY = mainNode.y + Math.sin(domain.angle) * domain.distance

      // Draw line
      ctx.beginPath()
      ctx.moveTo(mainNode.x, mainNode.y)
      ctx.lineTo(domainX, domainY)
      ctx.strokeStyle = domain.color
      ctx.lineWidth = 3
      ctx.stroke()

      // Draw domain node
      ctx.beginPath()
      ctx.arc(domainX, domainY, 40, 0, Math.PI * 2)
      ctx.fillStyle = domain.color
      ctx.fill()

      // Draw domain label
      ctx.font = "bold 14px Inter, sans-serif"
      ctx.fillStyle = "#ffffff"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(domain.name, domainX, domainY)

      // Draw skills for each domain
      domain.skills.forEach((skill) => {
        const skillAngle = skill.angle
        const skillDistance = skill.distance

        const skillX = domainX + Math.cos(skillAngle) * skillDistance
        const skillY = domainY + Math.sin(skillAngle) * skillDistance

        // Draw line to skill
        ctx.beginPath()
        ctx.moveTo(domainX, domainY)
        ctx.lineTo(skillX, skillY)
        ctx.strokeStyle = domain.color
        ctx.lineWidth = 2
        ctx.globalAlpha = 0.7
        ctx.stroke()
        ctx.globalAlpha = 1.0

        // Draw skill node
        ctx.beginPath()
        ctx.arc(skillX, skillY, 30, 0, Math.PI * 2)
        ctx.fillStyle = "#ffffff"
        ctx.fill()
        ctx.strokeStyle = domain.color
        ctx.lineWidth = 2
        ctx.stroke()

        // Draw skill label
        ctx.font = "12px Inter, sans-serif"
        ctx.fillStyle = "#000000"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(skill.name, skillX, skillY)
      })
    })

    // Draw main node
    ctx.beginPath()
    ctx.arc(mainNode.x, mainNode.y, mainNode.radius, 0, Math.PI * 2)
    ctx.fillStyle = mainNode.color
    ctx.fill()

    // Draw main node label
    ctx.font = "bold 16px Inter, sans-serif"
    ctx.fillStyle = "#ffffff"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(mainNode.label, mainNode.x, mainNode.y)
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">Mind Map of Skills</CardTitle>
            <CardDescription>Interactive visualization of your skills by domain</CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <RotateCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          <canvas ref={canvasRef} className="w-full h-[600px]"></canvas>

          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <Badge className="bg-[#3B82F6]">Frontend</Badge>
            <Badge className="bg-[#10B981]">Backend</Badge>
            <Badge className="bg-[#F59E0B]">DevOps</Badge>
            <Badge className="bg-[#EC4899]">AI/ML</Badge>
          </div>

          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-md border text-xs">
            Click on any node to explore projects, problems solved, or blogs on that topic
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

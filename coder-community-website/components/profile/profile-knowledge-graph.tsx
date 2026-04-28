"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Maximize2, ZoomIn, ZoomOut, RefreshCw } from "lucide-react"

export function ProfileKnowledgeGraph() {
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
      canvas.height = 500

      // Redraw when resized
      drawGraph(ctx, canvas.width, canvas.height)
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

  // Function to draw the knowledge graph
  const drawGraph = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    // Define nodes
    const nodes = [
      { id: "python", x: width * 0.5, y: height * 0.3, radius: 40, color: "#3776AB", label: "Python" },
      { id: "react", x: width * 0.3, y: height * 0.2, radius: 35, color: "#61DAFB", label: "React" },
      { id: "node", x: width * 0.7, y: height * 0.2, radius: 30, color: "#68A063", label: "Node.js" },
      { id: "ml", x: width * 0.4, y: height * 0.6, radius: 25, color: "#FF6F61", label: "ML" },
      { id: "aws", x: width * 0.6, y: height * 0.6, radius: 28, color: "#FF9900", label: "AWS" },
      { id: "docker", x: width * 0.2, y: height * 0.5, radius: 22, color: "#2496ED", label: "Docker" },
      { id: "graphql", x: width * 0.8, y: height * 0.5, radius: 20, color: "#E535AB", label: "GraphQL" },
      { id: "typescript", x: width * 0.25, y: height * 0.7, radius: 30, color: "#3178C6", label: "TypeScript" },
      { id: "nextjs", x: width * 0.75, y: height * 0.7, radius: 32, color: "#000000", label: "Next.js" },
    ]

    // Define connections
    const connections = [
      { from: "python", to: "ml", strength: 0.8 },
      { from: "react", to: "typescript", strength: 0.9 },
      { from: "react", to: "nextjs", strength: 0.7 },
      { from: "node", to: "graphql", strength: 0.6 },
      { from: "node", to: "aws", strength: 0.5 },
      { from: "python", to: "aws", strength: 0.4 },
      { from: "docker", to: "aws", strength: 0.7 },
      { from: "typescript", to: "nextjs", strength: 0.8 },
      { from: "python", to: "docker", strength: 0.3 },
      { from: "node", to: "typescript", strength: 0.6 },
    ]

    // Draw connections
    connections.forEach((conn) => {
      const fromNode = nodes.find((n) => n.id === conn.from)
      const toNode = nodes.find((n) => n.id === conn.to)

      if (fromNode && toNode) {
        ctx.beginPath()
        ctx.moveTo(fromNode.x, fromNode.y)
        ctx.lineTo(toNode.x, toNode.y)
        ctx.strokeStyle = `rgba(150, 150, 150, ${conn.strength})`
        ctx.lineWidth = conn.strength * 5
        ctx.stroke()
      }
    })

    // Draw nodes
    nodes.forEach((node) => {
      // Draw circle
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
      ctx.fillStyle = node.color
      ctx.fill()

      // Draw border
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 3
      ctx.stroke()

      // Draw label
      ctx.font = "bold 14px Inter, sans-serif"
      ctx.fillStyle = "#ffffff"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(node.label, node.x, node.y)
    })
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">Knowledge Graph</CardTitle>
            <CardDescription>Interconnections between your skills, projects, and content</CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          <canvas ref={canvasRef} className="w-full h-[500px]"></canvas>
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <Badge className="bg-[#3776AB]">Python</Badge>
            <Badge className="bg-[#61DAFB] text-black">React</Badge>
            <Badge className="bg-[#68A063]">Node.js</Badge>
            <Badge className="bg-[#FF6F61]">Machine Learning</Badge>
            <Badge className="bg-[#FF9900]">AWS</Badge>
            <Badge className="bg-[#2496ED]">Docker</Badge>
            <Badge className="bg-[#E535AB]">GraphQL</Badge>
            <Badge className="bg-[#3178C6]">TypeScript</Badge>
            <Badge className="bg-black">Next.js</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

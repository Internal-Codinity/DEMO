"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ProfileReputationCloud() {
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
      canvas.height = 400

      // Redraw when resized
      drawRadarChart(ctx, canvas.width, canvas.height)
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

  // Function to draw the radar chart
  const drawRadarChart = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(centerX, centerY) * 0.8

    // Categories and values (0-1 scale)
    const categories = [
      { name: "Knowledge", value: 0.85, color: "#4285F4" },
      { name: "Execution", value: 0.78, color: "#EA4335" },
      { name: "Problem Solving", value: 0.92, color: "#FBBC05" },
      { name: "Community", value: 0.65, color: "#34A853" },
      { name: "Innovation", value: 0.72, color: "#8F44AD" },
      { name: "Teaching", value: 0.81, color: "#F39C12" },
    ]

    const numCategories = categories.length
    const angleStep = (Math.PI * 2) / numCategories

    // Draw axis lines
    ctx.strokeStyle = "#e2e8f0"
    ctx.lineWidth = 1

    for (let i = 0; i < numCategories; i++) {
      const angle = i * angleStep - Math.PI / 2
      const x = centerX + radius * Math.cos(angle)
      const y = centerY + radius * Math.sin(angle)

      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.stroke()

      // Draw category labels
      const labelX = centerX + (radius + 20) * Math.cos(angle)
      const labelY = centerY + (radius + 20) * Math.sin(angle)

      ctx.font = "bold 12px Inter, sans-serif"
      ctx.fillStyle = categories[i].color
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(categories[i].name, labelX, labelY)
    }

    // Draw concentric circles
    const levels = 5
    for (let level = 1; level <= levels; level++) {
      const levelRadius = (radius * level) / levels

      ctx.beginPath()
      ctx.arc(centerX, centerY, levelRadius, 0, Math.PI * 2)
      ctx.strokeStyle = "#e2e8f0"
      ctx.lineWidth = 1
      ctx.stroke()

      // Draw level labels (percentages)
      if (level < levels) {
        const percentage = Math.round((level / levels) * 100)
        ctx.font = "10px Inter, sans-serif"
        ctx.fillStyle = "#94a3b8"
        ctx.textAlign = "right"
        ctx.textBaseline = "middle"
        ctx.fillText(`${percentage}%`, centerX - levelRadius - 5, centerY)
      }
    }

    // Draw data polygon
    ctx.beginPath()
    for (let i = 0; i < numCategories; i++) {
      const angle = i * angleStep - Math.PI / 2
      const value = categories[i].value
      const x = centerX + radius * value * Math.cos(angle)
      const y = centerY + radius * value * Math.sin(angle)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.closePath()

    // Fill with gradient
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
    gradient.addColorStop(0, "rgba(124, 58, 237, 0.8)")
    gradient.addColorStop(1, "rgba(124, 58, 237, 0.1)")
    ctx.fillStyle = gradient
    ctx.fill()

    // Draw border
    ctx.strokeStyle = "rgba(124, 58, 237, 0.8)"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw data points
    for (let i = 0; i < numCategories; i++) {
      const angle = i * angleStep - Math.PI / 2
      const value = categories[i].value
      const x = centerX + radius * value * Math.cos(angle)
      const y = centerY + radius * value * Math.sin(angle)

      ctx.beginPath()
      ctx.arc(x, y, 6, 0, Math.PI * 2)
      ctx.fillStyle = categories[i].color
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw value percentage
      const valueText = `${Math.round(value * 100)}%`
      const textX = centerX + (radius * value + 20) * Math.cos(angle)
      const textY = centerY + (radius * value + 20) * Math.sin(angle)

      ctx.font = "bold 12px Inter, sans-serif"
      ctx.fillStyle = categories[i].color
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(valueText, x, y)
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Reputation Cloud</CardTitle>
        <CardDescription>Your reputation distribution across different domains</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="radar" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="radar">Radar Chart</TabsTrigger>
            <TabsTrigger value="platforms">By Platform</TabsTrigger>
          </TabsList>
          <TabsContent value="radar" className="p-4">
            <div className="relative">
              <canvas ref={canvasRef} className="w-full h-[400px]"></canvas>
            </div>
          </TabsContent>
          <TabsContent value="platforms" className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Knowledge</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Stack Overflow</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F48024]" style={{ width: "92%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Hashnode</span>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#2962FF]" style={{ width: "78%" }}></div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Execution</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">GitHub</span>
                      <span className="text-sm font-medium">85%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#2b3137]" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Kaggle</span>
                      <span className="text-sm font-medium">72%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#20BEFF]" style={{ width: "72%" }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Problem Solving</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">LeetCode</span>
                      <span className="text-sm font-medium">94%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#FFA116]" style={{ width: "94%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">CodeForces</span>
                      <span className="text-sm font-medium">89%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#1F8ACB]" style={{ width: "89%" }}></div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Community Influence</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Twitter/X</span>
                      <span className="text-sm font-medium">68%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-black" style={{ width: "68%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Product Hunt</span>
                      <span className="text-sm font-medium">62%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#DA552F]" style={{ width: "62%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

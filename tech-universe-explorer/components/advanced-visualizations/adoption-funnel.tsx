"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AdoptionFunnelProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function AdoptionFunnel({
  nodes,
  title = "Learning to Job-Ready Funnel",
  description = "Steps from learning to professional level",
  height = 500,
  width = 600,
}: AdoptionFunnelProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedNode, setSelectedNode] = useState<string>("")

  // Filter nodes that have learning curve data
  const availableNodes = nodes.filter((node) => node.attributes?.learning_curve)

  useEffect(() => {
    if (!svgRef.current || !selectedNode) {
      setIsLoading(false)
      return
    }

    const node = nodes.find((n) => n.id === selectedNode)
    if (!node) return

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 40, right: 40, bottom: 40, left: 40 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Define funnel stages
    const stages = [
      { name: "Interested", percentage: 100, color: "#3b82f6" },
      { name: "Started Learning", percentage: 75, color: "#6366f1" },
      { name: "Basic Understanding", percentage: 50, color: "#8b5cf6" },
      { name: "Intermediate Level", percentage: 30, color: "#a855f7" },
      { name: "Job Ready", percentage: 15, color: "#c084fc" },
      { name: "Professional Level", percentage: 8, color: "#d8b4fe" },
    ]

    // Adjust percentages based on learning curve
    const learningCurve = node.attributes?.learning_curve || 5
    const difficultyMultiplier = learningCurve / 5 // Normalize to 0-2 range

    const adjustedStages = stages.map((stage, index) => ({
      ...stage,
      percentage: Math.max(1, stage.percentage / Math.pow(difficultyMultiplier, index * 0.3)),
    }))

    // Calculate funnel dimensions
    const maxWidth = innerWidth * 0.8
    const stageHeight = innerHeight / adjustedStages.length

    // Create funnel segments
    adjustedStages.forEach((stage, index) => {
      const y = index * stageHeight
      const topWidth = (stage.percentage / 100) * maxWidth
      const bottomWidth =
        index < adjustedStages.length - 1 ? (adjustedStages[index + 1].percentage / 100) * maxWidth : topWidth * 0.8

      const centerX = innerWidth / 2

      // Create trapezoid path
      const path = `
        M ${centerX - topWidth / 2} ${y}
        L ${centerX + topWidth / 2} ${y}
        L ${centerX + bottomWidth / 2} ${y + stageHeight}
        L ${centerX - bottomWidth / 2} ${y + stageHeight}
        Z
      `

      // Add funnel segment
      svg
        .append("path")
        .attr("d", path)
        .attr("fill", stage.color)
        .attr("stroke", "#1e293b")
        .attr("stroke-width", 1)
        .attr("opacity", 0.8)

      // Add stage label
      svg
        .append("text")
        .attr("x", centerX)
        .attr("y", y + stageHeight / 2)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "central")
        .attr("fill", "#fff")
        .attr("font-size", "12px")
        .attr("font-weight", "500")
        .text(stage.name)

      // Add percentage label
      svg
        .append("text")
        .attr("x", centerX + maxWidth / 2 + 20)
        .attr("y", y + stageHeight / 2)
        .attr("text-anchor", "start")
        .attr("dominant-baseline", "central")
        .attr("fill", "#94a3b8")
        .attr("font-size", "11px")
        .text(`${Math.round(stage.percentage)}%`)

      // Add estimated numbers
      const baseNumber = 10000 // Assume 10k people start
      const actualNumber = Math.round((baseNumber * stage.percentage) / 100)

      svg
        .append("text")
        .attr("x", centerX - maxWidth / 2 - 20)
        .attr("y", y + stageHeight / 2)
        .attr("text-anchor", "end")
        .attr("dominant-baseline", "central")
        .attr("fill", "#94a3b8")
        .attr("font-size", "10px")
        .text(`${actualNumber.toLocaleString()}`)
    })

    // Add title
    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", -10)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "14px")
      .attr("font-weight", "600")
      .text(`${node.label} Learning Funnel`)

    // Add difficulty indicator
    const difficultyText = learningCurve <= 3 ? "Easy" : learningCurve <= 6 ? "Moderate" : "Difficult"
    const difficultyColor = learningCurve <= 3 ? "#10b981" : learningCurve <= 6 ? "#f59e0b" : "#ef4444"

    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", innerHeight + 25)
      .attr("text-anchor", "middle")
      .attr("fill", difficultyColor)
      .attr("font-size", "12px")
      .text(`Difficulty: ${difficultyText} (${learningCurve}/10)`)

    setIsLoading(false)
  }, [selectedNode, nodes, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <div className="mt-2">
          <Select value={selectedNode} onValueChange={setSelectedNode}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select technology" />
            </SelectTrigger>
            <SelectContent>
              {availableNodes.map((node) => (
                <SelectItem key={node.id} value={node.id}>
                  {node.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {!selectedNode ? (
          <div className="flex items-center justify-center h-[500px]">
            <p className="text-muted-foreground">Select a technology to view its adoption funnel</p>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-[500px]">
            <div className="relative w-12 h-12">
              <div className="absolute top-0 w-12 h-12 rounded-full border-4 border-primary/20 animate-pulse"></div>
              <div className="absolute top-0 w-12 h-12 rounded-full border-t-4 border-primary animate-spin"></div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <svg ref={svgRef} width={width} height={height} />
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

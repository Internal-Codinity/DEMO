"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node, Edge } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ToolConceptMapProps {
  nodes: Node[]
  edges: Edge[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function ToolConceptMap({
  nodes,
  edges,
  title = "Tools vs Concepts",
  description = "Mapping tools to conceptual domains",
  height = 600,
  width = 800,
}: ToolConceptMapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current || !nodes || !edges) {
      setIsLoading(false)
      return
    }

    // Separate tools and concepts
    const tools = nodes.filter((node) => node.type === "tool" || node.type === "framework" || node.type === "language")
    const concepts = nodes.filter((node) => node.type === "concept" || node.type === "field" || node.type === "core")

    if (tools.length === 0 || concepts.length === 0) {
      setIsLoading(false)
      return
    }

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

    // Define layout areas
    const toolsArea = { x: 0, y: 0, width: innerWidth * 0.4, height: innerHeight }
    const conceptsArea = { x: innerWidth * 0.6, y: 0, width: innerWidth * 0.4, height: innerHeight }

    // Color scales
    const toolColorScale = d3
      .scaleOrdinal()
      .domain(["tool", "framework", "language"])
      .range(["#0ea5e9", "#6366f1", "#06b6d4"])

    const conceptColorScale = d3
      .scaleOrdinal()
      .domain(["concept", "field", "core"])
      .range(["#8b5cf6", "#a855f7", "#f43f5e"])

    // Position tools
    const toolPositions = tools.map((tool, i) => ({
      ...tool,
      x: toolsArea.x + toolsArea.width / 2 + (Math.random() - 0.5) * toolsArea.width * 0.8,
      y: toolsArea.y + ((i + 1) / (tools.length + 1)) * toolsArea.height,
    }))

    // Position concepts
    const conceptPositions = concepts.map((concept, i) => ({
      ...concept,
      x: conceptsArea.x + conceptsArea.width / 2 + (Math.random() - 0.5) * conceptsArea.width * 0.8,
      y: conceptsArea.y + ((i + 1) / (concepts.length + 1)) * conceptsArea.height,
    }))

    // Add section labels
    svg
      .append("text")
      .attr("x", toolsArea.x + toolsArea.width / 2)
      .attr("y", -10)
      .attr("text-anchor", "middle")
      .attr("fill", "#0ea5e9")
      .attr("font-size", "16px")
      .attr("font-weight", "600")
      .text("Tools & Technologies")

    svg
      .append("text")
      .attr("x", conceptsArea.x + conceptsArea.width / 2)
      .attr("y", -10)
      .attr("text-anchor", "middle")
      .attr("fill", "#8b5cf6")
      .attr("font-size", "16px")
      .attr("font-weight", "600")
      .text("Concepts & Domains")

    // Add dividing line
    svg
      .append("line")
      .attr("x1", innerWidth / 2)
      .attr("y1", 0)
      .attr("x2", innerWidth / 2)
      .attr("y2", innerHeight)
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0.5)

    // Create a tooltip
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "tooltip")
      .style("position", "absolute")
      .style("background-color", "rgba(15, 23, 42, 0.9)")
      .style("color", "white")
      .style("padding", "8px")
      .style("border-radius", "4px")
      .style("font-size", "12px")
      .style("pointer-events", "none")
      .style("opacity", 0)
      .style("z-index", 1000)

    // Add connections between tools and concepts
    const connections = edges.filter((edge) => {
      const sourceIsTool = tools.some((t) => t.id === edge.source)
      const targetIsConcept = concepts.some((c) => c.id === edge.target)
      const sourceIsConcept = concepts.some((c) => c.id === edge.source)
      const targetIsTool = tools.some((t) => t.id === edge.target)

      return (sourceIsTool && targetIsConcept) || (sourceIsConcept && targetIsTool)
    })

    connections.forEach((connection) => {
      const sourcePos = [...toolPositions, ...conceptPositions].find((p) => p.id === connection.source)
      const targetPos = [...toolPositions, ...conceptPositions].find((p) => p.id === connection.target)

      if (sourcePos && targetPos) {
        svg
          .append("line")
          .attr("x1", sourcePos.x)
          .attr("y1", sourcePos.y)
          .attr("x2", targetPos.x)
          .attr("y2", targetPos.y)
          .attr("stroke", "#94a3b8")
          .attr("stroke-width", 1)
          .attr("opacity", 0.3)
          .attr("stroke-dasharray", "2,2")
      }
    })

    // Add tool nodes
    const toolNodes = svg
      .selectAll("g.tool-node")
      .data(toolPositions)
      .join("g")
      .attr("class", "tool-node")
      .attr("transform", (d) => `translate(${d.x},${d.y})`)

    toolNodes
      .append("circle")
      .attr("r", 15)
      .attr("fill", (d) => toolColorScale(d.type) as string)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1)
      .attr("opacity", 0.8)

    toolNodes
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("fill", "#fff")
      .attr("font-size", "8px")
      .attr("font-weight", "500")
      .text((d) => d.label.substring(0, 6))

    // Add concept nodes
    const conceptNodes = svg
      .selectAll("g.concept-node")
      .data(conceptPositions)
      .join("g")
      .attr("class", "concept-node")
      .attr("transform", (d) => `translate(${d.x},${d.y})`)

    conceptNodes
      .append("rect")
      .attr("x", -20)
      .attr("y", -10)
      .attr("width", 40)
      .attr("height", 20)
      .attr("fill", (d) => conceptColorScale(d.type) as string)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1)
      .attr("opacity", 0.8)
      .attr("rx", 4)

    conceptNodes
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("fill", "#fff")
      .attr("font-size", "8px")
      .attr("font-weight", "500")
      .text((d) => d.label.substring(0, 8))

    // Add interactions
    svg
      .selectAll("g.tool-node, g.concept-node")
      .style("cursor", "pointer")
      .on("mouseover", function (event, d) {
        d3.select(this).select("circle, rect").attr("opacity", 1).attr("stroke-width", 2)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.label}</strong> (${d.type})<br/>
              ${d.description ? `${d.description.substring(0, 100)}${d.description.length > 100 ? "..." : ""}` : ""}
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function () {
        d3.select(this).select("circle, rect").attr("opacity", 0.8).attr("stroke-width", 1)
        tooltip.style("opacity", 0)
      })

    // Add legend
    const legend = svg.append("g").attr("transform", `translate(${innerWidth - 120}, ${innerHeight - 100})`)

    // Tool legend
    const toolLegend = legend.append("g")

    toolLegend
      .append("text")
      .attr("x", 0)
      .attr("y", 0)
      .attr("fill", "#94a3b8")
      .attr("font-size", "12px")
      .attr("font-weight", "600")
      .text("Tools")

    const toolTypes = ["tool", "framework", "language"]
    toolTypes.forEach((type, i) => {
      const legendItem = toolLegend.append("g").attr("transform", `translate(0, ${15 + i * 15})`)

      legendItem
        .append("circle")
        .attr("r", 5)
        .attr("fill", toolColorScale(type) as string)

      legendItem
        .append("text")
        .attr("x", 10)
        .attr("y", 0)
        .attr("dominant-baseline", "central")
        .attr("fill", "#94a3b8")
        .attr("font-size", "10px")
        .text(type.charAt(0).toUpperCase() + type.slice(1))
    })

    // Concept legend
    const conceptLegend = legend.append("g").attr("transform", "translate(0, 70)")

    conceptLegend
      .append("text")
      .attr("x", 0)
      .attr("y", 0)
      .attr("fill", "#94a3b8")
      .attr("font-size", "12px")
      .attr("font-weight", "600")
      .text("Concepts")

    const conceptTypes = ["concept", "field", "core"]
    conceptTypes.forEach((type, i) => {
      const legendItem = conceptLegend.append("g").attr("transform", `translate(0, ${15 + i * 15})`)

      legendItem
        .append("rect")
        .attr("x", -5)
        .attr("y", -3)
        .attr("width", 10)
        .attr("height", 6)
        .attr("fill", conceptColorScale(type) as string)
        .attr("rx", 1)

      legendItem
        .append("text")
        .attr("x", 10)
        .attr("y", 0)
        .attr("dominant-baseline", "central")
        .attr("fill", "#94a3b8")
        .attr("font-size", "10px")
        .text(type.charAt(0).toUpperCase() + type.slice(1))
    })

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
  }, [nodes, edges, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-[600px]">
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
            className="overflow-x-auto"
          >
            <svg ref={svgRef} width={width} height={height} />
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

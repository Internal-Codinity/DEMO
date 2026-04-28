"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import { chord, ribbon } from "d3-chord"
import { arc } from "d3-shape"
import type { Edge, Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ChordDiagramProps {
  nodes: Node[]
  edges: Edge[]
  title?: string
  description?: string
  height?: number
  width?: number
  edgeType?: string
}

export function ChordDiagram({
  nodes,
  edges,
  title = "Technology Relationships",
  description = "How technologies are used together",
  height = 500,
  width = 500,
  edgeType = "commonly_used_with",
}: ChordDiagramProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current || !nodes || !edges || nodes.length === 0 || edges.length === 0) {
      setIsLoading(false)
      return
    }

    // Filter edges by type
    const filteredEdges = edges.filter((edge) => edge.type === edgeType)

    if (filteredEdges.length === 0) {
      setIsLoading(false)
      return
    }

    // Get unique nodes involved in these edges
    const nodeIds = new Set<string>()
    filteredEdges.forEach((edge) => {
      nodeIds.add(edge.source)
      nodeIds.add(edge.target)
    })

    const involvedNodes = nodes.filter((node) => nodeIds.has(node.id))

    if (involvedNodes.length < 3) {
      setIsLoading(false)
      return
    }

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = 20
    const outerRadius = Math.min(width, height) / 2 - margin
    const innerRadius = outerRadius - 20

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`)

    // Create matrix for chord diagram
    const matrix: number[][] = Array(involvedNodes.length)
      .fill(0)
      .map(() => Array(involvedNodes.length).fill(0))

    // Fill matrix with edge weights
    filteredEdges.forEach((edge) => {
      const sourceIndex = involvedNodes.findIndex((node) => node.id === edge.source)
      const targetIndex = involvedNodes.findIndex((node) => node.id === edge.target)

      if (sourceIndex >= 0 && targetIndex >= 0) {
        // Use weight or default to 1
        const weight = edge.weight || 1
        matrix[sourceIndex][targetIndex] = weight

        // For undirected graphs, make it symmetric
        if (edgeType === "commonly_used_with") {
          matrix[targetIndex][sourceIndex] = weight
        }
      }
    })

    // Create chord layout
    const chordLayout = chord().padAngle(0.05).sortSubgroups(d3.descending).sortChords(d3.descending)

    const chords = chordLayout(matrix)

    // Color scale based on node type
    const colorScale = d3
      .scaleOrdinal()
      .domain(["tech", "language", "framework", "tool", "career", "field", "resource"])
      .range(["#3b82f6", "#06b6d4", "#6366f1", "#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"])

    // Create arcs for each node
    const arcGenerator = arc().innerRadius(innerRadius).outerRadius(outerRadius)

    // Add node arcs
    svg
      .selectAll("path.arc")
      .data(chords.groups)
      .join("path")
      .attr("class", "arc")
      .attr("d", arcGenerator as any)
      .attr("fill", (d, i) => colorScale(involvedNodes[i].type) as string)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 0.5)
      .on("mouseover", function () {
        d3.select(this).attr("opacity", 0.9).attr("stroke-width", 1)
      })
      .on("mouseout", function () {
        d3.select(this).attr("opacity", 0.7).attr("stroke-width", 0.5)
      })

    // Add ribbons connecting nodes
    svg
      .selectAll("path.ribbon")
      .data(chords)
      .join("path")
      .attr("class", "ribbon")
      .attr("d", ribbon().radius(innerRadius) as any)
      .attr("fill", (d) => {
        const sourceType = involvedNodes[d.source.index].type
        return (
          d3
            .color(colorScale(sourceType) as string)
            ?.darker(0.2)
            .toString() || "#000"
        )
      })
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 0.2)
      .attr("opacity", 0.6)
      .on("mouseover", function () {
        d3.select(this).attr("opacity", 0.8).attr("stroke-width", 0.5)
      })
      .on("mouseout", function () {
        d3.select(this).attr("opacity", 0.6).attr("stroke-width", 0.2)
      })

    // Add labels
    svg
      .selectAll("text")
      .data(chords.groups)
      .join("text")
      .each(function (d) {
        const angle = (d.startAngle + d.endAngle) / 2
        const radius = outerRadius + 10
        const x = Math.sin(angle) * radius
        const y = -Math.cos(angle) * radius

        d3.select(this)
          .attr("transform", `translate(${x},${y})`)
          .attr("text-anchor", angle > Math.PI ? "end" : "start")
          .attr("dominant-baseline", "central")
          .attr("fill", "#94a3b8")
          .attr("font-size", "10px")
          .text(involvedNodes[d.index].label)
      })

    setIsLoading(false)
  }, [nodes, edges, edgeType, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {isLoading ? (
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

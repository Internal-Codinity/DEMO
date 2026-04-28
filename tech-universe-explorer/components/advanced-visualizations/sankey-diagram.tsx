"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import { sankey, sankeyLinkHorizontal } from "d3-sankey"
import type { MoneyFlow } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SankeyDiagramProps {
  data: MoneyFlow[]
  title?: string
  description?: string
  height?: number
  width?: number
}

interface SankeyNode {
  name: string
  category?: string
}

interface SankeyLink {
  source: number | SankeyNode
  target: number | SankeyNode
  value: number
  investors?: string[]
  year?: number
}

interface ProcessedData {
  nodes: SankeyNode[]
  links: SankeyLink[]
}

export function SankeyDiagram({
  data,
  title = "Money Flow",
  description,
  height = 400,
  width = 800,
}: SankeyDiagramProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [processedData, setProcessedData] = useState<ProcessedData | null>(null)

  // Process data for Sankey diagram
  useEffect(() => {
    if (!data || data.length === 0) {
      setIsLoading(false)
      return
    }

    // Extract unique nodes
    const uniqueNodes = new Set<string>()
    data.forEach((flow) => {
      uniqueNodes.add(flow.source)
      uniqueNodes.add(flow.target)
    })

    // Create nodes array
    const nodes = Array.from(uniqueNodes).map((name) => ({ name }))

    // Create links array with indices
    const links = data.map((flow) => {
      const sourceIndex = nodes.findIndex((node) => node.name === flow.source)
      const targetIndex = nodes.findIndex((node) => node.name === flow.target)

      return {
        source: sourceIndex,
        target: targetIndex,
        value: flow.amount_usd / 1000000, // Scale down for better visualization
        investors: flow.investors,
        year: flow.year,
      }
    })

    setProcessedData({ nodes, links })
    setIsLoading(false)
  }, [data])

  // Render Sankey diagram
  useEffect(() => {
    if (!svgRef.current || !processedData || isLoading) return

    const margin = { top: 10, right: 10, bottom: 10, left: 10 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Create Sankey generator
    const sankeyGenerator = sankey()
      .nodeWidth(20)
      .nodePadding(10)
      .extent([
        [0, 0],
        [innerWidth, innerHeight],
      ])

    // Generate layout
    const { nodes, links } = sankeyGenerator(processedData as any)

    // Add links
    svg
      .append("g")
      .selectAll("path")
      .data(links)
      .join("path")
      .attr("d", sankeyLinkHorizontal())
      .attr("fill", "none")
      .attr("stroke", (d: any) => {
        // Color based on source node
        const sourceNode = d.source.name
        if (sourceNode.includes("vc")) return "#8b5cf6"
        if (sourceNode.includes("gov")) return "#f43f5e"
        if (sourceNode.includes("corp")) return "#3b82f6"
        return "#94a3b8"
      })
      .attr("stroke-opacity", 0.4)
      .attr("stroke-width", (d: any) => Math.max(1, d.width))
      .on("mouseover", function () {
        d3.select(this).attr("stroke-opacity", 0.8)
      })
      .on("mouseout", function () {
        d3.select(this).attr("stroke-opacity", 0.4)
      })

    // Add nodes
    const nodeGroup = svg
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", (d: any) => `translate(${d.x0},${d.y0})`)

    // Add node rectangles
    nodeGroup
      .append("rect")
      .attr("height", (d: any) => d.y1 - d.y0)
      .attr("width", (d: any) => d.x1 - d.x0)
      .attr("fill", (d: any) => {
        // Color based on node name
        const name = d.name
        if (name.includes("ai")) return "#8b5cf6"
        if (name.includes("web")) return "#3b82f6"
        if (name.includes("cyber")) return "#f43f5e"
        if (name.includes("vc")) return "#10b981"
        if (name.includes("gov")) return "#f97316"
        if (name.includes("corp")) return "#0ea5e9"
        return "#94a3b8"
      })
      .attr("opacity", 0.8)
      .attr("rx", 4)
      .attr("ry", 4)
      .on("mouseover", function () {
        d3.select(this).attr("opacity", 1).attr("stroke", "#fff").attr("stroke-width", 1)
      })
      .on("mouseout", function () {
        d3.select(this).attr("opacity", 0.8).attr("stroke", "none")
      })

    // Add node labels
    nodeGroup
      .append("text")
      .attr("x", (d: any) => (d.x0 < innerWidth / 2 ? 6 + (d.x1 - d.x0) : -6))
      .attr("y", (d: any) => (d.y1 - d.y0) / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", (d: any) => (d.x0 < innerWidth / 2 ? "start" : "end"))
      .text((d: any) => {
        const name = d.name
        // Format name for display
        return name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, " ")
      })
      .attr("fill", "#fff")
      .attr("font-size", "10px")
      .attr("font-weight", "500")
      .attr("pointer-events", "none")

    // Add value labels on links
    svg
      .append("g")
      .selectAll("text")
      .data(links)
      .join("text")
      .attr("x", (d: any) => (d.source.x1 + d.target.x0) / 2)
      .attr("y", (d: any) => (d.y0 + d.y1) / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .text((d: any) => `$${Math.round(d.value)}M`)
      .attr("fill", "#fff")
      .attr("font-size", "9px")
      .attr("font-weight", "500")
      .attr("pointer-events", "none")
      .attr("opacity", 0.7)
  }, [processedData, isLoading, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-[400px]">
            <div className="relative w-12 h-12">
              <div className="absolute top-0 w-12 h-12 rounded-full border-4 border-primary/20 animate-pulse"></div>
              <div className="absolute top-0 w-12 h-12 rounded-full border-t-4 border-primary animate-spin"></div>
            </div>
          </div>
        ) : !processedData || processedData.nodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[400px] text-center">
            <p className="text-muted-foreground">No money flow data available</p>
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

"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface RoadmapTimelineProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
  category?: string
}

export function RoadmapTimeline({
  nodes,
  title = "Technology Evolution",
  description = "Timeline of technology evolution",
  height = 400,
  width = 800,
  category,
}: RoadmapTimelineProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current || !nodes || nodes.length === 0) {
      setIsLoading(false)
      return
    }

    // Filter nodes with launch dates and by category if specified
    const filteredNodes = nodes.filter(
      (node) => node.launched && (!category || node.category === category || node.type === category),
    )

    if (filteredNodes.length === 0) {
      setIsLoading(false)
      return
    }

    // Sort nodes by launch date
    filteredNodes.sort((a, b) => {
      const dateA = new Date(a.launched || "2000").getTime()
      const dateB = new Date(b.launched || "2000").getTime()
      return dateA - dateB
    })

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 50, right: 50, bottom: 50, left: 50 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Parse dates
    const dates = filteredNodes.map((node) => new Date(node.launched || "2000"))
    const minDate = d3.min(dates) || new Date("2000")
    const maxDate = d3.max(dates) || new Date()

    // Add some padding to the date range
    minDate.setFullYear(minDate.getFullYear() - 1)
    maxDate.setFullYear(maxDate.getFullYear() + 1)

    // Create scales
    const xScale = d3.scaleTime().domain([minDate, maxDate]).range([0, innerWidth])

    // Create timeline axis
    const xAxis = d3.axisBottom(xScale).ticks(10).tickFormat(d3.timeFormat("%Y"))

    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(xAxis)
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    // Add timeline line
    svg
      .append("line")
      .attr("x1", 0)
      .attr("y1", innerHeight / 2)
      .attr("x2", innerWidth)
      .attr("y2", innerHeight / 2)
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 2)
      .attr("stroke-dasharray", "4")

    // Color scale based on node type
    const colorScale = d3
      .scaleOrdinal()
      .domain(["tech", "language", "framework", "tool", "career", "field", "resource"])
      .range(["#3b82f6", "#06b6d4", "#6366f1", "#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"])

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

    // Add nodes to timeline
    const nodeGroup = svg
      .selectAll("g.timeline-node")
      .data(filteredNodes)
      .join("g")
      .attr("class", "timeline-node")
      .attr("transform", (d) => {
        const x = xScale(new Date(d.launched || "2000"))
        const y = innerHeight / 2
        return `translate(${x},${y})`
      })

    // Add node circles
    nodeGroup
      .append("circle")
      .attr("r", (d) => {
        // Size based on importance (trend score or maturity)
        const score = d.attributes?.trend_score || d.attributes?.maturity_index || 50
        return 5 + score / 20
      })
      .attr("fill", (d) => colorScale(d.type) as string)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1)
      .on("mouseover", function (event, d) {
        d3.select(this)
          .attr("r", (d) => {
            const score = d.attributes?.trend_score || d.attributes?.maturity_index || 50
            return 7 + score / 20
          })
          .attr("stroke-width", 2)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.label}</strong> (${d.type})<br/>
              Launched: ${d.launched}<br/>
              ${d.description ? `${d.description.substring(0, 100)}${d.description.length > 100 ? "..." : ""}` : ""}
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function (d) {
        d3.select(this)
          .attr("r", (d) => {
            const score = d.attributes?.trend_score || d.attributes?.maturity_index || 50
            return 5 + score / 20
          })
          .attr("stroke-width", 1)

        tooltip.style("opacity", 0)
      })

    // Add labels alternating above and below the timeline
    nodeGroup
      .append("text")
      .attr("y", (d, i) => (i % 2 === 0 ? -30 : 30))
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text((d) => d.label)

    // Add connecting lines from nodes to labels
    nodeGroup
      .append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", 0)
      .attr("y2", (d, i) => (i % 2 === 0 ? -20 : 20))
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 1)

    // Add evolution arrows between related technologies
    if (filteredNodes.length > 1) {
      for (let i = 0; i < filteredNodes.length - 1; i++) {
        const current = filteredNodes[i]
        const next = filteredNodes[i + 1]

        // Only connect nodes of the same type or category
        if (current.type === next.type || current.category === next.category) {
          const x1 = xScale(new Date(current.launched || "2000"))
          const x2 = xScale(new Date(next.launched || "2000"))

          svg
            .append("path")
            .attr(
              "d",
              `M${x1},${innerHeight / 2} C${(x1 + x2) / 2},${innerHeight / 2 - 20} ${(x1 + x2) / 2},${innerHeight / 2 - 20} ${x2},${innerHeight / 2}`,
            )
            .attr("fill", "none")
            .attr(
              "stroke",
              d3
                .color(colorScale(current.type) as string)
                ?.darker()
                .toString() || "#000",
            )
            .attr("stroke-width", 1)
            .attr("stroke-dasharray", "3,3")
            .attr("marker-end", "url(#arrow)")
            .attr("opacity", 0.6)
        }
      }
    }

    // Add arrow marker definition
    svg
      .append("defs")
      .append("marker")
      .attr("id", "arrow")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 8)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#94a3b8")

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
  }, [nodes, category, width, height])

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

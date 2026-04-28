"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ContributionHeatmapProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function ContributionHeatmap({
  nodes,
  title = "Open Source Activity",
  description = "GitHub-style contribution heatmap for technologies",
  height = 200,
  width = 800,
}: ContributionHeatmapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedNode, setSelectedNode] = useState<string>("")

  // Filter nodes that have GitHub activity data
  const availableNodes = nodes.filter((node) => node.attributes?.github_stars || node.attributes?.community_projects)

  useEffect(() => {
    if (!svgRef.current || !selectedNode) {
      setIsLoading(false)
      return
    }

    const node = nodes.find((n) => n.id === selectedNode)
    if (!node) return

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 40, right: 40, bottom: 40, left: 80 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Generate mock contribution data for the last 52 weeks
    const weeks = 52
    const daysPerWeek = 7
    const cellSize = Math.min(innerWidth / weeks, innerHeight / daysPerWeek) - 1

    // Generate activity data based on node attributes
    const baseActivity = node.attributes?.github_stars ? Math.log10(node.attributes.github_stars) : 1
    const trendMultiplier = (node.attributes?.trend_score || 50) / 50

    const contributionData: Array<{ week: number; day: number; value: number; date: Date }> = []

    for (let week = 0; week < weeks; week++) {
      for (let day = 0; day < daysPerWeek; day++) {
        // Create realistic activity patterns
        const isWeekend = day === 0 || day === 6
        const weekendMultiplier = isWeekend ? 0.3 : 1

        // Seasonal variation
        const seasonalMultiplier = 0.7 + 0.3 * Math.sin((week / weeks) * 2 * Math.PI)

        // Random daily variation
        const randomMultiplier = 0.5 + Math.random() * 0.5

        const value = Math.floor(
          baseActivity * trendMultiplier * weekendMultiplier * seasonalMultiplier * randomMultiplier * 10,
        )

        const date = new Date()
        date.setDate(date.getDate() - (weeks - week) * 7 - (daysPerWeek - day))

        contributionData.push({ week, day, value, date })
      }
    }

    // Color scale for contribution intensity
    const maxValue = d3.max(contributionData, (d) => d.value) || 1
    const colorScale = d3
      .scaleSequential()
      .domain([0, maxValue])
      .interpolator(d3.interpolateGreens)
      .range(["#0d1117", "#39d353"])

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

    // Add day labels
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    svg
      .selectAll("text.day-label")
      .data(dayLabels)
      .join("text")
      .attr("class", "day-label")
      .attr("x", -10)
      .attr("y", (d, i) => i * cellSize + cellSize / 2)
      .attr("text-anchor", "end")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text((d) => d)

    // Add month labels
    const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const currentMonth = new Date().getMonth()
    const visibleMonths = []

    for (let i = 0; i < 12; i++) {
      const monthIndex = (currentMonth - 11 + i + 12) % 12
      const weekIndex = Math.floor((i * weeks) / 12)
      visibleMonths.push({ month: monthLabels[monthIndex], week: weekIndex })
    }

    svg
      .selectAll("text.month-label")
      .data(visibleMonths)
      .join("text")
      .attr("class", "month-label")
      .attr("x", (d) => d.week * cellSize)
      .attr("y", -10)
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text((d) => d.month)

    // Add contribution cells
    svg
      .selectAll("rect.contribution")
      .data(contributionData)
      .join("rect")
      .attr("class", "contribution")
      .attr("x", (d) => d.week * cellSize)
      .attr("y", (d) => d.day * cellSize)
      .attr("width", cellSize - 1)
      .attr("height", cellSize - 1)
      .attr("fill", (d) => (d.value === 0 ? "#161b22" : colorScale(d.value)))
      .attr("stroke", "#0d1117")
      .attr("stroke-width", 0.5)
      .attr("rx", 2)
      .on("mouseover", function (event, d) {
        d3.select(this).attr("stroke", "#fff").attr("stroke-width", 1)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.value} contributions</strong><br/>
              ${d.date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "short", day: "numeric" })}
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function () {
        d3.select(this).attr("stroke", "#0d1117").attr("stroke-width", 0.5)
        tooltip.style("opacity", 0)
      })

    // Add title
    svg
      .append("text")
      .attr("x", 0)
      .attr("y", -25)
      .attr("fill", "#94a3b8")
      .attr("font-size", "14px")
      .attr("font-weight", "600")
      .text(`${node.label} - Open Source Activity`)

    // Add legend
    const legendWidth = 100
    const legendHeight = 10
    const legendX = innerWidth - legendWidth
    const legendY = innerHeight + 20

    const legendScale = d3.scaleLinear().domain([0, maxValue]).range([0, legendWidth])

    const legendAxis = d3.axisBottom(legendScale).ticks(3).tickSize(3)

    // Legend gradient
    const gradient = svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "legend-gradient")
      .attr("x1", "0%")
      .attr("x2", "100%")

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#161b22")

    gradient.append("stop").attr("offset", "100%").attr("stop-color", "#39d353")

    svg
      .append("rect")
      .attr("x", legendX)
      .attr("y", legendY)
      .attr("width", legendWidth)
      .attr("height", legendHeight)
      .attr("fill", "url(#legend-gradient)")

    svg
      .append("g")
      .attr("transform", `translate(${legendX}, ${legendY + legendHeight})`)
      .call(legendAxis)
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8").attr("font-size", "9px"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))

    svg
      .append("text")
      .attr("x", legendX - 10)
      .attr("y", legendY + legendHeight / 2)
      .attr("text-anchor", "end")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "9px")
      .text("Less")

    svg
      .append("text")
      .attr("x", legendX + legendWidth + 10)
      .attr("y", legendY + legendHeight / 2)
      .attr("text-anchor", "start")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "9px")
      .text("More")

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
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
          <div className="flex items-center justify-center h-[200px]">
            <p className="text-muted-foreground">Select a technology to view its contribution activity</p>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-[200px]">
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

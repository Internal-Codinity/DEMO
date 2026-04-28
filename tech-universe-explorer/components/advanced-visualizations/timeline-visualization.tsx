"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TimelineVisualizationProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function TimelineVisualization({
  nodes,
  title = "Technology Timeline",
  description = "Interactive timeline of technology evolution",
  height = 400,
  width = 900,
}: TimelineVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedDecade, setSelectedDecade] = useState<string>("all")

  // Get available categories and decades
  const categories = ["all", ...new Set(nodes.map((node) => node.type))]
  const decades = ["all", "1990s", "2000s", "2010s", "2020s"]

  useEffect(() => {
    if (!svgRef.current || !nodes) {
      setIsLoading(false)
      return
    }

    // Filter nodes with launch dates
    let filteredNodes = nodes.filter((node) => node.launched)

    // Apply category filter
    if (selectedCategory !== "all") {
      filteredNodes = filteredNodes.filter((node) => node.type === selectedCategory)
    }

    // Apply decade filter
    if (selectedDecade !== "all") {
      const startYear = Number.parseInt(selectedDecade.substring(0, 4))
      const endYear = startYear + 9
      filteredNodes = filteredNodes.filter((node) => {
        const year = Number.parseInt(node.launched?.substring(0, 4) || "0")
        return year >= startYear && year <= endYear
      })
    }

    if (filteredNodes.length === 0) {
      setIsLoading(false)
      return
    }

    // Sort by launch date
    filteredNodes.sort((a, b) => {
      const dateA = new Date(a.launched || "2000").getTime()
      const dateB = new Date(b.launched || "2000").getTime()
      return dateA - dateB
    })

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 60, right: 40, bottom: 60, left: 40 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Create time scale
    const dates = filteredNodes.map((node) => new Date(node.launched || "2000"))
    const minDate = d3.min(dates) || new Date("1990")
    const maxDate = d3.max(dates) || new Date()

    // Add padding to date range
    minDate.setFullYear(minDate.getFullYear() - 1)
    maxDate.setFullYear(maxDate.getFullYear() + 1)

    const timeScale = d3.scaleTime().domain([minDate, maxDate]).range([0, innerWidth])

    // Create timeline axis
    const timeAxis = d3.axisBottom(timeScale).ticks(10).tickFormat(d3.timeFormat("%Y"))

    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(timeAxis)
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    // Add main timeline
    svg
      .append("line")
      .attr("x1", 0)
      .attr("y1", innerHeight / 2)
      .attr("x2", innerWidth)
      .attr("y2", innerHeight / 2)
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 3)

    // Color scale
    const colorScale = d3
      .scaleOrdinal()
      .domain(["tech", "language", "framework", "tool", "career", "field", "resource"])
      .range(["#3b82f6", "#06b6d4", "#6366f1", "#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"])

    // Create tooltip
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "tooltip")
      .style("position", "absolute")
      .style("background-color", "rgba(15, 23, 42, 0.9)")
      .style("color", "white")
      .style("padding", "12px")
      .style("border-radius", "6px")
      .style("font-size", "12px")
      .style("pointer-events", "none")
      .style("opacity", 0)
      .style("z-index", 1000)
      .style("max-width", "300px")

    // Add technology nodes
    const nodeGroups = svg
      .selectAll("g.tech-node")
      .data(filteredNodes)
      .join("g")
      .attr("class", "tech-node")
      .attr("transform", (d, i) => {
        const x = timeScale(new Date(d.launched || "2000"))
        const y = innerHeight / 2 + (i % 2 === 0 ? -60 : 60) // Alternate above/below
        return `translate(${x},${y})`
      })

    // Add node circles
    nodeGroups
      .append("circle")
      .attr("r", (d) => {
        // Size based on importance
        const importance = d.attributes?.trend_score || d.attributes?.github_stars || 50
        return 8 + (typeof importance === "number" ? Math.log10(importance) : 0)
      })
      .attr("fill", (d) => colorScale(d.type) as string)
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 2)
      .attr("opacity", 0.8)
      .style("cursor", "pointer")

    // Add connecting lines to timeline
    nodeGroups
      .append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", 0)
      .attr("y2", (d, i) => (i % 2 === 0 ? 60 : -60))
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "3,3")
      .attr("opacity", 0.6)

    // Add labels
    nodeGroups
      .append("text")
      .attr("y", (d, i) => (i % 2 === 0 ? -15 : 15))
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .attr("font-weight", "500")
      .text((d) => d.label)

    // Add launch year
    nodeGroups
      .append("text")
      .attr("y", (d, i) => (i % 2 === 0 ? -25 : 25))
      .attr("text-anchor", "middle")
      .attr("fill", "#64748b")
      .attr("font-size", "8px")
      .text((d) => d.launched?.substring(0, 4))

    // Add interactions
    nodeGroups
      .on("mouseover", function (event, d) {
        d3.select(this)
          .select("circle")
          .attr("r", (d) => {
            const importance = d.attributes?.trend_score || d.attributes?.github_stars || 50
            return 12 + (typeof importance === "number" ? Math.log10(importance) : 0)
          })
          .attr("stroke-width", 3)
          .attr("opacity", 1)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.label}</strong><br/>
              <span style="color: ${colorScale(d.type)};">${d.type}</span><br/>
              Launched: ${d.launched}<br/>
              ${d.description ? `<br/>${d.description.substring(0, 150)}${d.description.length > 150 ? "..." : ""}` : ""}
              ${d.attributes?.avg_salary_usd ? `<br/><br/>Avg Salary: $${d.attributes.avg_salary_usd.toLocaleString()}` : ""}
              ${d.attributes?.github_stars ? `<br/>GitHub Stars: ${d.attributes.github_stars.toLocaleString()}` : ""}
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
          .select("circle")
          .attr("r", (d) => {
            const importance = d.attributes?.trend_score || d.attributes?.github_stars || 50
            return 8 + (typeof importance === "number" ? Math.log10(importance) : 0)
          })
          .attr("stroke-width", 2)
          .attr("opacity", 0.8)

        tooltip.style("opacity", 0)
      })

    // Add decade markers
    const currentYear = new Date().getFullYear()
    const startDecade = Math.floor(minDate.getFullYear() / 10) * 10
    const endDecade = Math.floor(currentYear / 10) * 10

    for (let decade = startDecade; decade <= endDecade; decade += 10) {
      const decadeDate = new Date(decade, 0, 1)
      const x = timeScale(decadeDate)

      svg
        .append("line")
        .attr("x1", x)
        .attr("y1", 0)
        .attr("x2", x)
        .attr("y2", innerHeight)
        .attr("stroke", "#374151")
        .attr("stroke-width", 1)
        .attr("stroke-dasharray", "5,5")
        .attr("opacity", 0.3)

      svg
        .append("text")
        .attr("x", x + 5)
        .attr("y", 15)
        .attr("fill", "#6b7280")
        .attr("font-size", "12px")
        .attr("font-weight", "600")
        .text(`${decade}s`)
    }

    // Add title
    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", -30)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "16px")
      .attr("font-weight", "600")
      .text(`Technology Evolution Timeline${selectedCategory !== "all" ? ` - ${selectedCategory}` : ""}`)

    // Add legend
    const legend = svg.append("g").attr("transform", `translate(${innerWidth - 150}, 20)`)

    const legendTypes = Array.from(new Set(filteredNodes.map((d) => d.type)))

    legendTypes.forEach((type, i) => {
      const legendItem = legend.append("g").attr("transform", `translate(0, ${i * 15})`)

      legendItem
        .append("circle")
        .attr("r", 5)
        .attr("fill", colorScale(type) as string)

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
  }, [nodes, selectedCategory, selectedDecade, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <div className="flex gap-2 mt-2">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedDecade} onValueChange={setSelectedDecade}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Decade" />
            </SelectTrigger>
            <SelectContent>
              {decades.map((decade) => (
                <SelectItem key={decade} value={decade}>
                  {decade === "all" ? "All Time" : decade}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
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

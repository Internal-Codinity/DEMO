"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface LifelineChartProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
  category?: string
}

export function LifelineChart({
  nodes,
  title = "Technology Lifecycle",
  description = "Rise and fall of technologies over time",
  height = 400,
  width = 800,
  category,
}: LifelineChartProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current || !nodes || nodes.length === 0) {
      setIsLoading(false)
      return
    }

    // Filter nodes by category if specified
    const filteredNodes = category
      ? nodes.filter((node) => node.category === category || node.type === category)
      : nodes

    if (filteredNodes.length === 0) {
      setIsLoading(false)
      return
    }

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 40, right: 40, bottom: 60, left: 60 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Define years range (2000 to current year)
    const currentYear = new Date().getFullYear()
    const years = Array.from({ length: currentYear - 1999 }, (_, i) => 2000 + i)

    // Create scales
    const xScale = d3.scaleLinear().domain([2000, currentYear]).range([0, innerWidth])

    const yScale = d3.scaleLinear().domain([0, 100]).range([innerHeight, 0])

    // Create axes
    const xAxis = d3.axisBottom(xScale).tickFormat(d3.format("d")).ticks(Math.min(years.length, 10))

    const yAxis = d3.axisLeft(yScale).tickFormat((d) => `${d}%`)

    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(xAxis)
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    svg
      .append("g")
      .call(yAxis)
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    // Add grid lines
    svg
      .append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(
        d3
          .axisBottom(xScale)
          .tickSize(-innerHeight)
          .tickFormat(() => ""),
      )
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("line").attr("stroke", "#1e293b").attr("stroke-opacity", 0.2))

    svg
      .append("g")
      .attr("class", "grid")
      .call(
        d3
          .axisLeft(yScale)
          .tickSize(-innerWidth)
          .tickFormat(() => ""),
      )
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("line").attr("stroke", "#1e293b").attr("stroke-opacity", 0.2))

    // X axis label
    svg
      .append("text")
      .attr("text-anchor", "middle")
      .attr("x", innerWidth / 2)
      .attr("y", innerHeight + margin.bottom - 10)
      .attr("fill", "#94a3b8")
      .text("Year")

    // Y axis label
    svg
      .append("text")
      .attr("text-anchor", "middle")
      .attr("transform", `translate(${-margin.left + 20},${innerHeight / 2}) rotate(-90)`)
      .attr("fill", "#94a3b8")
      .text("Popularity")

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

    // Generate lifecycle data for each node
    filteredNodes.forEach((node) => {
      // Get launch year or default to 2000
      const launchYear = node.launched ? Number.parseInt(node.launched.substring(0, 4)) : 2000

      // Get maturity and trend scores
      const maturity = node.attributes?.maturity_index || 50
      const trend = node.attributes?.trend_score || 50

      // Generate lifecycle curve
      // Higher maturity = longer peak, higher trend = steeper rise
      const lifecycleData = years.map((year) => {
        let popularity = 0

        if (year >= launchYear) {
          const yearsSinceLaunch = year - launchYear

          // Rising phase
          if (yearsSinceLaunch <= 3) {
            popularity = (yearsSinceLaunch / 3) * 100 * (trend / 50)
          }
          // Peak phase
          else if (yearsSinceLaunch <= 3 + maturity / 10) {
            popularity = 100 - (yearsSinceLaunch - 3) * 5
          }
          // Decline phase
          else {
            popularity = Math.max(0, 100 - (yearsSinceLaunch - 3) * 10)
          }

          // Cap at 100
          popularity = Math.min(100, popularity)
        }

        return { year, popularity }
      })

      // Create line generator
      const lineGenerator = d3
        .line<{ year: number; popularity: number }>()
        .x((d) => xScale(d.year))
        .y((d) => yScale(d.popularity))
        .curve(d3.curveMonotoneX)

      // Add line
      svg
        .append("path")
        .datum(lifecycleData)
        .attr("fill", "none")
        .attr("stroke", colorScale(node.type) as string)
        .attr("stroke-width", 2)
        .attr("d", lineGenerator)
        .attr("opacity", 0.7)
        .on("mouseover", function (event) {
          d3.select(this).attr("stroke-width", 3).attr("opacity", 1)

          tooltip
            .style("opacity", 1)
            .html(`
              <div>
                <strong>${node.label}</strong> (${node.type})<br/>
                Launched: ${node.launched || "Unknown"}<br/>
                Maturity: ${maturity}/100<br/>
                Trend: ${trend}/100
              </div>
            `)
            .style("left", `${event.pageX + 10}px`)
            .style("top", `${event.pageY - 10}px`)
        })
        .on("mousemove", (event) => {
          tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
        })
        .on("mouseout", function () {
          d3.select(this).attr("stroke-width", 2).attr("opacity", 0.7)

          tooltip.style("opacity", 0)
        })

      // Add label at the end of the line
      const lastDataPoint = lifecycleData[lifecycleData.length - 1]

      svg
        .append("text")
        .attr("x", xScale(lastDataPoint.year))
        .attr("y", yScale(lastDataPoint.popularity))
        .attr("dx", 5)
        .attr("dy", 0)
        .attr("fill", colorScale(node.type) as string)
        .attr("font-size", "10px")
        .text(node.label)
    })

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

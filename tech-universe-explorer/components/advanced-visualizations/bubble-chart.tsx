"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BubbleChartProps {
  data: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function BubbleChart({
  data,
  title = "Tech Comparison",
  description,
  height = 500,
  width = 800,
}: BubbleChartProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [xMetric, setXMetric] = useState<string>("learning_curve")
  const [yMetric, setYMetric] = useState<string>("avg_salary_usd")
  const [sizeMetric, setSizeMetric] = useState<string>("job_postings")

  // Render bubble chart
  useEffect(() => {
    if (!svgRef.current || !data || data.length === 0) {
      setIsLoading(false)
      return
    }

    // Filter nodes with required attributes
    const filteredData = data.filter(
      (node) =>
        node.attributes &&
        node.attributes[xMetric as keyof typeof node.attributes] !== undefined &&
        node.attributes[yMetric as keyof typeof node.attributes] !== undefined,
    )

    if (filteredData.length === 0) {
      setIsLoading(false)
      return
    }

    const margin = { top: 40, right: 40, bottom: 60, left: 60 }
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

    // Create scales
    const xScale = d3
      .scaleLinear()
      .domain([0, d3.max(filteredData, (d) => d.attributes?.[xMetric as keyof typeof d.attributes] as number) || 0])
      .range([0, innerWidth])
      .nice()

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(filteredData, (d) => d.attributes?.[yMetric as keyof typeof d.attributes] as number) || 0])
      .range([innerHeight, 0])
      .nice()

    // Size scale for bubbles
    const sizeScale = d3
      .scaleSqrt()
      .domain([0, d3.max(filteredData, (d) => d.attributes?.[sizeMetric as keyof typeof d.attributes] as number) || 1])
      .range([5, 30])

    // Color scale based on node type
    const colorScale = d3
      .scaleOrdinal()
      .domain(["tech", "language", "framework", "tool", "career", "field", "resource"])
      .range(["#3b82f6", "#06b6d4", "#6366f1", "#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"])

    // Add X axis
    svg
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale))
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    // Add Y axis
    svg
      .append("g")
      .call(d3.axisLeft(yScale))
      .call((g) => g.select(".domain").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("line").attr("stroke", "#94a3b8"))
      .call((g) => g.selectAll("text").attr("fill", "#94a3b8"))

    // X axis label
    svg
      .append("text")
      .attr("text-anchor", "middle")
      .attr("x", innerWidth / 2)
      .attr("y", innerHeight + margin.bottom - 10)
      .attr("fill", "#94a3b8")
      .text(formatMetricName(xMetric))

    // Y axis label
    svg
      .append("text")
      .attr("text-anchor", "middle")
      .attr("transform", `translate(${-margin.left + 20},${innerHeight / 2}) rotate(-90)`)
      .attr("fill", "#94a3b8")
      .text(formatMetricName(yMetric))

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

    // Add bubbles
    svg
      .selectAll("circle")
      .data(filteredData)
      .join("circle")
      .attr("cx", (d) => xScale(d.attributes?.[xMetric as keyof typeof d.attributes] as number))
      .attr("cy", (d) => yScale(d.attributes?.[yMetric as keyof typeof d.attributes] as number))
      .attr("r", (d) => sizeScale((d.attributes?.[sizeMetric as keyof typeof d.attributes] as number) || 1))
      .attr("fill", (d) => colorScale(d.type) as string)
      .attr("fill-opacity", 0.7)
      .attr(
        "stroke",
        (d) =>
          d3
            .color(colorScale(d.type) as string)
            ?.darker()
            .toString() || "#000",
      )
      .attr("stroke-width", 1)
      .on("mouseover", function (event, d) {
        d3.select(this).attr("fill-opacity", 1).attr("stroke-width", 2)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.label}</strong> (${d.type})<br/>
              ${formatMetricName(xMetric)}: ${d.attributes?.[xMetric as keyof typeof d.attributes]}<br/>
              ${formatMetricName(yMetric)}: ${formatValue(yMetric, d.attributes?.[yMetric as keyof typeof d.attributes])}<br/>
              ${formatMetricName(sizeMetric)}: ${d.attributes?.[sizeMetric as keyof typeof d.attributes]}
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function () {
        d3.select(this).attr("fill-opacity", 0.7).attr("stroke-width", 1)

        tooltip.style("opacity", 0)
      })

    // Add labels to some bubbles
    svg
      .selectAll("text.bubble-label")
      .data(
        filteredData.filter(
          (d) =>
            ((d.attributes?.[sizeMetric as keyof typeof d.attributes] as number) || 0) >
            (d3.max(filteredData, (d) => d.attributes?.[sizeMetric as keyof typeof d.attributes] as number) || 0) / 3,
        ),
      )
      .join("text")
      .attr("class", "bubble-label")
      .attr("x", (d) => xScale(d.attributes?.[xMetric as keyof typeof d.attributes] as number))
      .attr(
        "y",
        (d) =>
          yScale(d.attributes?.[yMetric as keyof typeof d.attributes] as number) -
          sizeScale((d.attributes?.[sizeMetric as keyof typeof d.attributes] as number) || 1) -
          5,
      )
      .attr("text-anchor", "middle")
      .attr("fill", "#fff")
      .attr("font-size", "10px")
      .text((d) => d.label)

    // Add legend
    const legend = svg
      .append("g")
      .attr("class", "legend")
      .attr("transform", `translate(${innerWidth - 120}, 0)`)

    const nodeTypes = Array.from(new Set(filteredData.map((d) => d.type)))

    legend
      .selectAll("circle")
      .data(nodeTypes)
      .join("circle")
      .attr("cx", 0)
      .attr("cy", (d, i) => i * 20)
      .attr("r", 6)
      .attr("fill", (d) => colorScale(d) as string)

    legend
      .selectAll("text")
      .data(nodeTypes)
      .join("text")
      .attr("x", 15)
      .attr("y", (d, i) => i * 20 + 4)
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text((d) => d.charAt(0).toUpperCase() + d.slice(1))

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
  }, [data, xMetric, yMetric, sizeMetric, width, height])

  // Format metric names for display
  const formatMetricName = (metric: string): string => {
    switch (metric) {
      case "learning_curve":
        return "Learning Curve"
      case "avg_salary_usd":
        return "Average Salary"
      case "job_postings":
        return "Job Postings"
      case "github_stars":
        return "GitHub Stars"
      case "trend_score":
        return "Trend Score"
      case "maturity_index":
        return "Maturity"
      case "complexity_index":
        return "Complexity"
      default:
        return metric.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    }
  }

  // Format values for display
  const formatValue = (metric: string, value: any): string => {
    if (value === undefined) return "N/A"

    switch (metric) {
      case "avg_salary_usd":
        return `$${value.toLocaleString()}`
      default:
        return value.toString()
    }
  }

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <div className="flex flex-wrap gap-2 mt-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">X Axis</label>
            <Select value={xMetric} onValueChange={setXMetric}>
              <SelectTrigger className="w-[140px] h-8 text-xs">
                <SelectValue placeholder="X Metric" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="learning_curve">Learning Curve</SelectItem>
                <SelectItem value="maturity_index">Maturity</SelectItem>
                <SelectItem value="trend_score">Trend Score</SelectItem>
                <SelectItem value="complexity_index">Complexity</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Y Axis</label>
            <Select value={yMetric} onValueChange={setYMetric}>
              <SelectTrigger className="w-[140px] h-8 text-xs">
                <SelectValue placeholder="Y Metric" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="avg_salary_usd">Salary</SelectItem>
                <SelectItem value="job_postings">Job Postings</SelectItem>
                <SelectItem value="github_stars">GitHub Stars</SelectItem>
                <SelectItem value="trend_score">Trend Score</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Bubble Size</label>
            <Select value={sizeMetric} onValueChange={setSizeMetric}>
              <SelectTrigger className="w-[140px] h-8 text-xs">
                <SelectValue placeholder="Size Metric" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="job_postings">Job Postings</SelectItem>
                <SelectItem value="github_stars">GitHub Stars</SelectItem>
                <SelectItem value="community_projects">Community Projects</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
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
            className="overflow-x-auto"
          >
            <svg ref={svgRef} width={width} height={height} />
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

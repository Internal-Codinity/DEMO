"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"
import type { Node } from "@/lib/types"

interface TrendSparklineProps {
  node: Node
  width?: number
  height?: number
  className?: string
}

export function TrendSparkline({ node, width = 60, height = 20, className = "" }: TrendSparklineProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    // Generate mock trend data for the last 12 months
    const months = 12
    const trendScore = node.attributes?.trend_score || 50
    const baseValue = trendScore

    // Generate realistic trend data
    const trendData = Array.from({ length: months }, (_, i) => {
      // Add some seasonality and randomness
      const seasonal = 10 * Math.sin((i / months) * 2 * Math.PI)
      const random = (Math.random() - 0.5) * 20
      const growth = trendScore > 70 ? i * 2 : trendScore < 30 ? -i * 1 : 0

      return Math.max(0, Math.min(100, baseValue + seasonal + random + growth))
    })

    // Create scales
    const xScale = d3
      .scaleLinear()
      .domain([0, months - 1])
      .range([2, width - 2])

    const yScale = d3
      .scaleLinear()
      .domain(d3.extent(trendData) as [number, number])
      .range([height - 2, 2])

    // Create line generator
    const lineGenerator = d3
      .line<number>()
      .x((d, i) => xScale(i))
      .y((d) => yScale(d))
      .curve(d3.curveMonotoneX)

    // Create SVG
    const svg = d3.select(svgRef.current).attr("width", width).attr("height", height)

    // Determine line color based on trend
    const isPositive = trendData[trendData.length - 1] > trendData[0]
    const lineColor = isPositive ? "#10b981" : "#ef4444"

    // Add line
    svg
      .append("path")
      .datum(trendData)
      .attr("fill", "none")
      .attr("stroke", lineColor)
      .attr("stroke-width", 1.5)
      .attr("d", lineGenerator)

    // Add area under the line
    const areaGenerator = d3
      .area<number>()
      .x((d, i) => xScale(i))
      .y0(height - 2)
      .y1((d) => yScale(d))
      .curve(d3.curveMonotoneX)

    svg.append("path").datum(trendData).attr("fill", lineColor).attr("opacity", 0.2).attr("d", areaGenerator)

    // Add end point
    const lastValue = trendData[trendData.length - 1]
    svg
      .append("circle")
      .attr("cx", xScale(months - 1))
      .attr("cy", yScale(lastValue))
      .attr("r", 1.5)
      .attr("fill", lineColor)
  }, [node, width, height])

  return <svg ref={svgRef} className={className} />
}

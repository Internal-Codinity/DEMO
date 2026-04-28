"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface StackUsageMatrixProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function StackUsageMatrix({
  nodes,
  title = "Stack Usage Matrix",
  description = "Who uses what technology stacks",
  height = 500,
  width = 700,
}: StackUsageMatrixProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current || !nodes) {
      setIsLoading(false)
      return
    }

    // Define company types and technologies
    const companyTypes = ["Startups", "FAANG", "Enterprise", "Academia", "Government"]
    const technologies = nodes
      .filter((node) => node.type === "tech" || node.type === "framework" || node.type === "language")
      .slice(0, 12) // Limit to 12 technologies for readability

    if (technologies.length === 0) {
      setIsLoading(false)
      return
    }

    // Generate usage data (percentage of companies in each category using each tech)
    const usageData: Array<{ company: string; tech: string; usage: number }> = []

    companyTypes.forEach((company) => {
      technologies.forEach((tech) => {
        // Generate realistic usage patterns based on tech type and company type
        let baseUsage = 30 + Math.random() * 40 // 30-70% base

        // Adjust based on company type
        if (company === "Startups") {
          if (tech.type === "framework" && tech.label.includes("React")) baseUsage += 20
          if (tech.label.includes("Node")) baseUsage += 15
        } else if (company === "FAANG") {
          if (tech.type === "language" && tech.label.includes("Python")) baseUsage += 25
          if (tech.label.includes("Java")) baseUsage += 20
        } else if (company === "Enterprise") {
          if (tech.label.includes("Java")) baseUsage += 30
          if (tech.label.includes("C#")) baseUsage += 25
        } else if (company === "Academia") {
          if (tech.label.includes("Python")) baseUsage += 35
          if (tech.label.includes("R")) baseUsage += 40
        } else if (company === "Government") {
          if (tech.label.includes("Java")) baseUsage += 25
          if (tech.type === "framework") baseUsage -= 10
        }

        // Add trend influence
        const trendScore = tech.attributes?.trend_score || 50
        baseUsage += (trendScore - 50) * 0.3

        // Ensure reasonable bounds
        const usage = Math.max(5, Math.min(95, baseUsage))

        usageData.push({
          company,
          tech: tech.label,
          usage: Math.round(usage),
        })
      })
    })

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 80, right: 40, bottom: 120, left: 100 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Create scales
    const xScale = d3
      .scaleBand()
      .domain(technologies.map((t) => t.label))
      .range([0, innerWidth])
      .padding(0.05)

    const yScale = d3.scaleBand().domain(companyTypes).range([0, innerHeight]).padding(0.05)

    // Color scale for usage intensity
    const colorScale = d3.scaleSequential().domain([0, 100]).interpolator(d3.interpolateBlues)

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

    // Add matrix cells
    svg
      .selectAll("rect.cell")
      .data(usageData)
      .join("rect")
      .attr("class", "cell")
      .attr("x", (d) => xScale(d.tech) || 0)
      .attr("y", (d) => yScale(d.company) || 0)
      .attr("width", xScale.bandwidth())
      .attr("height", yScale.bandwidth())
      .attr("fill", (d) => colorScale(d.usage))
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 0.5)
      .attr("rx", 2)
      .on("mouseover", function (event, d) {
        d3.select(this).attr("stroke", "#fff").attr("stroke-width", 2)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.company}</strong><br/>
              Technology: ${d.tech}<br/>
              Usage: ${d.usage}%
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function () {
        d3.select(this).attr("stroke", "#1e293b").attr("stroke-width", 0.5)
        tooltip.style("opacity", 0)
      })

    // Add usage percentage text
    svg
      .selectAll("text.usage")
      .data(usageData)
      .join("text")
      .attr("class", "usage")
      .attr("x", (d) => (xScale(d.tech) || 0) + xScale.bandwidth() / 2)
      .attr("y", (d) => (yScale(d.company) || 0) + yScale.bandwidth() / 2)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("fill", (d) => (d.usage > 50 ? "#fff" : "#1e293b"))
      .attr("font-size", "10px")
      .attr("font-weight", "500")
      .text((d) => `${d.usage}%`)

    // Add X axis labels (technologies)
    svg
      .selectAll("text.x-label")
      .data(technologies)
      .join("text")
      .attr("class", "x-label")
      .attr("x", (d) => (xScale(d.label) || 0) + xScale.bandwidth() / 2)
      .attr("y", innerHeight + 15)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "11px")
      .attr("transform", (d) => {
        const x = (xScale(d.label) || 0) + xScale.bandwidth() / 2
        return `rotate(-45, ${x}, ${innerHeight + 15})`
      })
      .text((d) => d.label)

    // Add Y axis labels (company types)
    svg
      .selectAll("text.y-label")
      .data(companyTypes)
      .join("text")
      .attr("class", "y-label")
      .attr("x", -10)
      .attr("y", (d) => (yScale(d) || 0) + yScale.bandwidth() / 2)
      .attr("text-anchor", "end")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "12px")
      .text((d) => d)

    // Add title
    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", -40)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "16px")
      .attr("font-weight", "600")
      .text("Technology Adoption by Organization Type")

    // Add legend
    const legendWidth = 200
    const legendHeight = 15
    const legendX = innerWidth - legendWidth
    const legendY = -25

    // Create gradient for legend
    const gradient = svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "usage-gradient")
      .attr("x1", "0%")
      .attr("x2", "100%")

    const colorStops = d3.range(0, 101, 10)
    colorStops.forEach((stop) => {
      gradient.append("stop").attr("offset", `${stop}%`).attr("stop-color", colorScale(stop))
    })

    // Legend rectangle
    svg
      .append("rect")
      .attr("x", legendX)
      .attr("y", legendY)
      .attr("width", legendWidth)
      .attr("height", legendHeight)
      .attr("fill", "url(#usage-gradient)")
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 0.5)

    // Legend labels
    svg
      .append("text")
      .attr("x", legendX - 5)
      .attr("y", legendY + legendHeight / 2)
      .attr("text-anchor", "end")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text("0%")

    svg
      .append("text")
      .attr("x", legendX + legendWidth + 5)
      .attr("y", legendY + legendHeight / 2)
      .attr("text-anchor", "start")
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text("100%")

    svg
      .append("text")
      .attr("x", legendX + legendWidth / 2)
      .attr("y", legendY - 5)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text("Usage %")

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
  }, [nodes, width, height])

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
            className="overflow-x-auto"
          >
            <svg ref={svgRef} width={width} height={height} />
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

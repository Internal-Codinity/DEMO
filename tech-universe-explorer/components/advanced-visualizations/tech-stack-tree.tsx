"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node, Edge } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TechStackTreeProps {
  nodes: Node[]
  edges: Edge[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function TechStackTree({
  nodes,
  edges,
  title = "Tech Stack Trees",
  description = "Popular technology stacks and their components",
  height = 600,
  width = 800,
}: TechStackTreeProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedStack, setSelectedStack] = useState<string>("MERN")

  // Define popular tech stacks
  const techStacks = {
    MERN: {
      name: "MERN Stack",
      layers: [
        { name: "Database", techs: ["mongodb"] },
        { name: "Backend", techs: ["nodejs", "express"] },
        { name: "Frontend", techs: ["react"] },
        { name: "Runtime", techs: ["nodejs"] },
      ],
    },
    MEAN: {
      name: "MEAN Stack",
      layers: [
        { name: "Database", techs: ["mongodb"] },
        { name: "Backend", techs: ["nodejs", "express"] },
        { name: "Frontend", techs: ["angular"] },
        { name: "Runtime", techs: ["nodejs"] },
      ],
    },
    LAMP: {
      name: "LAMP Stack",
      layers: [
        { name: "OS", techs: ["linux"] },
        { name: "Web Server", techs: ["apache"] },
        { name: "Database", techs: ["mysql"] },
        { name: "Language", techs: ["php"] },
      ],
    },
    JAMstack: {
      name: "JAMstack",
      layers: [
        { name: "JavaScript", techs: ["react", "vue"] },
        { name: "APIs", techs: ["graphql", "rest"] },
        { name: "Markup", techs: ["markdown", "html"] },
        { name: "CDN", techs: ["netlify", "vercel"] },
      ],
    },
    Django: {
      name: "Django Stack",
      layers: [
        { name: "Database", techs: ["postgresql"] },
        { name: "Backend", techs: ["django", "python_backend"] },
        { name: "Frontend", techs: ["html", "css", "javascript"] },
        { name: "Server", techs: ["nginx", "gunicorn"] },
      ],
    },
  }

  useEffect(() => {
    if (!svgRef.current || !selectedStack) {
      setIsLoading(false)
      return
    }

    const stack = techStacks[selectedStack as keyof typeof techStacks]
    if (!stack) return

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 60, right: 40, bottom: 40, left: 40 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Create SVG
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Calculate layer dimensions
    const layerHeight = innerHeight / stack.layers.length
    const layerPadding = 20

    // Color scale for different layers
    const colorScale = d3
      .scaleOrdinal()
      .domain([
        "Database",
        "Backend",
        "Frontend",
        "Runtime",
        "OS",
        "Web Server",
        "Language",
        "JavaScript",
        "APIs",
        "Markup",
        "CDN",
        "Server",
      ])
      .range([
        "#ef4444", // red
        "#f97316", // orange
        "#eab308", // yellow
        "#22c55e", // green
        "#06b6d4", // cyan
        "#3b82f6", // blue
        "#6366f1", // indigo
        "#8b5cf6", // violet
        "#d946ef", // fuchsia
        "#ec4899", // pink
        "#f43f5e", // rose
        "#84cc16", // lime
      ])

    // Add stack title
    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", -30)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .attr("font-size", "18px")
      .attr("font-weight", "600")
      .text(stack.name)

    // Create layers
    stack.layers.forEach((layer, layerIndex) => {
      const y = layerIndex * layerHeight
      const layerColor = colorScale(layer.name) as string

      // Layer background
      svg
        .append("rect")
        .attr("x", 0)
        .attr("y", y + layerPadding / 2)
        .attr("width", innerWidth)
        .attr("height", layerHeight - layerPadding)
        .attr("fill", layerColor)
        .attr("opacity", 0.1)
        .attr("rx", 8)

      // Layer label
      svg
        .append("text")
        .attr("x", 20)
        .attr("y", y + layerHeight / 2)
        .attr("dominant-baseline", "central")
        .attr("fill", layerColor)
        .attr("font-size", "14px")
        .attr("font-weight", "600")
        .text(layer.name)

      // Technology nodes in this layer
      const techWidth = (innerWidth - 200) / layer.techs.length
      const techStartX = 150

      layer.techs.forEach((techId, techIndex) => {
        // Find the actual node
        const node = nodes.find((n) => n.id === techId || n.label.toLowerCase().includes(techId.toLowerCase()))
        const techName = node?.label || techId

        const x = techStartX + techIndex * techWidth + techWidth / 2
        const nodeY = y + layerHeight / 2

        // Technology node circle
        svg
          .append("circle")
          .attr("cx", x)
          .attr("cy", nodeY)
          .attr("r", 25)
          .attr("fill", layerColor)
          .attr("stroke", "#1e293b")
          .attr("stroke-width", 2)
          .attr("opacity", 0.8)

        // Technology label
        svg
          .append("text")
          .attr("x", x)
          .attr("y", nodeY)
          .attr("text-anchor", "middle")
          .attr("dominant-baseline", "central")
          .attr("fill", "#fff")
          .attr("font-size", "10px")
          .attr("font-weight", "500")
          .text(techName.length > 8 ? techName.substring(0, 8) + "..." : techName)

        // Add connections between layers
        if (layerIndex > 0) {
          const prevLayerY = (layerIndex - 1) * layerHeight + layerHeight / 2
          const currentLayerY = nodeY

          // Draw connection line
          svg
            .append("line")
            .attr("x1", x)
            .attr("y1", prevLayerY + 25)
            .attr("x2", x)
            .attr("y2", currentLayerY - 25)
            .attr("stroke", "#94a3b8")
            .attr("stroke-width", 1)
            .attr("stroke-dasharray", "3,3")
            .attr("opacity", 0.6)
        }

        // Add node details on hover
        const nodeGroup = svg.append("g").style("opacity", 0)

        svg
          .append("circle")
          .attr("cx", x)
          .attr("cy", nodeY)
          .attr("r", 25)
          .attr("fill", "transparent")
          .style("cursor", "pointer")
          .on("mouseover", () => {
            // Show tooltip with node details
            if (node) {
              nodeGroup.style("opacity", 1)

              nodeGroup
                .append("rect")
                .attr("x", x + 35)
                .attr("y", nodeY - 30)
                .attr("width", 200)
                .attr("height", 60)
                .attr("fill", "rgba(15, 23, 42, 0.9)")
                .attr("stroke", layerColor)
                .attr("stroke-width", 1)
                .attr("rx", 4)

              nodeGroup
                .append("text")
                .attr("x", x + 45)
                .attr("y", nodeY - 10)
                .attr("fill", "#fff")
                .attr("font-size", "12px")
                .attr("font-weight", "600")
                .text(techName)

              if (node.description) {
                nodeGroup
                  .append("text")
                  .attr("x", x + 45)
                  .attr("y", nodeY + 5)
                  .attr("fill", "#94a3b8")
                  .attr("font-size", "10px")
                  .text(node.description.substring(0, 40) + "...")
              }

              if (node.attributes?.avg_salary_usd) {
                nodeGroup
                  .append("text")
                  .attr("x", x + 45)
                  .attr("y", nodeY + 20)
                  .attr("fill", "#10b981")
                  .attr("font-size", "10px")
                  .text(`Avg Salary: $${node.attributes.avg_salary_usd.toLocaleString()}`)
              }
            }
          })
          .on("mouseout", () => {
            nodeGroup.style("opacity", 0).selectAll("*").remove()
          })
      })
    })

    // Add stack characteristics
    const characteristics = ["Full-stack solution", "Scalable architecture", "Modern development", "Active community"]

    svg
      .append("g")
      .attr("transform", `translate(${innerWidth - 150}, 20)`)
      .selectAll("text")
      .data(characteristics)
      .join("text")
      .attr("x", 0)
      .attr("y", (d, i) => i * 15)
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .text((d) => `• ${d}`)

    setIsLoading(false)
  }, [selectedStack, nodes, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <div className="mt-2">
          <Select value={selectedStack} onValueChange={setSelectedStack}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select tech stack" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(techStacks).map(([key, stack]) => (
                <SelectItem key={key} value={key}>
                  {stack.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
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

"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import * as d3 from "d3"
import type { Node } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DomainGraphProps {
  nodes: Node[]
  title?: string
  description?: string
  height?: number
  width?: number
}

export function DomainGraph({
  nodes,
  title = "Industry Tech Breakdown",
  description = "Technology usage by industry domain",
  height = 500,
  width = 800,
}: DomainGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDomain, setSelectedDomain] = useState<string>("fintech")

  // Define industry domains and their typical tech stacks
  const domains = {
    fintech: {
      name: "FinTech",
      color: "#10b981",
      techs: [
        { name: "Python", usage: 85, reason: "Data analysis, ML" },
        { name: "Java", usage: 75, reason: "Enterprise systems" },
        { name: "React", usage: 70, reason: "Web interfaces" },
        { name: "PostgreSQL", usage: 80, reason: "ACID compliance" },
        { name: "Kafka", usage: 65, reason: "Real-time data" },
        { name: "Docker", usage: 90, reason: "Microservices" },
        { name: "Kubernetes", usage: 70, reason: "Orchestration" },
        { name: "Redis", usage: 60, reason: "Caching" },
      ],
    },
    healthcare: {
      name: "Healthcare",
      color: "#ef4444",
      techs: [
        { name: "Java", usage: 80, reason: "HIPAA compliance" },
        { name: "C#", usage: 70, reason: "Enterprise apps" },
        { name: "Python", usage: 75, reason: "Data analysis" },
        { name: "Angular", usage: 65, reason: "Complex UIs" },
        { name: "Oracle", usage: 85, reason: "Data integrity" },
        { name: "HL7 FHIR", usage: 90, reason: "Interoperability" },
        { name: "AWS", usage: 60, reason: "HIPAA compliance" },
        { name: "MongoDB", usage: 45, reason: "Document storage" },
      ],
    },
    ecommerce: {
      name: "E-commerce",
      color: "#f59e0b",
      techs: [
        { name: "React", usage: 85, reason: "Dynamic UIs" },
        { name: "Node.js", usage: 80, reason: "Fast development" },
        { name: "MongoDB", usage: 70, reason: "Product catalogs" },
        { name: "Redis", usage: 85, reason: "Session management" },
        { name: "Elasticsearch", usage: 75, reason: "Product search" },
        { name: "Stripe API", usage: 90, reason: "Payments" },
        { name: "CDN", usage: 95, reason: "Global delivery" },
        { name: "Microservices", usage: 80, reason: "Scalability" },
      ],
    },
    gaming: {
      name: "Gaming",
      color: "#8b5cf6",
      techs: [
        { name: "Unity", usage: 85, reason: "Game engine" },
        { name: "Unreal", usage: 75, reason: "AAA games" },
        { name: "C++", usage: 90, reason: "Performance" },
        { name: "C#", usage: 80, reason: "Unity scripting" },
        { name: "WebGL", usage: 60, reason: "Browser games" },
        { name: "Socket.io", usage: 70, reason: "Multiplayer" },
        { name: "AWS GameLift", usage: 55, reason: "Game servers" },
        { name: "Analytics", usage: 85, reason: "Player insights" },
      ],
    },
    ai_ml: {
      name: "AI/ML",
      color: "#6366f1",
      techs: [
        { name: "Python", usage: 95, reason: "ML libraries" },
        { name: "TensorFlow", usage: 80, reason: "Deep learning" },
        { name: "PyTorch", usage: 75, reason: "Research" },
        { name: "Jupyter", usage: 90, reason: "Experimentation" },
        { name: "Docker", usage: 85, reason: "Model deployment" },
        { name: "Kubernetes", usage: 70, reason: "ML pipelines" },
        { name: "MLflow", usage: 60, reason: "Model management" },
        { name: "CUDA", usage: 65, reason: "GPU computing" },
      ],
    },
    blockchain: {
      name: "Blockchain",
      color: "#06b6d4",
      techs: [
        { name: "Solidity", usage: 90, reason: "Smart contracts" },
        { name: "JavaScript", usage: 85, reason: "DApp frontends" },
        { name: "Web3.js", usage: 80, reason: "Blockchain interaction" },
        { name: "React", usage: 75, reason: "User interfaces" },
        { name: "Node.js", usage: 70, reason: "Backend services" },
        { name: "IPFS", usage: 65, reason: "Decentralized storage" },
        { name: "Truffle", usage: 60, reason: "Development framework" },
        { name: "MetaMask", usage: 85, reason: "Wallet integration" },
      ],
    },
  }

  useEffect(() => {
    if (!svgRef.current || !selectedDomain) {
      setIsLoading(false)
      return
    }

    const domain = domains[selectedDomain as keyof typeof domains]
    if (!domain) return

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove()

    const margin = { top: 60, right: 40, bottom: 60, left: 120 }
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
    const xScale = d3.scaleLinear().domain([0, 100]).range([0, innerWidth])

    const yScale = d3
      .scaleBand()
      .domain(domain.techs.map((d) => d.name))
      .range([0, innerHeight])
      .padding(0.2)

    // Create axes
    const xAxis = d3.axisBottom(xScale).tickFormat((d) => `${d}%`)

    const yAxis = d3.axisLeft(yScale)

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

    // Add title
    svg
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", -30)
      .attr("text-anchor", "middle")
      .attr("fill", domain.color)
      .attr("font-size", "18px")
      .attr("font-weight", "600")
      .text(`${domain.name} Technology Usage`)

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

    // Add bars
    svg
      .selectAll("rect")
      .data(domain.techs)
      .join("rect")
      .attr("x", 0)
      .attr("y", (d) => yScale(d.name) || 0)
      .attr("width", 0)
      .attr("height", yScale.bandwidth())
      .attr("fill", domain.color)
      .attr("opacity", 0.8)
      .attr("rx", 4)
      .transition()
      .duration(1000)
      .delay((d, i) => i * 100)
      .attr("width", (d) => xScale(d.usage))

    // Add bars with interaction
    svg
      .selectAll("rect.interactive")
      .data(domain.techs)
      .join("rect")
      .attr("class", "interactive")
      .attr("x", 0)
      .attr("y", (d) => yScale(d.name) || 0)
      .attr("width", (d) => xScale(d.usage))
      .attr("height", yScale.bandwidth())
      .attr("fill", "transparent")
      .style("cursor", "pointer")
      .on("mouseover", function (event, d) {
        d3.select(this.previousElementSibling).attr("opacity", 1)

        tooltip
          .style("opacity", 1)
          .html(`
            <div>
              <strong>${d.name}</strong><br/>
              Usage: ${d.usage}%<br/>
              Reason: ${d.reason}
            </div>
          `)
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY - 10}px`)
      })
      .on("mousemove", (event) => {
        tooltip.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 10}px`)
      })
      .on("mouseout", function () {
        d3.select(this.previousElementSibling).attr("opacity", 0.8)
        tooltip.style("opacity", 0)
      })

    // Add percentage labels
    svg
      .selectAll("text.percentage")
      .data(domain.techs)
      .join("text")
      .attr("class", "percentage")
      .attr("x", (d) => xScale(d.usage) + 5)
      .attr("y", (d) => (yScale(d.name) || 0) + yScale.bandwidth() / 2)
      .attr("dominant-baseline", "central")
      .attr("fill", "#94a3b8")
      .attr("font-size", "11px")
      .text((d) => `${d.usage}%`)

    // Add reason labels
    svg
      .selectAll("text.reason")
      .data(domain.techs)
      .join("text")
      .attr("class", "reason")
      .attr("x", -10)
      .attr("y", (d) => (yScale(d.name) || 0) + yScale.bandwidth() / 2 + 10)
      .attr("text-anchor", "end")
      .attr("fill", "#64748b")
      .attr("font-size", "9px")
      .text((d) => d.reason)

    setIsLoading(false)

    // Cleanup
    return () => {
      tooltip.remove()
    }
  }, [selectedDomain, width, height])

  return (
    <Card className="w-full overflow-hidden border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <div className="mt-2">
          <Select value={selectedDomain} onValueChange={setSelectedDomain}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(domains).map(([key, domain]) => (
                <SelectItem key={key} value={key}>
                  {domain.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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

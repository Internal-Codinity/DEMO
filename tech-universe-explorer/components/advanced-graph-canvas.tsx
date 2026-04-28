"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import cytoscape from "cytoscape"
import { ZoomIn, ZoomOut, Maximize, Minimize, Filter, Layers, RotateCcw, ChevronDown } from "lucide-react"
import type { Node, TechDataType } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface GraphCanvasProps {
  data: TechDataType
  filters: {
    showCareers: boolean
    showTech: boolean
    showResources: boolean
    viewMode: "tech" | "career" | "resource" | "money" | "people"
    minSalary?: number
    minTrendScore?: number
    maxLearningCurve?: number
    focusField?: string
    showEdgeTypes?: string[]
  }
  onNodeSelect: (node: Node | null) => void
  selectedNode: Node | null
  onFilterChange: (filters: Partial<typeof filters>) => void
}

export function AdvancedGraphCanvas({ data, filters, onNodeSelect, selectedNode, onFilterChange }: GraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cyRef = useRef<cytoscape.Core | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showAdvancedControls, setShowAdvancedControls] = useState(false)
  const [visualMode, setVisualMode] = useState<"default" | "salary" | "trend" | "demand" | "research">("default")
  const [is3DMode, setIs3DMode] = useState(false)
  const [rotationAngle, setRotationAngle] = useState(0)
  const rotationIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Handle zoom in
  const handleZoomIn = useCallback(() => {
    if (cyRef.current) {
      cyRef.current.zoom({
        level: cyRef.current.zoom() * 1.2,
        renderedPosition: { x: containerRef.current!.clientWidth / 2, y: containerRef.current!.clientHeight / 2 },
      })
      setZoomLevel(cyRef.current.zoom())
    }
  }, [])

  // Handle zoom out
  const handleZoomOut = useCallback(() => {
    if (cyRef.current) {
      cyRef.current.zoom({
        level: cyRef.current.zoom() * 0.8,
        renderedPosition: { x: containerRef.current!.clientWidth / 2, y: containerRef.current!.clientHeight / 2 },
      })
      setZoomLevel(cyRef.current.zoom())
    }
  }, [])

  // Handle fullscreen toggle
  const handleFullscreenToggle = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`)
      })
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  // Toggle 3D mode
  const toggle3DMode = useCallback(() => {
    setIs3DMode((prev) => !prev)

    // Reset rotation when turning off 3D mode
    if (is3DMode) {
      setRotationAngle(0)
      if (rotationIntervalRef.current) {
        clearInterval(rotationIntervalRef.current)
        rotationIntervalRef.current = null
      }
    } else {
      // Start auto-rotation when entering 3D mode
      rotationIntervalRef.current = setInterval(() => {
        setRotationAngle((prev) => (prev + 0.5) % 360)
      }, 50)
    }
  }, [is3DMode])

  // Apply 3D rotation effect
  useEffect(() => {
    if (!cyRef.current || !is3DMode) return

    cyRef.current.nodes().forEach((node) => {
      const position = node.position()
      const distance = Math.sqrt(
        Math.pow(position.x - containerRef.current!.clientWidth / 2, 2) +
          Math.pow(position.y - containerRef.current!.clientHeight / 2, 2),
      )

      // Calculate z-index based on rotation angle and distance from center
      const zIndex = Math.sin(((rotationAngle + distance / 10) * Math.PI) / 180) * 100

      // Apply scaling based on z position (perspective effect)
      const scale = 1 + zIndex / 200

      node.style({
        "z-index": Math.round(zIndex),
        width: node.data("baseSize") * scale,
        height: node.data("baseSize") * scale,
        opacity: 0.4 + ((zIndex + 100) / 200) * 0.6, // Opacity varies with z-index
      })
    })
  }, [rotationAngle, is3DMode])

  // Cleanup rotation interval
  useEffect(() => {
    return () => {
      if (rotationIntervalRef.current) {
        clearInterval(rotationIntervalRef.current)
      }
    }
  }, [])

  // Change visual mapping mode
  const changeVisualMode = useCallback((mode: typeof visualMode) => {
    setVisualMode(mode)

    if (!cyRef.current) return

    cyRef.current.nodes().forEach((node) => {
      const nodeData = node.data("originalData")
      const attributes = nodeData.attributes || {}

      let color, size, borderWidth, glowIntensity

      switch (mode) {
        case "salary":
          // Color nodes based on salary (green = high, red = low)
          const salary = attributes.avg_salary_usd || 0
          const normalizedSalary = Math.min(1, Math.max(0, (salary - 50000) / 150000))
          color = `rgb(${Math.round(255 * (1 - normalizedSalary))}, ${Math.round(255 * normalizedSalary)}, 100)`
          node.style({
            "background-color": color,
            "background-gradient-stop-colors": `${color} ${color}`,
            "border-color": color,
          })
          break

        case "trend":
          // Pulse animation based on trend score
          const trendScore = attributes.trend_score || 50
          const pulseSpeed = Math.max(0.5, Math.min(3, trendScore / 30))
          glowIntensity = Math.max(5, Math.min(30, trendScore / 3))

          node.style({
            "shadow-blur": glowIntensity,
            "shadow-opacity": 0.8,
            "animation-duration": `${4 / pulseSpeed}s`,
          })
          break

        case "demand":
          // Size based on job postings
          const jobPostings = attributes.job_postings || 1000
          size = Math.max(20, Math.min(100, 20 + Math.log10(jobPostings) * 10))

          node.style({
            width: size,
            height: size,
          })
          break

        case "research":
          // Shape and border based on research papers
          const papers = attributes.research_papers || 0
          borderWidth = Math.max(1, Math.min(8, papers / 1000))

          node.style({
            "border-width": borderWidth,
            shape: papers > 100 ? "star" : "ellipse",
          })
          break

        default:
          // Reset to default styling
          const type = nodeData.type
          const defaultSize = getNodeDefaultSize(type)
          const defaultColor = getNodeDefaultColor(type)

          node.style({
            "background-color": defaultColor,
            "background-gradient-stop-colors": `${defaultColor} ${adjustColor(defaultColor, -20)}`,
            "border-color": adjustColor(defaultColor, -20),
            width: defaultSize,
            height: defaultSize,
            "border-width": 2,
            "shadow-blur": getNodeShadowBlur(type),
            "shadow-opacity": 0.6,
            "animation-duration": "2s",
            shape: "ellipse",
          })

          // Store base size for 3D scaling
          node.data("baseSize", defaultSize)
      }
    })
  }, [])

  // Initialize cytoscape
  useEffect(() => {
    if (!containerRef.current) return

    // Define node glow effect
    const nodeGlowEffect = {
      "overlay-opacity": 0,
      "overlay-color": "#000",
      "overlay-padding": 10,
      "shadow-blur": (ele: any) => getNodeShadowBlur(ele.data("type")),
      "shadow-color": (ele: any) => getNodeDefaultColor(ele.data("type")),
      "shadow-opacity": 0.6,
      "shadow-offset-x": 0,
      "shadow-offset-y": 0,
    }

    // Initialize cytoscape
    const cy = cytoscape({
      container: containerRef.current,
      elements: transformDataToCytoscape(data, filters),
      style: [
        {
          selector: "node",
          style: {
            "background-color": "#6366f1",
            "background-gradient-direction": "radial",
            "background-gradient-stop-colors": "#6366f1 #4f46e5",
            "background-gradient-stop-positions": "0% 100%",
            label: "data(label)",
            color: "#fff",
            "text-valign": "center",
            "text-halign": "center",
            "font-size": "10px",
            "font-weight": "bold",
            "text-outline-width": 2,
            "text-outline-opacity": 0.5,
            width: "data(size)",
            height: "data(size)",
            "text-wrap": "wrap",
            "text-max-width": "80px",
            "border-width": 2,
            "border-color": "#4f46e5",
            "border-opacity": 0.8,
            ...nodeGlowEffect,
          },
        },
        {
          selector: 'node[type="core"]',
          style: {
            "background-color": "#f43f5e",
            "background-gradient-stop-colors": "#f43f5e #e11d48",
            "border-color": "#e11d48",
            width: "70px",
            height: "70px",
            "font-size": "14px",
            "text-outline-color": "#e11d48",
            "border-width": 3,
          },
        },
        {
          selector: 'node[type="field"]',
          style: {
            "background-color": "#8b5cf6",
            "background-gradient-stop-colors": "#8b5cf6 #7c3aed",
            "border-color": "#7c3aed",
            width: "55px",
            height: "55px",
            "font-size": "12px",
            "text-outline-color": "#7c3aed",
          },
        },
        {
          selector: 'node[type="career"]',
          style: {
            "background-color": "#10b981",
            "background-gradient-stop-colors": "#10b981 #059669",
            "border-color": "#059669",
            "text-outline-color": "#059669",
          },
        },
        {
          selector: 'node[type="tech"]',
          style: {
            "background-color": "#3b82f6",
            "background-gradient-stop-colors": "#3b82f6 #2563eb",
            "border-color": "#2563eb",
            "text-outline-color": "#2563eb",
          },
        },
        {
          selector: 'node[type="resource"]',
          style: {
            "background-color": "#f59e0b",
            "background-gradient-stop-colors": "#f59e0b #d97706",
            "border-color": "#d97706",
            "text-outline-color": "#d97706",
          },
        },
        {
          selector: 'node[type="language"]',
          style: {
            "background-color": "#06b6d4",
            "background-gradient-stop-colors": "#06b6d4 #0891b2",
            "border-color": "#0891b2",
            "text-outline-color": "#0891b2",
            shape: "round-rectangle",
          },
        },
        {
          selector: 'node[type="framework"]',
          style: {
            "background-color": "#6366f1",
            "background-gradient-stop-colors": "#6366f1 #4f46e5",
            "border-color": "#4f46e5",
            "text-outline-color": "#4f46e5",
            shape: "round-rectangle",
          },
        },
        {
          selector: 'node[type="concept"]',
          style: {
            "background-color": "#8b5cf6",
            "background-gradient-stop-colors": "#8b5cf6 #7c3aed",
            "border-color": "#7c3aed",
            "text-outline-color": "#7c3aed",
            shape: "diamond",
          },
        },
        {
          selector: 'node[type="algorithm"]',
          style: {
            "background-color": "#d946ef",
            "background-gradient-stop-colors": "#d946ef #c026d3",
            "border-color": "#c026d3",
            "text-outline-color": "#c026d3",
            shape: "pentagon",
          },
        },
        {
          selector: 'node[type="tool"]',
          style: {
            "background-color": "#0ea5e9",
            "background-gradient-stop-colors": "#0ea5e9 #0284c7",
            "border-color": "#0284c7",
            "text-outline-color": "#0284c7",
            shape: "round-rectangle",
          },
        },
        {
          selector: 'node[type="standard"]',
          style: {
            "background-color": "#14b8a6",
            "background-gradient-stop-colors": "#14b8a6 #0d9488",
            "border-color": "#0d9488",
            "text-outline-color": "#0d9488",
            shape: "octagon",
          },
        },
        {
          selector: 'node[type="certification"]',
          style: {
            "background-color": "#84cc16",
            "background-gradient-stop-colors": "#84cc16 #65a30d",
            "border-color": "#65a30d",
            "text-outline-color": "#65a30d",
            shape: "tag",
          },
        },
        {
          selector: 'node[type="influencer"]',
          style: {
            "background-color": "#ec4899",
            "background-gradient-stop-colors": "#ec4899 #db2777",
            "border-color": "#db2777",
            "text-outline-color": "#db2777",
            shape: "round-triangle",
          },
        },
        {
          selector: 'node[type="institution"]',
          style: {
            "background-color": "#f97316",
            "background-gradient-stop-colors": "#f97316 #ea580c",
            "border-color": "#ea580c",
            "text-outline-color": "#ea580c",
            shape: "square",
          },
        },
        {
          selector: 'node[type="book"]',
          style: {
            "background-color": "#eab308",
            "background-gradient-stop-colors": "#eab308 #ca8a04",
            "border-color": "#ca8a04",
            "text-outline-color": "#ca8a04",
            shape: "rectangle",
          },
        },
        {
          selector: "edge",
          style: {
            width: 2,
            "line-color": "#94a3b8",
            "line-opacity": 0.6,
            "target-arrow-color": "#94a3b8",
            "target-arrow-shape": "triangle",
            "curve-style": "bezier",
            "arrow-scale": 0.8,
          },
        },
        {
          selector: 'edge[type="belongs_to"]',
          style: {
            "line-color": "#94a3b8",
            "target-arrow-color": "#94a3b8",
          },
        },
        {
          selector: 'edge[type="inspired_by"]',
          style: {
            "line-color": "#f97316",
            "target-arrow-color": "#f97316",
            "line-style": "dashed",
          },
        },
        {
          selector: 'edge[type="commonly_used_with"]',
          style: {
            "line-color": "#06b6d4",
            "target-arrow-color": "#06b6d4",
            "target-arrow-shape": "none",
            "source-arrow-shape": "none",
            "line-style": "dotted",
          },
        },
        {
          selector: 'edge[type="evolved_into"]',
          style: {
            "line-color": "#10b981",
            "target-arrow-color": "#10b981",
            "arrow-scale": 1,
          },
        },
        {
          selector: 'edge[type="researched_in"]',
          style: {
            "line-color": "#8b5cf6",
            "target-arrow-color": "#8b5cf6",
            "line-style": "dashed",
          },
        },
        {
          selector: 'edge[type="corporate_backed"]',
          style: {
            "line-color": "#f43f5e",
            "target-arrow-color": "#f43f5e",
            "line-style": "solid",
            width: 3,
          },
        },
        {
          selector: ":selected",
          style: {
            "border-width": 4,
            "border-color": "#ec4899",
            "border-opacity": 1,
            "shadow-blur": 30,
            "shadow-color": "#ec4899",
            "shadow-opacity": 0.8,
            "shadow-offset-x": 0,
            "shadow-offset-y": 0,
            "background-opacity": 1,
            "background-blacken": -0.1,
            "line-color": "#ec4899",
            "target-arrow-color": "#ec4899",
            "source-arrow-color": "#ec4899",
          },
        },
        {
          selector: "node.hover",
          style: {
            "border-width": 3,
            "border-opacity": 1,
            "background-opacity": 1,
            "background-blacken": -0.1,
            "shadow-blur": 20,
            "shadow-opacity": 0.9,
          },
        },
        {
          selector: "edge.hover",
          style: {
            width: 3,
            "line-color": "#ec4899",
            "line-opacity": 1,
            "target-arrow-color": "#ec4899",
          },
        },
        // Connected edges and nodes highlighting
        {
          selector: "edge.highlighted",
          style: {
            "line-color": "#ec4899",
            "target-arrow-color": "#ec4899",
            width: 3,
            "line-opacity": 1,
            "z-index": 999,
          },
        },
        {
          selector: "node.highlighted",
          style: {
            "border-width": 3,
            "border-color": "#ec4899",
            "border-opacity": 1,
            "background-opacity": 1,
            "shadow-blur": 20,
            "shadow-opacity": 0.9,
            "z-index": 999,
          },
        },
        {
          selector: "node.faded",
          style: {
            opacity: 0.4,
          },
        },
        {
          selector: "edge.faded",
          style: {
            opacity: 0.2,
          },
        },
        // Pulse animation for trending nodes
        {
          selector: "node.trending",
          style: {
            "animation-name": "pulse",
            "animation-duration": "2s",
            "animation-timing-function": "ease-in-out",
            "animation-iteration-count": "infinite",
          },
        },
      ],
      layout: {
        name: "concentric",
        concentric: (node: any) => node.data("level"),
        levelWidth: () => 1,
        minNodeSpacing: 60,
        animate: true,
        animationDuration: 1000,
        animationEasing: "ease-in-out",
      },
      wheelSensitivity: 0.2,
      minZoom: 0.2,
      maxZoom: 3,
    })

    // Add event listeners
    cy.on("tap", "node", (evt) => {
      const node = evt.target.data("originalData")
      onNodeSelect(node)

      // Highlight connected nodes and edges
      cy.elements().removeClass("highlighted faded")
      const selectedNode = evt.target
      const connectedEdges = selectedNode.connectedEdges()
      const connectedNodes = connectedEdges.connectedNodes()

      cy.elements().not(selectedNode).not(connectedEdges).not(connectedNodes).addClass("faded")
      connectedEdges.addClass("highlighted")
      connectedNodes.addClass("highlighted")
    })

    cy.on("tap", (evt) => {
      if (evt.target === cy) {
        onNodeSelect(null)
        cy.elements().removeClass("highlighted faded")
      }
    })

    // Hover effects
    cy.on("mouseover", "node", (evt) => {
      evt.target.addClass("hover")
    })

    cy.on("mouseout", "node", (evt) => {
      evt.target.removeClass("hover")
    })

    cy.on("mouseover", "edge", (evt) => {
      evt.target.addClass("hover")
    })

    cy.on("mouseout", "edge", (evt) => {
      evt.target.removeClass("hover")
    })

    // Update zoom level when user zooms
    cy.on("zoom", () => {
      setZoomLevel(cy.zoom())
    })

    cyRef.current = cy
    setIsLoading(false)

    // Add animation to nodes
    setTimeout(() => {
      cy.nodes().forEach((node, i) => {
        setTimeout(() => {
          try {
            // Set initial state
            node.style({
              opacity: 0,
            })

            // Animate to final state
            node.animate({
              style: { opacity: 1 },
              duration: 300,
              easing: "ease-out-cubic",
            })

            // Add trending animation to nodes with high trend score
            const nodeData = node.data("originalData")
            if (nodeData.attributes?.trend_score && nodeData.attributes.trend_score > 80) {
              node.addClass("trending")
            }
          } catch (error) {
            console.error("Animation error:", error)
            // Fallback in case of animation error
            node.style({ opacity: 1 })
          }
        }, i * 20) // Stagger the animations
      })
    }, 500)

    return () => {
      cy.destroy()
    }
  }, [data, onNodeSelect])

  // Update graph when filters change
  useEffect(() => {
    if (!cyRef.current) return

    cyRef.current.elements().remove()
    cyRef.current.add(transformDataToCytoscape(data, filters))

    cyRef.current
      .layout({
        name: "concentric",
        concentric: (node: any) => node.data("level"),
        levelWidth: () => 1,
        minNodeSpacing: 60,
        animate: true,
        animationDuration: 800,
        animationEasing: "ease-in-out",
      })
      .run()

    // Add animation to nodes
    cyRef.current.nodes().forEach((node, i) => {
      setTimeout(() => {
        try {
          // Set initial state
          node.style({
            opacity: 0,
          })

          // Animate to final state
          node.animate({
            style: { opacity: 1 },
            duration: 300,
            easing: "ease-out-cubic",
          })

          // Add trending animation to nodes with high trend score
          const nodeData = node.data("originalData")
          if (nodeData.attributes?.trend_score && nodeData.attributes.trend_score > 80) {
            node.addClass("trending")
          }
        } catch (error) {
          console.error("Animation error:", error)
          // Fallback in case of animation error
          node.style({ opacity: 1 })
        }
      }, i * 20) // Stagger the animations
    })

    // Apply current visual mode
    changeVisualMode(visualMode)
  }, [filters, data, changeVisualMode, visualMode])

  // Highlight selected node
  useEffect(() => {
    if (!cyRef.current || !selectedNode) return

    const selectedCyNode = cyRef.current.getElementById(selectedNode.id)
    if (selectedCyNode.length > 0) {
      cyRef.current.elements().removeClass("highlighted faded")

      const connectedEdges = selectedCyNode.connectedEdges()
      const connectedNodes = connectedEdges.connectedNodes()

      cyRef.current.elements().not(selectedCyNode).not(connectedEdges).not(connectedNodes).addClass("faded")
      connectedEdges.addClass("highlighted")
      connectedNodes.addClass("highlighted")

      // Center on the selected node with animation
      try {
        cyRef.current.animate({
          center: {
            eles: selectedCyNode,
          },
          zoom: 1.5,
          duration: 500,
        })
      } catch (error) {
        console.error("Animation error:", error)
        // Fallback in case of animation error
        cyRef.current.center(selectedCyNode)
        cyRef.current.zoom(1.5)
      }
    }
  }, [selectedNode])

  return (
    <div className="w-full h-full relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-10">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute top-0 w-16 h-16 rounded-full border-4 border-primary/20 animate-pulse"></div>
              <div className="absolute top-0 w-16 h-16 rounded-full border-t-4 border-primary animate-spin"></div>
            </div>
            <p className="text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
              Loading Universe...
            </p>
          </div>
        </div>
      )}

      <div
        ref={containerRef}
        className={cn(
          "w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))]",
          "from-background via-background/95 to-background/90",
          isFullscreen ? "fixed inset-0 z-50" : "",
        )}
      />

      {/* Controls */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2 p-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-primary/20 shadow-glow z-10"
          >
            <TooltipProvider delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleZoomOut} className="rounded-full h-8 w-8">
                    <ZoomOut className="h-4 w-4" />
                    <span className="sr-only">Zoom out</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Zoom out</p>
                </TooltipContent>
              </Tooltip>

              <div className="px-2 text-xs font-mono text-muted-foreground">{Math.round(zoomLevel * 100)}%</div>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleZoomIn} className="rounded-full h-8 w-8">
                    <ZoomIn className="h-4 w-4" />
                    <span className="sr-only">Zoom in</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Zoom in</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleFullscreenToggle} className="rounded-full h-8 w-8">
                    {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                    <span className="sr-only">Toggle fullscreen</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>{isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowAdvancedControls(!showAdvancedControls)}
                    className="rounded-full h-8 w-8"
                  >
                    <Filter className="h-4 w-4" />
                    <span className="sr-only">Advanced controls</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Advanced controls</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggle3DMode}
                    className={cn("rounded-full h-8 w-8", is3DMode && "bg-primary/20")}
                  >
                    <Layers className="h-4 w-4" />
                    <span className="sr-only">Toggle 3D mode</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>{is3DMode ? "Exit 3D mode" : "Enter 3D mode"}</p>
                </TooltipContent>
              </Tooltip>

              {is3DMode && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setRotationAngle(0)}
                      className="rounded-full h-8 w-8"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span className="sr-only">Reset rotation</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <p>Reset rotation</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </TooltipProvider>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Advanced Controls Panel */}
      <AnimatePresence>
        {showAdvancedControls && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 p-4 rounded-lg bg-background/90 backdrop-blur-sm border border-primary/20 shadow-glow z-10 w-[90%] max-w-md"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Visual Mapping</h3>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeVisualMode("default")}
                    className={cn(visualMode === "default" && "bg-primary/20")}
                  >
                    Default
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeVisualMode("salary")}
                    className={cn(visualMode === "salary" && "bg-green-500/20")}
                  >
                    Salary
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeVisualMode("trend")}
                    className={cn(visualMode === "trend" && "bg-purple-500/20")}
                  >
                    Trend
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeVisualMode("demand")}
                    className={cn(visualMode === "demand" && "bg-blue-500/20")}
                  >
                    Demand
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeVisualMode("research")}
                    className={cn(visualMode === "research" && "bg-amber-500/20")}
                  >
                    Research
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Filters</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Min Salary</span>
                      <span>${filters.minSalary?.toLocaleString() || "0"}</span>
                    </div>
                    <Slider
                      defaultValue={[filters.minSalary || 0]}
                      max={200000}
                      step={10000}
                      onValueChange={(value) => onFilterChange({ minSalary: value[0] })}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Min Trend Score</span>
                      <span>{filters.minTrendScore || 0}</span>
                    </div>
                    <Slider
                      defaultValue={[filters.minTrendScore || 0]}
                      max={100}
                      step={5}
                      onValueChange={(value) => onFilterChange({ minTrendScore: value[0] })}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Max Learning Curve</span>
                      <span>{filters.maxLearningCurve || 10}/10</span>
                    </div>
                    <Slider
                      defaultValue={[filters.maxLearningCurve || 10]}
                      max={10}
                      step={1}
                      onValueChange={(value) => onFilterChange({ maxLearningCurve: value[0] })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Edge Types</h3>
                <div className="flex flex-wrap gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        Edge Types <ChevronDown className="ml-2 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Show Edge Types</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() =>
                          onFilterChange({
                            showEdgeTypes: [
                              "belongs_to",
                              "inspired_by",
                              "commonly_used_with",
                              "evolved_into",
                              "researched_in",
                              "corporate_backed",
                              "parent_child",
                            ],
                          })
                        }
                      >
                        Show All
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onFilterChange({ showEdgeTypes: ["belongs_to", "parent_child"] })}
                      >
                        Hierarchy Only
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onFilterChange({ showEdgeTypes: ["commonly_used_with"] })}>
                        Used Together
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onFilterChange({ showEdgeTypes: ["evolved_into"] })}>
                        Evolution
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onFilterChange({ showEdgeTypes: ["corporate_backed"] })}>
                        Corporate Backing
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Focus Field</h3>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onFilterChange({ focusField: undefined })}
                    className={cn(!filters.focusField && "bg-primary/20")}
                  >
                    All
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onFilterChange({ focusField: "ai" })}
                    className={cn(filters.focusField === "ai" && "bg-purple-500/20")}
                  >
                    AI
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onFilterChange({ focusField: "web" })}
                    className={cn(filters.focusField === "web" && "bg-blue-500/20")}
                  >
                    Web
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onFilterChange({ focusField: "cybersecurity" })}
                    className={cn(filters.focusField === "cybersecurity" && "bg-red-500/20")}
                  >
                    Security
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 right-6 z-10"
          >
            <Card className="p-3 text-xs bg-background/80 backdrop-blur-sm border-primary/20 shadow-glow">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#f43f5e] to-[#e11d48] shadow-glow-sm"></span>
                  <span>Core</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] shadow-glow-sm"></span>
                  <span>Field</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] shadow-glow-sm"></span>
                  <span>Career</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#2563eb] shadow-glow-sm"></span>
                  <span>Tech</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] shadow-glow-sm"></span>
                  <span>Resource</span>
                </div>
                {visualMode !== "default" && (
                  <div className="mt-1 pt-1 border-t border-primary/10">
                    <Badge variant="outline" className="bg-primary/10 text-[10px]">
                      {visualMode === "salary" && "Color = Salary"}
                      {visualMode === "trend" && "Glow = Trend"}
                      {visualMode === "demand" && "Size = Demand"}
                      {visualMode === "research" && "Shape = Research"}
                    </Badge>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Helper functions
function getNodeDefaultSize(type: string): number {
  switch (type) {
    case "core":
      return 70
    case "field":
      return 55
    case "career":
    case "tech":
    case "language":
    case "framework":
      return 45
    default:
      return 40
  }
}

function getNodeDefaultColor(type: string): string {
  switch (type) {
    case "core":
      return "#f43f5e"
    case "field":
      return "#8b5cf6"
    case "career":
      return "#10b981"
    case "tech":
      return "#3b82f6"
    case "resource":
      return "#f59e0b"
    case "language":
      return "#06b6d4"
    case "framework":
      return "#6366f1"
    case "concept":
      return "#8b5cf6"
    case "algorithm":
      return "#d946ef"
    case "tool":
      return "#0ea5e9"
    case "standard":
      return "#14b8a6"
    case "certification":
      return "#84cc16"
    case "influencer":
      return "#ec4899"
    case "institution":
      return "#f97316"
    case "book":
      return "#eab308"
    default:
      return "#6366f1"
  }
}

function getNodeShadowBlur(type: string): number {
  switch (type) {
    case "core":
      return 25
    case "field":
      return 15
    case "career":
    case "tech":
      return 12
    default:
      return 10
  }
}

function adjustColor(color: string, amount: number): string {
  // Convert hex to RGB
  let r = Number.parseInt(color.substring(1, 3), 16)
  let g = Number.parseInt(color.substring(3, 5), 16)
  let b = Number.parseInt(color.substring(5, 7), 16)

  // Adjust
  r = Math.max(0, Math.min(255, r + amount))
  g = Math.max(0, Math.min(255, g + amount))
  b = Math.max(0, Math.min(255, b + amount))

  // Convert back to hex
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`
}

function transformDataToCytoscape(data: TechDataType, filters: GraphCanvasProps["filters"]) {
  const elements: cytoscape.ElementDefinition[] = []

  // Filter nodes based on filters
  const filteredNodes = data.nodes.filter((node) => {
    // Basic type filters
    if (filters.showCareers && node.type === "career") return true
    if (
      filters.showTech &&
      (node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool")
    )
      return true
    if (filters.showResources && (node.type === "resource" || node.type === "book")) return true
    if (node.type === "core" || node.type === "field") return true

    // Advanced filters
    if (filters.minSalary && node.attributes?.avg_salary_usd && node.attributes.avg_salary_usd < filters.minSalary) {
      return false
    }

    if (filters.minTrendScore && node.attributes?.trend_score && node.attributes.trend_score < filters.minTrendScore) {
      return false
    }

    if (
      filters.maxLearningCurve &&
      node.attributes?.learning_curve &&
      node.attributes.learning_curve > filters.maxLearningCurve
    ) {
      return false
    }

    // Focus field filter
    if (filters.focusField) {
      if (node.id === filters.focusField) return true
      if (node.parents?.includes(filters.focusField)) return true

      // Check if this node is a child of the focus field
      const focusNode = data.nodes.find((n) => n.id === filters.focusField)
      if (focusNode && focusNode.children?.includes(node.id)) return true

      return false
    }

    return false
  })

  // Add nodes
  filteredNodes.forEach((node) => {
    let nodeSize = getNodeDefaultSize(node.type)

    // Use attributes for visual properties if available
    if (node.attributes) {
      // Scale node size based on job postings or github stars if available
      if (node.attributes.job_postings) {
        const scaleFactor = Math.log10(node.attributes.job_postings) / 5
        nodeSize = Math.max(30, Math.min(70, nodeSize * scaleFactor))
      } else if (node.attributes.github_stars) {
        const scaleFactor = Math.log10(node.attributes.github_stars) / 5
        nodeSize = Math.max(30, Math.min(70, nodeSize * scaleFactor))
      }
    }

    elements.push({
      data: {
        id: node.id,
        label: node.label,
        type: node.type,
        size: nodeSize,
        baseSize: nodeSize, // Store original size for 3D scaling
        level: getNodeLevel(node.id, data),
        originalData: node,
        // Add additional data for visualization
        attributes: node.attributes || {},
      },
    })
  })

  // Add edges from explicit edge definitions if available
  if (data.edges) {
    data.edges.forEach((edge) => {
      // Check if both source and target exist in filtered nodes
      if (filteredNodes.some((n) => n.id === edge.source) && filteredNodes.some((n) => n.id === edge.target)) {
        // Filter by edge type if specified
        if (filters.showEdgeTypes && !filters.showEdgeTypes.includes(edge.type)) {
          return
        }

        elements.push({
          data: {
            id: `${edge.source}-${edge.target}`,
            source: edge.source,
            target: edge.target,
            type: edge.type,
            weight: edge.weight || 1,
            label: edge.label,
          },
        })
      }
    })
  } else {
    // Fallback to using children property for edges
    filteredNodes.forEach((node) => {
      if (node.children) {
        node.children.forEach((childId) => {
          // Check if child exists in filtered nodes
          if (filteredNodes.some((n) => n.id === childId)) {
            elements.push({
              data: {
                id: `${node.id}-${childId}`,
                source: node.id,
                target: childId,
                type: "parent_child",
                weight: 1,
              },
            })
          }
        })
      }
    })
  }

  return elements
}

function getNodeLevel(nodeId: string, data: TechDataType): number {
  // Core node is level 0
  if (nodeId === "cs") return 0

  // Find parent-child relationships to determine level
  let level = 1
  let found = false

  const findLevel = (currentId: string, currentLevel: number) => {
    if (currentId === nodeId) {
      level = currentLevel
      found = true
      return
    }

    // Check explicit edges first if available
    if (data.edges) {
      const childEdges = data.edges.filter(
        (edge) => edge.source === currentId && (edge.type === "parent_child" || edge.type === "belongs_to"),
      )
      childEdges.forEach((edge) => {
        if (!found) findLevel(edge.target, currentLevel + 1)
      })
    }

    // Fallback to children property
    const node = data.nodes.find((n) => n.id === currentId)
    if (node && node.children) {
      node.children.forEach((childId) => {
        if (!found) findLevel(childId, currentLevel + 1)
      })
    }
  }

  findLevel("cs", 1)
  return level
}

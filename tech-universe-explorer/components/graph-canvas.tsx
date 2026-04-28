"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import cytoscape from "cytoscape"
import { ZoomIn, ZoomOut, Maximize, Minimize } from "lucide-react"
import type { Node, TechDataType } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface GraphCanvasProps {
  data: TechDataType
  filters: {
    showCareers: boolean
    showTech: boolean
    showResources: boolean
    viewMode: "tech" | "career" | "resource" | "money" | "people"
  }
  onNodeSelect: (node: Node | null) => void
  selectedNode: Node | null
}

export function GraphCanvas({ data, filters, onNodeSelect, selectedNode }: GraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cyRef = useRef<cytoscape.Core | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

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

  // Initialize cytoscape
  useEffect(() => {
    if (!containerRef.current) return

    // Define node glow effect
    const nodeGlowEffect = {
      "overlay-opacity": 0,
      "overlay-color": "#000",
      "overlay-padding": 10,
      "shadow-blur": (ele: any) => {
        const type = ele.data("type")
        if (type === "core") return 25
        if (type === "field") return 15
        return 10
      },
      "shadow-color": (ele: any) => {
        const type = ele.data("type")
        if (type === "core") return "#f43f5e"
        if (type === "field") return "#8b5cf6"
        if (type === "career") return "#10b981"
        if (type === "tech") return "#3b82f6"
        if (type === "resource") return "#f59e0b"
        return "#6366f1"
      },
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

    // Add animation to nodes - Fixed to avoid the animation error
    setTimeout(() => {
      cy.nodes().forEach((node, i) => {
        setTimeout(() => {
          try {
            // Set initial state
            node.style({
              opacity: 0,
            })

            // Animate to final state - using a simpler animation to avoid errors
            node.animate({
              style: { opacity: 1 },
              duration: 300,
              easing: "ease-out-cubic",
            })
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

    // Add animation to nodes - Fixed to avoid the animation error
    cyRef.current.nodes().forEach((node, i) => {
      setTimeout(() => {
        try {
          // Set initial state
          node.style({
            opacity: 0,
          })

          // Animate to final state - using a simpler animation to avoid errors
          node.animate({
            style: { opacity: 1 },
            duration: 300,
            easing: "ease-out-cubic",
          })
        } catch (error) {
          console.error("Animation error:", error)
          // Fallback in case of animation error
          node.style({ opacity: 1 })
        }
      }, i * 20) // Stagger the animations
    })
  }, [filters, data])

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
            </TooltipProvider>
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
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function transformDataToCytoscape(data: TechDataType, filters: GraphCanvasProps["filters"]) {
  const elements: cytoscape.ElementDefinition[] = []

  // Filter nodes based on filters
  const filteredNodes = data.nodes.filter((node) => {
    if (filters.showCareers && node.type === "career") return true
    if (filters.showTech && node.type === "tech") return true
    if (filters.showResources && node.type === "resource") return true
    if (node.type === "core" || node.type === "field") return true
    return false
  })

  // Add nodes
  filteredNodes.forEach((node) => {
    let nodeSize = 40
    if (node.type === "core") nodeSize = 70
    else if (node.type === "field") nodeSize = 55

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

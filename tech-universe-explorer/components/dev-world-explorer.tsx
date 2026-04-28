"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Header } from "./header"
import { Sidebar } from "./sidebar"
import { GraphCanvas } from "./graph-canvas"
import { NodeDetailPanel } from "./node-detail-panel"
import { enhancedTechData } from "@/lib/enhanced-tech-data"
import type { Node } from "@/lib/types"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { PanelLeft, PanelRight } from "lucide-react"

export function DevWorldExplorer() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [filters, setFilters] = useState({
    showCareers: true,
    showTech: true,
    showResources: true,
    viewMode: "tech" as "tech" | "career" | "resource" | "money" | "people",
  })
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) {
      setLeftSidebarOpen(false)
      setRightSidebarOpen(false)
    }
  }, [isMobile])

  const handleNodeSelect = (node: Node | null) => {
    setSelectedNode(node)
    if (node && isMobile) {
      setRightSidebarOpen(true)
      setLeftSidebarOpen(false)
    }
  }

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters({ ...filters, ...newFilters })
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gradient-to-br from-background to-background/90">
      <Header />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left sidebar toggle button (mobile) */}
        <AnimatePresence>
          {isMobile && !leftSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute left-4 top-4 z-50"
            >
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  setLeftSidebarOpen(true)
                  setRightSidebarOpen(false)
                }}
                className="rounded-full bg-background/80 backdrop-blur-sm border-primary/20 shadow-glow"
              >
                <PanelLeft className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left Sidebar */}
        <AnimatePresence>
          {leftSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={cn(
                "w-80 border-r border-primary/10 backdrop-blur-md bg-background/40",
                isMobile ? "absolute inset-y-0 left-0 z-40 w-[85%]" : "relative",
              )}
            >
              <Sidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClose={() => setLeftSidebarOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className="flex-1 relative overflow-hidden">
          <GraphCanvas
            data={enhancedTechData}
            filters={filters}
            onNodeSelect={handleNodeSelect}
            selectedNode={selectedNode}
          />
        </div>

        {/* Right sidebar toggle button (mobile) */}
        <AnimatePresence>
          {isMobile && !rightSidebarOpen && selectedNode && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-4 top-4 z-50"
            >
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  setRightSidebarOpen(true)
                  setLeftSidebarOpen(false)
                }}
                className="rounded-full bg-background/80 backdrop-blur-sm border-primary/20 shadow-glow"
              >
                <PanelRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Sidebar */}
        <AnimatePresence>
          {rightSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={cn(
                "w-96 border-l border-primary/10 backdrop-blur-md bg-background/40",
                isMobile ? "absolute inset-y-0 right-0 z-40 w-[85%]" : "relative",
              )}
            >
              <NodeDetailPanel
                node={selectedNode}
                onClose={() => {
                  setRightSidebarOpen(false)
                  if (isMobile) setSelectedNode(null)
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

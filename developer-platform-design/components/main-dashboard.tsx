"use client"

import { useState, useEffect } from "react"
import { CommandPalette } from "@/components/command-palette"
import { MainContent } from "@/components/main-content"
import { LeftSidebar } from "@/components/left-sidebar"
import { TopBar } from "@/components/top-bar"
import { BottomDock } from "@/components/bottom-dock"
import { RightPanel } from "@/components/right-panel"
import { SidebarProvider } from "@/components/ui/sidebar"

export function MainDashboard() {
  const [activeServer, setActiveServer] = useState<string | null>(null)
  const [activeView, setActiveView] = useState<"dashboard" | "server" | "project" | "collaboration">("dashboard")
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [showRightPanel, setShowRightPanel] = useState(true)
  const [bottomDockHeight, setBottomDockHeight] = useState(300)
  const [showBottomDock, setShowBottomDock] = useState(false)
  const [activeDockTab, setActiveDockTab] = useState<"terminal" | "preview" | "logs" | "chat">("terminal")

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command palette (Cmd/Ctrl + K)
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setShowCommandPalette(true)
      }

      // Toggle bottom dock (Ctrl + J)
      if ((e.metaKey || e.ctrlKey) && e.key === "j") {
        e.preventDefault()
        setShowBottomDock((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        {/* Left Sidebar */}
        <LeftSidebar
          activeServer={activeServer}
          setActiveServer={setActiveServer}
          activeView={activeView}
          setActiveView={setActiveView}
        />

        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top Bar */}
          <TopBar
            activeServer={activeServer}
            activeView={activeView}
            setShowRightPanel={setShowRightPanel}
            showRightPanel={showRightPanel}
            setShowCommandPalette={setShowCommandPalette}
          />

          <div className="flex flex-1 overflow-hidden">
            {/* Main Content */}
            <div
              className={`flex-1 overflow-hidden ${showBottomDock ? "h-[calc(100%-" + bottomDockHeight + "px)]" : "h-full"}`}
            >
              <MainContent activeServer={activeServer} activeView={activeView} />
            </div>

            {/* Right Panel */}
            {showRightPanel && <RightPanel activeView={activeView} activeServer={activeServer} />}
          </div>

          {/* Bottom Dock */}
          {showBottomDock && (
            <BottomDock
              height={bottomDockHeight}
              setHeight={setBottomDockHeight}
              activeTab={activeDockTab}
              setActiveTab={setActiveDockTab}
              onClose={() => setShowBottomDock(false)}
            />
          )}
        </div>

        {/* Command Palette */}
        {showCommandPalette && (
          <CommandPalette
            onClose={() => setShowCommandPalette(false)}
            onSelectServer={setActiveServer}
            onSelectView={setActiveView}
            onToggleBottomDock={() => setShowBottomDock((prev) => !prev)}
            onToggleRightPanel={() => setShowRightPanel((prev) => !prev)}
          />
        )}
      </div>
    </SidebarProvider>
  )
}

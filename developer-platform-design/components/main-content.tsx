"use client"
import { DashboardView } from "@/components/views/dashboard-view"
import { ServerView } from "@/components/views/server-view"
import { ProjectView } from "@/components/views/project-view"
import { CollaborationView } from "@/components/views/collaboration-view"

interface MainContentProps {
  activeServer: string | null
  activeView: "dashboard" | "server" | "project" | "collaboration"
}

export function MainContent({ activeServer, activeView }: MainContentProps) {
  return (
    <div className="h-full overflow-auto">
      {activeView === "dashboard" && <DashboardView />}
      {activeView === "server" && <ServerView serverId={activeServer} />}
      {activeView === "project" && <ProjectView />}
      {activeView === "collaboration" && <CollaborationView />}
    </div>
  )
}

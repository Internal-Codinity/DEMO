import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectOverview } from "@/components/projects/project-overview"
import { ProjectTasks } from "@/components/projects/project-tasks"
import { projects } from "@/mock-data/projects"

export const metadata: Metadata = {
  title: "Project Details",
  description: "View and manage project details",
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{project.name}</h2>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <ProjectOverview project={project} />
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <ProjectTasks projectId={project.id} />
        </TabsContent>

        <TabsContent value="files" className="space-y-4">
          <div className="rounded-md border p-4">
            <h3 className="text-lg font-medium">Project Files</h3>
            <p className="text-sm text-muted-foreground">This section will display project files and directories.</p>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="rounded-md border p-4">
            <h3 className="text-lg font-medium">Project Settings</h3>
            <p className="text-sm text-muted-foreground">Configure project settings and preferences.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

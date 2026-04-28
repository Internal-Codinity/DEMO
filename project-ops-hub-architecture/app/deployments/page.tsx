import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DeploymentHistory } from "@/components/deployments/deployment-history"
import { DeploymentPipeline } from "@/components/deployments/deployment-pipeline"
import { mockDeploymentData } from "@/mock-data/deployments"

export const metadata: Metadata = {
  title: "Deployments",
  description: "Deployment history and pipeline",
}

export default function DeploymentsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Deployments</h2>
      </div>

      <Tabs defaultValue="history" className="space-y-4">
        <TabsList>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="space-y-4">
          <DeploymentHistory deployments={mockDeploymentData.deployments} />
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-4">
          <DeploymentPipeline pipelines={mockDeploymentData.pipelines} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

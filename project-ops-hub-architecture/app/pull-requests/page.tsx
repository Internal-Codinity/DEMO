import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PullRequestsList } from "@/components/pull-requests/pull-requests-list"
import { PullRequestsStats } from "@/components/pull-requests/pull-requests-stats"

export const metadata: Metadata = {
  title: "Pull Requests",
  description: "Manage pull requests across repositories",
}

export default function PullRequestsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Pull Requests</h2>
      </div>

      <PullRequestsStats />

      <Tabs defaultValue="open" className="space-y-4">
        <TabsList>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>

        <TabsContent value="open" className="space-y-4">
          <PullRequestsList status="open" />
        </TabsContent>

        <TabsContent value="closed" className="space-y-4">
          <PullRequestsList status="closed" />
        </TabsContent>

        <TabsContent value="draft" className="space-y-4">
          <PullRequestsList status="draft" />
        </TabsContent>
      </Tabs>
    </div>
  )
}

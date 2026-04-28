import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GitRepositories } from "@/components/git/git-repositories"
import { GitCommits } from "@/components/git/git-commits"
import { GitBranches } from "@/components/git/git-branches"

export const metadata: Metadata = {
  title: "Git",
  description: "Git repositories and operations",
}

export default function GitPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Git</h2>
      </div>

      <Tabs defaultValue="repositories" className="space-y-4">
        <TabsList>
          <TabsTrigger value="repositories">Repositories</TabsTrigger>
          <TabsTrigger value="commits">Commits</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
        </TabsList>

        <TabsContent value="repositories" className="space-y-4">
          <GitRepositories />
        </TabsContent>

        <TabsContent value="commits" className="space-y-4">
          <GitCommits />
        </TabsContent>

        <TabsContent value="branches" className="space-y-4">
          <GitBranches />
        </TabsContent>
      </Tabs>
    </div>
  )
}

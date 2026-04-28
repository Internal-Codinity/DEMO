import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TestSuites } from "@/components/testing/test-suites"
import { TestResults } from "@/components/testing/test-results"
import { TestCoverage } from "@/components/testing/test-coverage"

export const metadata: Metadata = {
  title: "Testing",
  description: "Test suites and results",
}

export default function TestingPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Testing</h2>
      </div>

      <Tabs defaultValue="suites" className="space-y-4">
        <TabsList>
          <TabsTrigger value="suites">Test Suites</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="coverage">Coverage</TabsTrigger>
        </TabsList>

        <TabsContent value="suites" className="space-y-4">
          <TestSuites />
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          <TestResults />
        </TabsContent>

        <TabsContent value="coverage" className="space-y-4">
          <TestCoverage />
        </TabsContent>
      </Tabs>
    </div>
  )
}

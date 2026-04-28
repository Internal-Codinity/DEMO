import type { Metadata } from "next"
import { AlertCircle, CheckCircle, Code2, FileWarning } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CodeQualityMetrics } from "@/components/code-quality/code-quality-metrics"
import { CodeQualityIssues } from "@/components/code-quality/code-quality-issues"
import { mockCodeQualityData } from "@/mock-data/code-quality"

export const metadata: Metadata = {
  title: "Code Quality - ProjectOps Hub",
  description: "Monitor and improve your code quality",
}

export default function CodeQualityPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Code Quality</h1>
          <div className="flex items-center gap-2">
            <Button>
              <Code2 className="mr-2 h-4 w-4" />
              Run Analysis
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
              <Code2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCodeQualityData.overallScore}%</div>
              <Progress value={mockCodeQualityData.overallScore} className="h-2 mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Issues</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCodeQualityData.issues.total}</div>
              <p className="text-xs text-muted-foreground">
                {mockCodeQualityData.issues.critical} critical, {mockCodeQualityData.issues.major} major,{" "}
                {mockCodeQualityData.issues.minor} minor
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Code Coverage</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCodeQualityData.coverage}%</div>
              <Progress value={mockCodeQualityData.coverage} className="h-2 mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Technical Debt</CardTitle>
              <FileWarning className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCodeQualityData.technicalDebt.days}d</div>
              <p className="text-xs text-muted-foreground">
                {mockCodeQualityData.technicalDebt.percentage}% of codebase
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="metrics" className="space-y-4">
          <TabsList>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
            <TabsTrigger value="coverage">Coverage</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="metrics" className="space-y-4">
            <CodeQualityMetrics data={mockCodeQualityData} />
          </TabsContent>
          <TabsContent value="issues" className="space-y-4">
            <CodeQualityIssues issues={mockCodeQualityData.issuesList} />
          </TabsContent>
          <TabsContent value="coverage" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Code Coverage</CardTitle>
                <CardDescription>Test coverage across your codebase</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Overall Coverage</h3>
                      <p className="text-sm text-muted-foreground">
                        {mockCodeQualityData.coverage}% of code covered by tests
                      </p>
                    </div>
                    <Button variant="outline">View Report</Button>
                  </div>
                  <Progress value={mockCodeQualityData.coverage} className="h-2" />

                  <div className="space-y-3 mt-4">
                    <h3 className="font-medium">Coverage by Directory</h3>
                    {mockCodeQualityData.coverageByDirectory.map((dir, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>{dir.name}</span>
                          <span>{dir.coverage}%</span>
                        </div>
                        <Progress value={dir.coverage} className="h-1.5" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Quality History</CardTitle>
                <CardDescription>Code quality trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Quality Trend</h3>
                      <p className="text-sm text-muted-foreground">{mockCodeQualityData.trend} over the last 30 days</p>
                    </div>
                    <Button variant="outline">Export Data</Button>
                  </div>

                  <div className="space-y-3 mt-4">
                    <h3 className="font-medium">Recent Analyses</h3>
                    {mockCodeQualityData.history.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm border-b pb-2">
                        <div>
                          <div className="font-medium">{item.date}</div>
                          <div className="text-xs text-muted-foreground">Branch: {item.branch}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-sm">{item.score}%</div>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

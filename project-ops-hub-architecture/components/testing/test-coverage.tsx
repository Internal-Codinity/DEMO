"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockCoverageData } from "@/mock-data/test-coverage"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

export function TestCoverage() {
  // Sort projects by coverage
  const sortedProjects = [...mockCoverageData.projects].sort((a, b) => b.coverage - a.coverage)

  // Get coverage by type
  const coverageByType = [
    { name: "Statements", value: mockCoverageData.overall.statements },
    { name: "Branches", value: mockCoverageData.overall.branches },
    { name: "Functions", value: mockCoverageData.overall.functions },
    { name: "Lines", value: mockCoverageData.overall.lines },
  ]

  // Get coverage trend data
  const trendData = mockCoverageData.trend.map((item) => ({
    date: item.date,
    coverage: item.coverage,
  }))

  // Color function for bars
  const getBarColor = (value: number) => {
    if (value >= 80) return "#22c55e"
    if (value >= 60) return "#f59e0b"
    return "#ef4444"
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overall Coverage</CardTitle>
            <CardDescription>Percentage of code covered by tests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCoverageData.overall.total}%</div>
            <Progress value={mockCoverageData.overall.total} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {mockCoverageData.overall.trend > 0
                ? `↑ ${mockCoverageData.overall.trend}% from last run`
                : `↓ ${Math.abs(mockCoverageData.overall.trend)}% from last run`}
            </p>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Statements</CardTitle>
            <CardDescription>Statement coverage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCoverageData.overall.statements}%</div>
            <Progress value={mockCoverageData.overall.statements} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Branches</CardTitle>
            <CardDescription>Branch coverage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCoverageData.overall.branches}%</div>
            <Progress value={mockCoverageData.overall.branches} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Functions</CardTitle>
            <CardDescription>Function coverage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCoverageData.overall.functions}%</div>
            <Progress value={mockCoverageData.overall.functions} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">By Project</TabsTrigger>
          <TabsTrigger value="types">By Type</TabsTrigger>
          <TabsTrigger value="trend">Trend</TabsTrigger>
        </TabsList>
        <TabsContent value="projects">
          <Card>
            <CardHeader>
              <CardTitle>Coverage by Project</CardTitle>
              <CardDescription>Test coverage across different projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sortedProjects} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={150} />
                    <Tooltip formatter={(value) => [`${value}%`, "Coverage"]} />
                    <Bar dataKey="coverage" radius={[0, 4, 4, 0]}>
                      {sortedProjects.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getBarColor(entry.coverage)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="types">
          <Card>
            <CardHeader>
              <CardTitle>Coverage by Type</CardTitle>
              <CardDescription>Test coverage across different code types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={coverageByType}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, "Coverage"]} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                      {coverageByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getBarColor(entry.value)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="trend">
          <Card>
            <CardHeader>
              <CardTitle>Coverage Trend</CardTitle>
              <CardDescription>Test coverage over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, "Coverage"]} />
                    <Bar dataKey="coverage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Files with Low Coverage</h3>
        <div className="space-y-2">
          {mockCoverageData.lowCoverageFiles.map((file, index) => (
            <div key={index} className="rounded-md border p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{file.path}</div>
                  <div className="text-xs text-muted-foreground mt-1">Project: {file.project}</div>
                </div>
                <div className="text-sm font-medium">{file.coverage}%</div>
              </div>
              <Progress value={file.coverage} className="h-1.5 mt-2" />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <div>
                  Lines: {file.lines.covered}/{file.lines.total}
                </div>
                <div>
                  Functions: {file.functions.covered}/{file.functions.total}
                </div>
                <div>
                  Branches: {file.branches.covered}/{file.branches.total}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

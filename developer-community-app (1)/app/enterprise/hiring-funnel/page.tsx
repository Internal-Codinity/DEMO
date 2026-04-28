import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { HiringFunnelCanvas } from "@/components/enterprise/hiring-funnel/hiring-funnel-canvas"
import { HiringBenchmarks } from "@/components/enterprise/hiring-funnel/hiring-benchmarks"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Filter, Download, Share2, BarChart } from "lucide-react"

export const metadata: Metadata = {
  title: "Hiring Funnel Performance",
  description: "Optimize your hiring process with data-driven insights",
}

export default function HiringFunnelPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
        <EnterpriseSidebar />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Hiring Funnel Performance</h1>
                <p className="text-muted-foreground mt-1">
                  Optimize your hiring process with data-driven insights and benchmarks
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button size="sm">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Post Job
                </Button>
              </div>
            </div>

            <Card className="mb-8">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Hiring Funnel Canvas</CardTitle>
                    <CardDescription>Visualize your hiring pipeline from job post to hire</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      React Developer
                    </Badge>
                    <Badge variant="outline">India</Badge>
                    <Badge variant="outline">Last 90 days</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <HiringFunnelCanvas />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Benchmarks</CardTitle>
                  <CardDescription>Your funnel vs industry averages for React Developers in India</CardDescription>
                </CardHeader>
                <CardContent>
                  <HiringBenchmarks />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funnel Insights</CardTitle>
                  <CardDescription>Key metrics and optimization opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Dropoff Points</h4>
                      <div className="space-y-3">
                        <div className="rounded-lg border p-3 bg-amber-50 border-amber-200">
                          <div className="flex items-center gap-2">
                            <BarChart className="h-4 w-4 text-amber-500" />
                            <p className="text-sm font-medium text-amber-700">80% drop at code test</p>
                          </div>
                          <p className="text-xs text-amber-600 mt-1">
                            Candidates report test is too long (avg. 2.5 hours). Consider shortening to 1 hour.
                          </p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2">
                            <BarChart className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">45% drop after first interview</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Candidates cite unclear role expectations. Consider improving job descriptions.
                          </p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2">
                            <BarChart className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">30% drop at offer stage</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Compensation below market rate by ~15%. Consider adjusting salary bands.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Candidate Sources</h4>
                      <div className="space-y-2">
                        {[
                          { name: "Community", value: 45 },
                          { name: "Referrals", value: 30 },
                          { name: "Job Boards", value: 15 },
                          { name: "LinkedIn", value: 10 },
                        ].map((source) => (
                          <div key={source.name} className="flex items-center gap-2">
                            <div className="w-full flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium">{source.name}</span>
                                <span className="text-sm text-muted-foreground">{source.value}%</span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-primary" style={{ width: `${source.value}%` }} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Role-Level Metrics</CardTitle>
                <CardDescription>Conversion rates and metrics by role</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList className="mb-4">
                    <TabsTrigger value="all">All Roles</TabsTrigger>
                    <TabsTrigger value="frontend">Frontend</TabsTrigger>
                    <TabsTrigger value="backend">Backend</TabsTrigger>
                    <TabsTrigger value="fullstack">Full Stack</TabsTrigger>
                    <TabsTrigger value="mobile">Mobile</TabsTrigger>
                    <TabsTrigger value="devops">DevOps</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all">
                    <div className="rounded-md border">
                      <div className="grid grid-cols-7 gap-4 p-4 font-medium border-b text-sm">
                        <div>Role</div>
                        <div>CTC Range</div>
                        <div>Applications</div>
                        <div>Screened</div>
                        <div>Interviewed</div>
                        <div>Offered</div>
                        <div>Conversion</div>
                      </div>
                      {[
                        {
                          role: "Senior React Developer",
                          ctc: "$120K-150K",
                          applications: 245,
                          screened: 120,
                          interviewed: 45,
                          offered: 12,
                          conversion: "4.9%",
                        },
                        {
                          role: "Backend Engineer",
                          ctc: "$110K-140K",
                          applications: 180,
                          screened: 95,
                          interviewed: 40,
                          offered: 10,
                          conversion: "5.6%",
                        },
                        {
                          role: "DevOps Engineer",
                          ctc: "$130K-160K",
                          applications: 120,
                          screened: 65,
                          interviewed: 30,
                          offered: 8,
                          conversion: "6.7%",
                        },
                        {
                          role: "Mobile Developer",
                          ctc: "$100K-130K",
                          applications: 150,
                          screened: 80,
                          interviewed: 35,
                          offered: 9,
                          conversion: "6.0%",
                        },
                        {
                          role: "Full Stack Developer",
                          ctc: "$115K-145K",
                          applications: 210,
                          screened: 110,
                          interviewed: 42,
                          offered: 11,
                          conversion: "5.2%",
                        },
                      ].map((role, i) => (
                        <div key={i} className="grid grid-cols-7 gap-4 p-4 border-b text-sm items-center">
                          <div className="font-medium">{role.role}</div>
                          <div>{role.ctc}</div>
                          <div>{role.applications}</div>
                          <div>{role.screened}</div>
                          <div>{role.interviewed}</div>
                          <div>{role.offered}</div>
                          <div>
                            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                              {role.conversion}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}

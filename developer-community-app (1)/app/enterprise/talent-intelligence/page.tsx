import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { TalentHeatmap } from "@/components/enterprise/talent-intelligence/talent-heatmap"
import { TalentSpotlight } from "@/components/enterprise/talent-intelligence/talent-spotlight"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Users, Filter, Download, Share2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Talent Intelligence",
  description: "Discover and evaluate developer talent",
}

export default function TalentIntelligencePage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
        <EnterpriseSidebar />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Developer Talent Intelligence</h1>
                <p className="text-muted-foreground mt-1">
                  Discover and evaluate top developer talent based on real-world activity and impact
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
                  <Users className="mr-2 h-4 w-4" />
                  Track Talent
                </Button>
              </div>
            </div>

            <Card className="mb-8">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Developer Activity Heatmap</CardTitle>
                    <CardDescription>Visualize developer activity across technologies and regions</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Web3
                    </Badge>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      AI
                    </Badge>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      DevOps
                    </Badge>
                    <Badge variant="outline">India</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <TalentHeatmap />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Rising Developers</CardTitle>
                  <CardDescription>Emerging talent with high impact and growth</CardDescription>
                </CardHeader>
                <CardContent>
                  <TalentSpotlight />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Talent Insights</CardTitle>
                  <CardDescription>Key metrics about your talent pool</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Top Skills by Impact</h4>
                      <div className="space-y-2">
                        {[
                          { name: "React", value: 92 },
                          { name: "TypeScript", value: 87 },
                          { name: "Node.js", value: 82 },
                          { name: "Python", value: 78 },
                          { name: "AWS", value: 75 },
                        ].map((skill) => (
                          <div key={skill.name} className="flex items-center gap-2">
                            <div className="w-full flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium">{skill.name}</span>
                                <span className="text-sm text-muted-foreground">{skill.value}</span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-primary" style={{ width: `${skill.value}%` }} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Developer Velocity</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg border p-3">
                          <p className="text-xs text-muted-foreground">Avg. Commits/Week</p>
                          <p className="text-xl font-bold">12.4</p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <p className="text-xs text-muted-foreground">Avg. PRs Merged/Week</p>
                          <p className="text-xl font-bold">8.7</p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <p className="text-xs text-muted-foreground">Avg. Issues Closed/Week</p>
                          <p className="text-xl font-bold">15.2</p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <p className="text-xs text-muted-foreground">Avg. Response Time</p>
                          <p className="text-xl font-bold">4.5h</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Smart Developer Cards</CardTitle>
                <CardDescription>Detailed developer profiles with code highlights and verified skills</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList className="mb-4">
                    <TabsTrigger value="all">All Developers</TabsTrigger>
                    <TabsTrigger value="frontend">Frontend</TabsTrigger>
                    <TabsTrigger value="backend">Backend</TabsTrigger>
                    <TabsTrigger value="fullstack">Full Stack</TabsTrigger>
                    <TabsTrigger value="mobile">Mobile</TabsTrigger>
                    <TabsTrigger value="devops">DevOps</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="rounded-lg border overflow-hidden">
                          <div className="bg-muted p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                                  D{i}
                                </div>
                              </div>
                              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                {i % 2 === 0 ? "Rising Star" : "Top Contributor"}
                              </Badge>
                            </div>
                            <div className="mt-3">
                              <h3 className="font-medium">Developer {i}</h3>
                              <p className="text-sm text-muted-foreground">
                                {i % 3 === 0
                                  ? "Frontend Developer"
                                  : i % 3 === 1
                                    ? "Backend Developer"
                                    : "Full Stack Developer"}
                              </p>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs">
                                React
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                TypeScript
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Node.js
                              </Badge>
                              {i % 2 === 0 && (
                                <Badge variant="outline" className="text-xs">
                                  GraphQL
                                </Badge>
                              )}
                              {i % 3 === 0 && (
                                <Badge variant="outline" className="text-xs">
                                  AWS
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="mb-3">
                              <h4 className="text-sm font-medium mb-2">Code Highlights</h4>
                              <div className="rounded bg-muted p-2 text-xs font-mono">
                                <p className="text-muted-foreground">// Optimized data fetching with React Query</p>
                                <p>{`const { data, isLoading } = useQuery({`}</p>
                                <p>{`  queryKey: ['projects'],`}</p>
                                <p>{`  queryFn: fetchProjects`}</p>
                                <p>{`});`}</p>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Projects:</span>
                                <span className="font-medium">{12 + i}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Contributions:</span>
                                <span className="font-medium">{85 + i * 10}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Impact Score:</span>
                                <span className="font-medium">{78 + i * 2}/100</span>
                              </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                              <Button variant="outline" size="sm">
                                View Profile
                              </Button>
                              <Button size="sm">Contact</Button>
                            </div>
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

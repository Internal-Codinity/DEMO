import type { Metadata } from "next"
import Link from "next/link"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { EnterpriseOverview } from "@/components/enterprise/enterprise-overview"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Users, BarChart, Briefcase, Globe, Code } from "lucide-react"

export const metadata: Metadata = {
  title: "Enterprise Dashboard",
  description: "Enterprise solutions for developer communities",
}

export default function EnterprisePage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
        <EnterpriseSidebar />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Enterprise Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Welcome back, Acme Inc. Here's what's happening with your developer ecosystem.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Building2 className="mr-2 h-4 w-4" />
                  Company Profile
                </Button>
                <Button size="sm">
                  <Users className="mr-2 h-4 w-4" />
                  Find Talent
                </Button>
              </div>
            </div>

            <EnterpriseOverview />

            <Tabs defaultValue="talent" className="mt-8">
              <TabsList className="grid grid-cols-6 h-auto p-1 bg-muted/50">
                <TabsTrigger value="talent" className="flex items-center gap-2 py-3">
                  <Users className="h-4 w-4" />
                  <span>Talent Intelligence</span>
                </TabsTrigger>
                <TabsTrigger value="hiring" className="flex items-center gap-2 py-3">
                  <Briefcase className="h-4 w-4" />
                  <span>Hiring Funnel</span>
                </TabsTrigger>
                <TabsTrigger value="brand" className="flex items-center gap-2 py-3">
                  <BarChart className="h-4 w-4" />
                  <span>Brand Awareness</span>
                </TabsTrigger>
                <TabsTrigger value="community" className="flex items-center gap-2 py-3">
                  <Globe className="h-4 w-4" />
                  <span>Communities</span>
                </TabsTrigger>
                <TabsTrigger value="challenges" className="flex items-center gap-2 py-3">
                  <Code className="h-4 w-4" />
                  <span>Challenges</span>
                </TabsTrigger>
                <TabsTrigger value="trends" className="flex items-center gap-2 py-3">
                  <BarChart className="h-4 w-4" />
                  <span>Tech Trends</span>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="talent" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Quick Access</h3>
                      <p className="text-sm text-muted-foreground">Jump to detailed talent intelligence sections</p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/talent-intelligence">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Users className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Developer Heatmap
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Find active developers by technology and region
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/talent-intelligence/rising-stars">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Users className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">Rising Stars</h4>
                              <p className="text-sm text-muted-foreground">
                                Discover emerging talent with high potential
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/talent-intelligence/skill-matrix">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Code className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">Skill Matrix</h4>
                              <p className="text-sm text-muted-foreground">
                                Analyze developer skills by impact and expertise
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="hiring" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Hiring Funnel Analytics</h3>
                      <p className="text-sm text-muted-foreground">
                        Optimize your hiring process with data-driven insights
                      </p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/hiring-funnel">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Briefcase className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Funnel Performance
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Analyze your hiring pipeline from post to hire
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/hiring-funnel/benchmarks">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <BarChart className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Industry Benchmarks
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Compare your metrics against industry standards
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/hiring-funnel/optimization">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Code className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Optimization Insights
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Get recommendations to improve your hiring process
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="brand" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Brand Awareness & Sponsorship ROI</h3>
                      <p className="text-sm text-muted-foreground">Measure your impact in the developer ecosystem</p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/brand-awareness">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Globe className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Brand Reach Map
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Visualize your brand's reach across communities
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/brand-awareness/sponsorships">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <BarChart className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Sponsorship Analytics
                              </h4>
                              <p className="text-sm text-muted-foreground">Track ROI on your community sponsorships</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/brand-awareness/sentiment">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Users className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Sentiment Analysis
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Understand developer perception of your brand
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="community" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Community Engagement Suite</h3>
                      <p className="text-sm text-muted-foreground">Interact directly with developer communities</p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/communities">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Globe className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">Community Hub</h4>
                              <p className="text-sm text-muted-foreground">Engage with top developer communities</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/communities/analytics">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <BarChart className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Community Analytics
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Track health and growth of key communities
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/communities/engagement">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Users className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Engagement Tools
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Post jobs, bounties, and events to communities
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="challenges" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Code Challenges & Events</h3>
                      <p className="text-sm text-muted-foreground">Run branded hiring tests and developer events</p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/challenges">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Code className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Challenge Dashboard
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Manage your coding challenges and hackathons
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/challenges/performance">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <BarChart className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Performance Analytics
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Analyze challenge completion and candidate quality
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/challenges/leaderboard">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Users className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Talent Leaderboard
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Discover top performers across your challenges
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="trends" className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-6">
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold">Tech Trends & Stack Shifts</h3>
                      <p className="text-sm text-muted-foreground">Stay ahead of developer ecosystem changes</p>
                    </div>
                    <div className="p-6 pt-0 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Link href="/enterprise/tech-trends">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <BarChart className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">Stack Radar</h4>
                              <p className="text-sm text-muted-foreground">
                                Visualize growth and decline of tech stacks
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/tech-trends/hiring-difficulty">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Briefcase className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Hiring Difficulty Index
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Compare hiring difficulty across technologies
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <Link href="/enterprise/tech-trends/emerging">
                        <div className="group rounded-md border p-4 hover:border-primary hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="rounded-full bg-primary/10 p-2 text-primary">
                              <Code className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium group-hover:text-primary transition-colors">
                                Emerging Technologies
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Discover early signals of upcoming frameworks
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}

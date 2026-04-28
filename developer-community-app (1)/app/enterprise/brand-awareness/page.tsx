import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { BrandReachMap } from "@/components/enterprise/brand-awareness/brand-reach-map"
import { SponsorshipRecap } from "@/components/enterprise/brand-awareness/sponsorship-recap"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Filter, Download, Share2, Megaphone } from "lucide-react"

export const metadata: Metadata = {
  title: "Brand Awareness",
  description: "Measure your impact in the developer ecosystem",
}

export default function BrandAwarenessPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
        <EnterpriseSidebar />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Brand Awareness & Sponsorship ROI</h1>
                <p className="text-muted-foreground mt-1">
                  Measure your impact and influence in the developer ecosystem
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
                  <Megaphone className="mr-2 h-4 w-4" />
                  Create Campaign
                </Button>
              </div>
            </div>

            <Card className="mb-8">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Brand Reach Map</CardTitle>
                    <CardDescription>
                      Your brand's reach across developer communities in the past 30 days
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      ReactIndia
                    </Badge>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      AI Builders Guild
                    </Badge>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Hack@IIIT
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <BrandReachMap />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Sponsored Feature Recap</CardTitle>
                  <CardDescription>Performance of your sponsored content and events</CardDescription>
                </CardHeader>
                <CardContent>
                  <SponsorshipRecap />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Analysis</CardTitle>
                  <CardDescription>AI-powered analysis of community sentiment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Overall Sentiment</h4>
                      <div className="flex items-center gap-4">
                        <div className="w-full flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Positive</span>
                            <span className="text-sm text-muted-foreground">72%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-muted">
                            <div className="h-2 rounded-full bg-emerald-500" style={{ width: "72%" }} />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="w-full flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Neutral</span>
                            <span className="text-sm text-muted-foreground">20%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-muted">
                            <div className="h-2 rounded-full bg-blue-500" style={{ width: "20%" }} />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="w-full flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Negative</span>
                            <span className="text-sm text-muted-foreground">8%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-muted">
                            <div className="h-2 rounded-full bg-red-500" style={{ width: "8%" }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Top Positive Themes</h4>
                      <div className="space-y-2">
                        <div className="rounded-lg border p-3">
                          <p className="text-sm font-medium">Developer Experience</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            "Their API documentation is excellent and developer-friendly"
                          </p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <p className="text-sm font-medium">Community Support</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            "Great to see them sponsoring open source projects and hackathons"
                          </p>
                        </div>
                        <div className="rounded-lg border p-3">
                          <p className="text-sm font-medium">Product Quality</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            "Their tools have significantly improved our workflow"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Developer Segments Reached</CardTitle>
                <CardDescription>Breakdown of developer demographics exposed to your brand</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="region">
                  <TabsList className="mb-4">
                    <TabsTrigger value="region">By Region</TabsTrigger>
                    <TabsTrigger value="stack">By Tech Stack</TabsTrigger>
                    <TabsTrigger value="seniority">By Seniority</TabsTrigger>
                    <TabsTrigger value="community">By Community</TabsTrigger>
                  </TabsList>
                  <TabsContent value="region">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="rounded-lg border p-6">
                        <h3 className="text-lg font-medium mb-4">Geographic Distribution</h3>
                        <div className="space-y-4">
                          {[
                            { region: "India", percentage: 45 },
                            { region: "United States", percentage: 20 },
                            { region: "Europe", percentage: 15 },
                            { region: "Southeast Asia", percentage: 10 },
                            { region: "Other", percentage: 10 },
                          ].map((item) => (
                            <div key={item.region} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{item.region}</span>
                                <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-2 rounded-full bg-primary" style={{ width: `${item.percentage}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-lg border p-6">
                        <h3 className="text-lg font-medium mb-4">Engagement by Region</h3>
                        <div className="space-y-4">
                          {[
                            { region: "India", impressions: "45K", engagement: "12.5K", ctr: "27.8%" },
                            { region: "United States", impressions: "20K", engagement: "4.8K", ctr: "24.0%" },
                            { region: "Europe", impressions: "15K", engagement: "3.2K", ctr: "21.3%" },
                            { region: "Southeast Asia", impressions: "10K", engagement: "2.4K", ctr: "24.0%" },
                            { region: "Other", impressions: "10K", engagement: "1.8K", ctr: "18.0%" },
                          ].map((item) => (
                            <div
                              key={item.region}
                              className="flex items-center justify-between p-2 rounded-md hover:bg-muted"
                            >
                              <span className="text-sm font-medium">{item.region}</span>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <p className="text-xs text-muted-foreground">Impressions</p>
                                  <p className="text-sm font-medium">{item.impressions}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs text-muted-foreground">Engagement</p>
                                  <p className="text-sm font-medium">{item.engagement}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs text-muted-foreground">CTR</p>
                                  <p className="text-sm font-medium">{item.ctr}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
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

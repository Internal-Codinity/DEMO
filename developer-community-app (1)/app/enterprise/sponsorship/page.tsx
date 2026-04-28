import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Megaphone, Users, Eye, BarChart, Plus } from "lucide-react"
import { sponsorshipData } from "@/data/enterprise/sponsorship-data"

export const metadata: Metadata = {
  title: "Sponsorship & Exposure",
  description: "Promote your products and connect with developer communities",
}

export default function SponsorshipPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen">
        <EnterpriseSidebar />
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Sponsorship & Exposure</h2>
              <p className="text-muted-foreground">Promote your products, APIs, and tools to the developer community</p>
            </div>
            <div className="flex items-center gap-2">
              <Button>
                <Megaphone className="mr-2 h-4 w-4" />
                Create Campaign
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                <Megaphone className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">+2 from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Reach</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.5K</div>
                <p className="text-xs text-muted-foreground">+12% this month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Impressions</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156K</div>
                <p className="text-xs text-muted-foreground">+8.2% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
                <BarChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.8%</div>
                <p className="text-xs text-muted-foreground">+0.6% from average</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="campaigns" className="space-y-4">
            <TabsList>
              <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
              <TabsTrigger value="communities">Community Sponsorships</TabsTrigger>
              <TabsTrigger value="products">Product Launches</TabsTrigger>
              <TabsTrigger value="challenges">Sponsored Challenges</TabsTrigger>
            </TabsList>
            <TabsContent value="campaigns" className="space-y-4">
              <div className="grid gap-4">
                {sponsorshipData.campaigns.map((campaign) => (
                  <Card key={campaign.id}>
                    <CardHeader className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{campaign.title}</CardTitle>
                          <CardDescription>{campaign.description}</CardDescription>
                        </div>
                        <Badge>{campaign.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {campaign.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Target Audience</p>
                          <p className="text-sm font-medium">{campaign.audience}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Duration</p>
                          <p className="text-sm font-medium">{campaign.duration}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Budget</p>
                          <p className="text-sm font-medium">${campaign.budget}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Impressions</p>
                          <p className="text-sm font-medium">{campaign.impressions}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Clicks</p>
                          <p className="text-sm font-medium">{campaign.clicks}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">CTR</p>
                          <p className="text-sm font-medium">{campaign.ctr}%</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between p-4 pt-0">
                      <Button variant="outline">View Analytics</Button>
                      <Button variant="outline">Edit Campaign</Button>
                      <Button>Boost Campaign</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              <div className="flex justify-center">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Campaign
                </Button>
              </div>
            </TabsContent>
            {/* Other tab contents would follow the same pattern */}
          </Tabs>
        </div>
      </div>
    </SidebarProvider>
  )
}

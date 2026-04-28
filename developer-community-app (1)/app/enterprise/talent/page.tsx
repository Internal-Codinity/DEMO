import type { Metadata } from "next"
import { EnterpriseSidebar } from "@/components/enterprise/enterprise-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter, Users, Star, Code, MessageSquare } from "lucide-react"
import { talentData } from "@/data/enterprise/talent-data"

export const metadata: Metadata = {
  title: "Talent Discovery",
  description: "Find the perfect developers for your team",
}

export default function TalentDiscoveryPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen">
        <EnterpriseSidebar />
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Talent Discovery</h2>
              <p className="text-muted-foreground">
                Find the perfect developers for your team based on skills, projects, and community activity
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
              <Button>
                <Users className="mr-2 h-4 w-4" />
                Saved Talent
              </Button>
            </div>
          </div>

          <div className="flex w-full max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by skills, location, or experience..."
                className="w-full pl-8 bg-background"
              />
            </div>
            <Button className="ml-2">Search</Button>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All Developers</TabsTrigger>
              <TabsTrigger value="frontend">Frontend</TabsTrigger>
              <TabsTrigger value="backend">Backend</TabsTrigger>
              <TabsTrigger value="fullstack">Full Stack</TabsTrigger>
              <TabsTrigger value="mobile">Mobile</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {talentData.map((developer) => (
                  <Card key={developer.id} className="overflow-hidden">
                    <CardHeader className="p-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                          <AvatarFallback>{developer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <CardTitle className="text-lg">{developer.name}</CardTitle>
                          <CardDescription>{developer.title}</CardDescription>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Star className="mr-1 h-3 w-3 fill-primary text-primary" />
                            <span>
                              {developer.rating} • {developer.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {developer.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Code className="mr-1 h-3 w-3" />
                          <span>{developer.projects} Projects</span>
                        </div>
                        <div className="flex items-center">
                          <MessageSquare className="mr-1 h-3 w-3" />
                          <span>{developer.contributions} Contributions</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between p-4 pt-0">
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                      <Button size="sm">Contact</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="frontend" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {talentData
                  .filter((dev) =>
                    dev.skills.some((skill) =>
                      ["React", "Vue", "Angular", "CSS", "HTML", "JavaScript", "TypeScript"].includes(skill),
                    ),
                  )
                  .map((developer) => (
                    <Card key={developer.id} className="overflow-hidden">
                      <CardHeader className="p-4">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                            <AvatarFallback>{developer.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="space-y-1">
                            <CardTitle className="text-lg">{developer.name}</CardTitle>
                            <CardDescription>{developer.title}</CardDescription>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Star className="mr-1 h-3 w-3 fill-primary text-primary" />
                              <span>
                                {developer.rating} • {developer.location}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="flex flex-wrap gap-1 mb-3">
                          {developer.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Code className="mr-1 h-3 w-3" />
                            <span>{developer.projects} Projects</span>
                          </div>
                          <div className="flex items-center">
                            <MessageSquare className="mr-1 h-3 w-3" />
                            <span>{developer.contributions} Contributions</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between p-4 pt-0">
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                        <Button size="sm">Contact</Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            </TabsContent>
            {/* Other tab contents would follow the same pattern */}
          </Tabs>
        </div>
      </div>
    </SidebarProvider>
  )
}

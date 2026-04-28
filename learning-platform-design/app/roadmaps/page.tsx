import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Search, Plus, Filter, ArrowRight, Code, Server, Database, Globe, Laptop, Palette } from "lucide-react"
import { getAllRoadmaps } from "@/lib/data-utils"

export default function RoadmapsPage() {
  const { featuredRoadmaps, userRoadmaps, communityRoadmaps } = getAllRoadmaps()

  const roadmapIcons = {
    frontend: <Code className="h-5 w-5" />,
    backend: <Server className="h-5 w-5" />,
    fullstack: <Laptop className="h-5 w-5" />,
    database: <Database className="h-5 w-5" />,
    design: <Palette className="h-5 w-5" />,
    web3: <Globe className="h-5 w-5" />,
  }

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Roadmaps</h1>
          <p className="text-muted-foreground">Discover and create personalized learning paths</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Roadmap
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search roadmaps..." className="pl-8" />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="featured">
        <TabsList className="mb-4">
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="my-roadmaps">My Roadmaps</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>

        <TabsContent value="featured">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRoadmaps.map((roadmap) => (
              <Card key={roadmap.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-full bg-primary/10">
                      {roadmapIcons[roadmap.type as keyof typeof roadmapIcons] || <Code className="h-5 w-5" />}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Laptop className="h-4 w-4" />
                      <span>{roadmap.modules.length} modules</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2">{roadmap.title}</CardTitle>
                  <CardDescription>{roadmap.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Top Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {roadmap.skills.slice(0, 4).map((skill) => (
                        <div key={skill} className="px-2 py-1 text-xs rounded-full bg-muted">
                          {skill}
                        </div>
                      ))}
                      {roadmap.skills.length > 4 && (
                        <div className="px-2 py-1 text-xs rounded-full bg-muted">+{roadmap.skills.length - 4} more</div>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full gap-2">
                    Start Learning
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-roadmaps">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {userRoadmaps.map((roadmap) => (
              <Card key={roadmap.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-full bg-primary/10">
                      {roadmapIcons[roadmap.type as keyof typeof roadmapIcons] || <Code className="h-5 w-5" />}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Laptop className="h-4 w-4" />
                      <span>{roadmap.modules.length} modules</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2">{roadmap.title}</CardTitle>
                  <CardDescription>{roadmap.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Progress:</h4>
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full" style={{ width: `${roadmap.progress}%` }}></div>
                    </div>
                    <p className="text-xs text-right text-muted-foreground">{roadmap.progress}% complete</p>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full gap-2">
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="community">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {communityRoadmaps.map((roadmap) => (
              <Card key={roadmap.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-full bg-primary/10">
                      {roadmapIcons[roadmap.type as keyof typeof roadmapIcons] || <Code className="h-5 w-5" />}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Laptop className="h-4 w-4" />
                      <span>{roadmap.modules.length} modules</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2">{roadmap.title}</CardTitle>
                  <CardDescription>{roadmap.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        {roadmap.creator.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{roadmap.creator.name}</p>
                        <p className="text-xs text-muted-foreground">Created {roadmap.createdAt}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full gap-2">
                    Fork Roadmap
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

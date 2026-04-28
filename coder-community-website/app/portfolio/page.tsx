import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Edit, ExternalLink, Github, Globe, Plus } from "lucide-react"

export default function PortfolioPage() {
  // Mock data for portfolio projects
  const projects = [
    {
      id: 1,
      title: "DevProfile",
      description: "Developer profile aggregator and portfolio generator",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      demoUrl: "https://devprofile.example.com",
      githubUrl: "https://github.com/johndoe/devprofile",
      featured: true,
    },
    {
      id: 2,
      title: "React Dashboard UI",
      description: "A modern dashboard UI kit built with React and Tailwind CSS",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Tailwind CSS", "Chart.js", "TypeScript"],
      demoUrl: "https://dashboard-ui.example.com",
      githubUrl: "https://github.com/johndoe/react-dashboard-ui",
      featured: true,
    },
    {
      id: 3,
      title: "Next.js Auth Template",
      description: "Authentication starter template for Next.js applications",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["Next.js", "NextAuth.js", "Prisma", "TypeScript"],
      demoUrl: "https://next-auth.example.com",
      githubUrl: "https://github.com/johndoe/next-auth-template",
      featured: false,
    },
    {
      id: 4,
      title: "API Gateway Service",
      description: "Microservice API gateway with rate limiting and caching",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["Node.js", "Express", "Redis", "Docker"],
      demoUrl: null,
      githubUrl: "https://github.com/johndoe/api-gateway-service",
      featured: false,
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Portfolio</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Edit className="h-5 w-5 mr-2" />
            Edit Portfolio
          </Button>
          <Button className="button-primary">
            <Plus className="h-5 w-5 mr-2" />
            Add Project
          </Button>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-xl">Portfolio Settings</CardTitle>
          <CardDescription>Customize how your portfolio is displayed to others</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Portfolio URL</label>
              <div className="flex">
                <div className="bg-card border-r border-border rounded-l-lg px-3 py-2 text-muted">devprofile.com/</div>
                <input type="text" value="johndoe" className="flex-1 rounded-l-none" placeholder="Your custom URL" />
              </div>
              <p className="text-xs text-muted mt-1">Your public portfolio will be available at this URL</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Portfolio Visibility</label>
              <select className="w-full bg-card border border-border rounded-lg px-3 py-2">
                <option>Public - Anyone can view</option>
                <option>Private - Only you can view</option>
                <option>Limited - Only shared with specific users</option>
              </select>
              <p className="text-xs text-muted mt-1">Control who can see your portfolio</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Portfolio Theme</label>
              <select className="w-full bg-card border border-border rounded-lg px-3 py-2">
                <option>Dark Glassmorphism</option>
                <option>Light Minimal</option>
                <option>Colorful</option>
                <option>Professional</option>
              </select>
              <p className="text-xs text-muted mt-1">Choose a theme for your public portfolio</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Custom Domain</label>
              <input type="text" className="w-full" placeholder="portfolio.yourdomain.com" />
              <p className="text-xs text-muted mt-1">Connect your own domain to your portfolio (Pro plan)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all">
        <TabsList className="grid grid-cols-3 w-[300px] mb-6">
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div
                className="h-48 bg-card"
                style={{
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-xl">{project.title}</h3>
                  {project.featured && <Badge className="bg-accent-orange text-white">Featured</Badge>}
                </div>
                <p className="text-muted mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-card">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.demoUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <Globe className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="featured" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <Card key={project.id} className="overflow-hidden">
                <div
                  className="h-48 bg-card"
                  style={{
                    backgroundImage: `url(${project.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-xl">{project.title}</h3>
                    <Badge className="bg-accent-orange text-white">Featured</Badge>
                  </div>
                  <p className="text-muted mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="bg-card">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.demoUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <Globe className="h-4 w-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm" className="ml-auto">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="archived">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium mb-2">No archived projects</h3>
            <p className="text-muted">Projects you archive will appear here</p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Portfolio Preview</h2>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">Public Portfolio URL</h3>
                <p className="text-muted">
                  <a href="#" className="text-accent-blue hover:underline flex items-center">
                    devprofile.com/johndoe
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </a>
                </p>
              </div>
              <Button className="button-primary">View Public Portfolio</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

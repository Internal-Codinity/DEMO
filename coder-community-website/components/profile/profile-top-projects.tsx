import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Star, GitFork, Eye } from "lucide-react"

export function ProfileTopProjects() {
  const projects = [
    {
      id: 1,
      name: "DevSync",
      description: "A developer productivity tool that synchronizes your workflow across devices",
      techStack: ["React", "Node.js", "MongoDB", "WebSockets"],
      stars: 342,
      forks: 87,
      views: 12500,
      blogLink: "https://medium.com/@johndoe/building-devsync-my-journey-123",
      demoLink: "https://devsync-demo.vercel.app",
      repoLink: "https://github.com/johndoe/devsync",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 2,
      name: "CodeGenius",
      description: "AI-powered code review and suggestion tool for teams",
      techStack: ["Python", "TensorFlow", "FastAPI", "React"],
      stars: 1204,
      forks: 156,
      views: 45000,
      blogLink: "https://hashnode.com/@johndoe/codegenius-launch",
      demoLink: "https://codegenius.ai",
      repoLink: "https://github.com/johndoe/codegenius",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 3,
      name: "DevPortfolio",
      description: "A beautiful, customizable portfolio template for developers",
      techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
      stars: 876,
      forks: 324,
      views: 32000,
      blogLink: "https://dev.to/johndoe/creating-the-perfect-portfolio",
      demoLink: "https://devportfolio-template.vercel.app",
      repoLink: "https://github.com/johndoe/devportfolio",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 4,
      name: "AlgoVisualizer",
      description: "Interactive algorithm visualization tool for learning DSA",
      techStack: ["JavaScript", "D3.js", "Express"],
      stars: 543,
      forks: 98,
      views: 18700,
      blogLink: "https://medium.com/@johndoe/visualizing-algorithms",
      demoLink: "https://algovisualizer.dev",
      repoLink: "https://github.com/johndoe/algovisualizer",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 5,
      name: "CloudNotes",
      description: "Collaborative note-taking app with real-time sync",
      techStack: ["Vue.js", "Firebase", "Quill.js"],
      stars: 421,
      forks: 76,
      views: 9800,
      blogLink: "https://dev.to/johndoe/building-cloudnotes",
      demoLink: "https://cloudnotes.app",
      repoLink: "https://github.com/johndoe/cloudnotes",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Top Projects Showcase</h2>
          <p className="text-muted-foreground">Your most impactful projects across platforms</p>
        </div>
        <Button variant="outline" className="group transition-all duration-300 hover:bg-purple-50">
          View All Projects
          <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="overflow-hidden group hover:shadow-lg transition-all duration-300 hover:border-purple-200"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 z-20 flex space-x-2">
                {project.techStack.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-black/70 text-white hover:bg-black/80">
                    {tech}
                  </Badge>
                ))}
                {project.techStack.length > 3 && (
                  <Badge variant="secondary" className="bg-black/70 text-white hover:bg-black/80">
                    +{project.techStack.length - 3}
                  </Badge>
                )}
              </div>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl group-hover:text-purple-700 transition-colors">{project.name}</CardTitle>
              <CardDescription className="line-clamp-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Star className="mr-1 h-4 w-4 text-yellow-500" />
                  {project.stars}
                </div>
                <div className="flex items-center">
                  <GitFork className="mr-1 h-4 w-4 text-blue-500" />
                  {project.forks}
                </div>
                <div className="flex items-center">
                  <Eye className="mr-1 h-4 w-4 text-green-500" />
                  {project.views.toLocaleString()}
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-0 flex justify-between">
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2">
                <Github className="mr-1 h-4 w-4" />
                Repo
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-600 hover:text-purple-800 hover:bg-purple-50 px-2"
              >
                <ExternalLink className="mr-1 h-4 w-4" />
                Demo
              </Button>
              <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-800 hover:bg-green-50 px-2">
                Blog
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

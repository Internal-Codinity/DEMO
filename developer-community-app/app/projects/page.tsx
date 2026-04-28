import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Star, Eye, GitFork, GitBranch } from "lucide-react"
import { trendingProjects } from "@/mock-data/trending-projects"

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Projects</h1>
          <p className="text-muted">Discover projects being built in public by the community.</p>
        </div>
        <Button className="button-primary text-white flex items-center gap-2">
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </Button>
      </div>

      <Tabs defaultValue="discover" className="space-y-8">
        <TabsList className="grid grid-cols-3 w-[360px]">
          <TabsTrigger value="discover">Discover</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="mine">My Projects</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          <Card className="border border-dashed border-border p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-card flex items-center justify-center">
              <Plus className="h-8 w-8 text-muted" />
            </div>
            <h3 className="text-xl font-medium">Start a New Project</h3>
            <p className="text-muted">Build your next great idea and share your journey with the community.</p>
            <Button className="button-primary text-white">Create Project</Button>
          </Card>
        </div>
      </Tabs>
    </div>
  )
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Card className="overflow-hidden flex flex-col">
      {project.thumbnail && (
        <div className="relative">
          <img src={project.thumbnail || "/placeholder.svg"} alt={project.name} className="w-full h-40 object-cover" />
          {project.isNew && <Badge className="absolute top-3 left-3 bg-accent-purple text-white">New</Badge>}
        </div>
      )}

      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-semibold text-lg">{project.name}</h3>
            <div className="flex flex-wrap gap-2 mt-1">
              {project.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          <Avatar>
            <AvatarImage src={project.author.avatar || "/placeholder.svg"} alt={project.author.name} />
            <AvatarFallback>{project.author.name[0]}</AvatarFallback>
          </Avatar>
        </div>
      </CardHeader>

      <CardContent className="p-4 flex-1">
        <p className="text-muted">{project.description}</p>

        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="flex items-center gap-1 text-muted">
              <Star className="h-4 w-4 text-accent-orange" />
              <span>{project.stats.stars}</span>
            </div>
            <div className="flex items-center gap-1 text-muted">
              <GitFork className="h-4 w-4" />
              <span>{project.stats.forks}</span>
            </div>
            <div className="flex items-center gap-1 text-muted">
              <Eye className="h-4 w-4" />
              <span>{project.stats.views}</span>
            </div>
          </div>

          <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
            <div className="bg-accent-blue h-1.5" style={{ width: `${project.progress}%` }} />
          </div>
          <div className="text-xs text-muted">
            <span className="font-medium">{project.progress}%</span> complete • {project.daysActive} days active
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex justify-between mt-auto">
        <Button variant="outline" size="sm">
          View Project
        </Button>
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <GitBranch className="h-4 w-4" />
          <span>Clone</span>
        </Button>
      </CardFooter>
    </Card>
  )
}

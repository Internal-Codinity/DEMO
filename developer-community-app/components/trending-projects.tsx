import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, GitFork, Eye } from "lucide-react"
import { trendingProjects } from "@/mock-data/trending-projects"

export default function TrendingProjects() {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
      {trendingProjects.map((project) => (
        <Card key={project.id} className="overflow-hidden">
          <CardHeader className="p-4 pb-0">
            <div className="flex justify-between items-start gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{project.name}</h3>
                  {project.isNew && <Badge className="bg-accent-purple text-white">New</Badge>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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

          <CardContent className="p-4 space-y-3">
            <p className="text-muted">{project.description}</p>

            {project.thumbnail && (
              <div className="rounded-md overflow-hidden border border-border">
                <img
                  src={project.thumbnail || "/placeholder.svg"}
                  alt={project.name}
                  className="w-full h-32 object-cover"
                />
              </div>
            )}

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
              <div className="bg-accent-blue h-1.5" style={{ width: `${project.progress}%` }}></div>
            </div>
            <div className="text-xs text-muted">
              <span className="font-medium">{project.progress}%</span> complete • {project.daysActive} days active
            </div>
          </CardContent>

          <CardFooter className="flex justify-between p-4 pt-0">
            <Button variant="outline" size="sm">
              View Project
            </Button>
            <Button variant="secondary" size="sm">
              Follow
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

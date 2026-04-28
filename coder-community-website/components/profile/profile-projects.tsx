"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getUserProjects } from "@/lib/data-utils"
import { Badge } from "@/components/ui/badge"
import { Eye, Github, Star } from "lucide-react"

export function ProfileProjects() {
  const projects = getUserProjects()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Featured Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div
                className="h-40 bg-card"
                style={{
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <CardContent className="p-4">
                <h3 className="font-bold text-lg">{project.name}</h3>
                <p className="text-sm text-muted mt-1">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-card">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-xs">{project.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4 text-muted" />
                      <span className="text-xs">{project.views}</span>
                    </div>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-foreground"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

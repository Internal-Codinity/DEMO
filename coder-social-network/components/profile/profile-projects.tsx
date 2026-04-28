"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, Github, Heart, MessageSquare, Share2 } from "lucide-react"

export function ProfileProjects() {
  // Mock projects data
  const projects = [
    {
      id: 1,
      title: "DevBits - Social Platform for Developers",
      description:
        "A social platform for developers to share code snippets, solutions, and connect with other developers.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      likes: 245,
      comments: 32,
      shares: 18,
      links: {
        github: "https://github.com/alexjohnson/devbits",
        live: "https://devbits.app",
      },
      featured: true,
    },
    {
      id: 2,
      title: "CodeSnap - Code Screenshot Generator",
      description:
        "A tool to create beautiful, customizable screenshots of your code for sharing on social media or in presentations.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "JavaScript", "HTML Canvas"],
      likes: 187,
      comments: 24,
      shares: 42,
      links: {
        github: "https://github.com/alexjohnson/codesnap",
        live: "https://codesnap.dev",
      },
      featured: false,
    },
    {
      id: 3,
      title: "TaskFlow - Kanban Board App",
      description:
        "A Kanban-style task management application with drag-and-drop functionality and team collaboration features.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["React", "Redux", "Firebase", "Styled Components"],
      likes: 132,
      comments: 18,
      shares: 15,
      links: {
        github: "https://github.com/alexjohnson/taskflow",
        live: "https://taskflow.app",
      },
      featured: true,
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description:
        "A weather dashboard that displays current conditions and forecasts for multiple locations using the OpenWeather API.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["JavaScript", "Chart.js", "CSS Grid", "API"],
      likes: 98,
      comments: 12,
      shares: 8,
      links: {
        github: "https://github.com/alexjohnson/weather-dashboard",
        live: "https://weather.alexjohnson.dev",
      },
      featured: false,
    },
    {
      id: 5,
      title: "DevNotes - Markdown Note Taking App",
      description:
        "A markdown-based note-taking application designed specifically for developers with code syntax highlighting.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["Vue.js", "Electron", "Node.js", "Markdown"],
      likes: 156,
      comments: 22,
      shares: 17,
      links: {
        github: "https://github.com/alexjohnson/devnotes",
        live: "https://devnotes.app",
      },
      featured: false,
    },
    {
      id: 6,
      title: "Portfolio Website",
      description:
        "My personal portfolio website showcasing my projects, skills, and experience as a full-stack developer.",
      image: "/placeholder.svg?height=200&width=400",
      tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind CSS"],
      likes: 112,
      comments: 15,
      shares: 9,
      links: {
        github: "https://github.com/alexjohnson/portfolio",
        live: "https://alexjohnson.dev",
      },
      featured: true,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Projects Filter */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Projects ({projects.length})</h3>
        <div className="flex gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="web">Web Apps</SelectItem>
              <SelectItem value="mobile">Mobile Apps</SelectItem>
              <SelectItem value="libraries">Libraries</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="newest">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="alphabetical">Alphabetical</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col h-full">
            <div className="relative">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              {project.featured && <Badge className="absolute top-3 right-3 bg-primary">Featured</Badge>}
            </div>

            <CardContent className="p-6 flex-1">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-4">
                  <div className="flex items-center gap-1 text-sm">
                    <Heart className="h-4 w-4 text-muted-foreground" />
                    <span>{project.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <span>{project.comments}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Share2 className="h-4 w-4 text-muted-foreground" />
                    <span>{project.shares}</span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0 flex gap-2">
              {project.links.github && (
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </Button>
              )}
              {project.links.live && (
                <Button size="sm" className="gap-2" asChild>
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

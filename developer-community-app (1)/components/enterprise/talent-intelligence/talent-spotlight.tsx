"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Code, TrendingUp, Star, GitPullRequest, MessageSquare } from "lucide-react"

export function TalentSpotlight() {
  const risingDevelopers = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
      title: "Senior Frontend Developer",
      skills: ["React", "TypeScript", "Next.js"],
      projects: 24,
      contributions: 156,
      growth: 215,
      activity: [80, 65, 90, 75, 85, 95, 100],
      highlights: "Optimized React rendering performance by 40% in a high-traffic e-commerce application",
    },
    {
      id: 2,
      name: "Samantha Lee",
      avatar: "/placeholder.svg?height=40&width=40",
      title: "Full Stack Engineer",
      skills: ["Node.js", "React", "MongoDB"],
      projects: 18,
      contributions: 203,
      growth: 178,
      activity: [60, 75, 85, 90, 95, 85, 90],
      highlights: "Built a real-time collaboration tool with WebSockets and React",
    },
    {
      id: 3,
      name: "Michael Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      title: "Backend Developer",
      skills: ["Python", "Django", "PostgreSQL"],
      projects: 15,
      contributions: 127,
      growth: 156,
      activity: [70, 80, 75, 85, 90, 95, 90],
      highlights: "Implemented efficient data processing pipeline that handles 10M+ records daily",
    },
  ]

  return (
    <div className="space-y-4">
      {risingDevelopers.map((developer) => (
        <Card key={developer.id} className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
                <AvatarFallback>{developer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{developer.name}</h3>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Rising Star
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{developer.title}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {developer.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:ml-auto grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-primary/10 p-1.5 text-primary">
                  <Code className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Projects</p>
                  <p className="font-medium">{developer.projects}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-primary/10 p-1.5 text-primary">
                  <GitPullRequest className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Contributions</p>
                  <p className="font-medium">{developer.contributions}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-primary/10 p-1.5 text-primary">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Growth</p>
                  <p className="font-medium">+{developer.growth}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Activity Trend</h4>
              <div className="h-12 flex items-end gap-1">
                {developer.activity.map((value, i) => (
                  <div
                    key={i}
                    className="bg-primary rounded-t w-full"
                    style={{
                      height: `${value}%`,
                      opacity: 0.5 + (i / developer.activity.length) * 0.5,
                    }}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>7 days ago</span>
                <span>Today</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Code Highlights</h4>
              <p className="text-sm text-muted-foreground">{developer.highlights}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-medium">4.9</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">12 reviews</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                View Profile
              </Button>
              <Button size="sm">Contact Developer</Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

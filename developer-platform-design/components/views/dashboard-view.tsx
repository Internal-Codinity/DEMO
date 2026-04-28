"use client"

import { useState } from "react"
import {
  GitCommit,
  GitPullRequest,
  FileCode,
  MessageSquare,
  Plus,
  Star,
  Folder,
  Server,
  Code,
  Zap,
  ArrowRight,
  Clock,
  Activity,
  Users,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample activity data
const activities = [
  {
    id: "1",
    user: { name: "Sarah Chen", avatar: "/placeholder.svg?height=40&width=40", username: "sarahc" },
    action: "committed to",
    target: "frontend/components/Button.tsx",
    project: "UI Components",
    time: "10 minutes ago",
    message: "Fix button hover state and improve accessibility",
    type: "commit",
  },
  {
    id: "2",
    user: { name: "Alex Kim", avatar: "/placeholder.svg?height=40&width=40", username: "alexk" },
    action: "commented on",
    target: "Issue #42: Authentication flow",
    project: "User Auth",
    time: "1 hour ago",
    message: "I think we should use JWT for this instead of session cookies",
    type: "comment",
  },
  {
    id: "3",
    user: { name: "Miguel Rodriguez", avatar: "/placeholder.svg?height=40&width=40", username: "miguelr" },
    action: "created",
    target: "New Project: API Gateway",
    project: "Infrastructure",
    time: "3 hours ago",
    message: "Setting up a new microservice gateway for our backend services",
    type: "project",
  },
  {
    id: "4",
    user: { name: "Priya Sharma", avatar: "/placeholder.svg?height=40&width=40", username: "priyas" },
    action: "merged",
    target: "Pull Request #78",
    project: "Data Layer",
    time: "Yesterday",
    message: "Implement caching layer for database queries",
    type: "merge",
  },
]

// Sample projects data
const projects = [
  {
    id: "1",
    name: "API Service",
    description: "RESTful API for the platform",
    stars: 18,
    language: "Node.js",
    icon: <Server className="h-10 w-10 text-blue-500" />,
  },
  {
    id: "2",
    name: "Dashboard UI",
    description: "React-based admin dashboard",
    stars: 24,
    language: "TypeScript",
    icon: <Code className="h-10 w-10 text-violet-500" />,
  },
  {
    id: "3",
    name: "Auth Service",
    description: "Authentication microservice",
    stars: 32,
    language: "Go",
    icon: <Zap className="h-10 w-10 text-yellow-500" />,
  },
  {
    id: "4",
    name: "Mobile App",
    description: "React Native mobile client",
    stars: 12,
    language: "JavaScript",
    icon: <Folder className="h-10 w-10 text-green-500" />,
  },
]

// Sample news data
const news = [
  {
    id: "1",
    title: "New Code Editor Features",
    description: "We've added syntax highlighting for Rust and Go, plus improved autocomplete",
    date: "Today",
    icon: <Code className="h-5 w-5 text-violet-500" />,
  },
  {
    id: "2",
    title: "Improved Collaboration Tools",
    description: "Real-time cursor sharing and voice chat now available in all projects",
    date: "Yesterday",
    icon: <Users className="h-5 w-5 text-blue-500" />,
  },
  {
    id: "3",
    title: "GitHub Integration Update",
    description: "Better PR reviews and commit tracking with inline comments",
    date: "3 days ago",
    icon: <GitPullRequest className="h-5 w-5 text-green-500" />,
  },
]

export function DashboardView() {
  const [activeTab, setActiveTab] = useState("activity")

  return (
    <div className="h-full overflow-auto p-6">
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+4 from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Collaborators</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">16</div>
            <p className="text-xs text-muted-foreground">+2 new this week</p>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Commits This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground">+28% from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Quick Launch</h2>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden bg-card">
                <CardHeader className="p-4 pb-0">
                  <div className="mb-2">{project.icon}</div>
                  <CardTitle className="text-base">{project.name}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardFooter className="border-t border-border bg-muted/30 p-3">
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileCode className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{project.language}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-yellow-500" />
                      <span className="text-xs">{project.stars}</span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>

          <Button variant="outline" className="w-full justify-between">
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div>
          <h2 className="mb-4 text-xl font-bold">What's New</h2>
          <Card className="bg-card">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {news.map((item) => (
                  <div key={item.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-medium">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-4">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-base">Your Coding Activity</CardTitle>
                <CardDescription>Hours spent coding this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Today</span>
                    </div>
                    <span className="font-medium">3.5 hours</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">This Week</span>
                    </div>
                    <span className="font-medium">18.2 hours</span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[65%] bg-primary" />
                  </div>

                  <p className="text-xs text-muted-foreground">65% of your weekly goal (28 hours)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <TabsList>
              <TabsTrigger value="activity">All Activity</TabsTrigger>
              <TabsTrigger value="mentions">Mentions</TabsTrigger>
              <TabsTrigger value="assigned">Assigned</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="activity" className="mt-4">
            <Card className="bg-card">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4 p-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={activity.user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="font-medium">{activity.user.name}</span>
                          <span className="text-muted-foreground">{activity.action}</span>
                          <span className="font-medium">{activity.target}</span>
                          <span className="text-muted-foreground">in</span>
                          <span className="font-medium">{activity.project}</span>
                        </div>
                        <p className="mt-1 text-sm">{activity.message}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                          <div className="flex items-center gap-3">
                            {activity.type === "commit" && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <GitCommit className="h-3.5 w-3.5" />
                                <span>main</span>
                              </div>
                            )}
                            <Button variant="ghost" size="sm" className="h-6 gap-1 px-2 text-xs">
                              <MessageSquare className="h-3.5 w-3.5" />
                              Reply
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="mentions">
            <Card className="p-4 bg-card">
              <p className="text-center text-muted-foreground">No mentions yet</p>
            </Card>
          </TabsContent>
          <TabsContent value="assigned">
            <Card className="p-4 bg-card">
              <p className="text-center text-muted-foreground">No assignments yet</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RoadmapModule } from "@/components/roadmap-module"
import { RoadmapForkDialog } from "@/components/roadmap-fork-dialog"
import { CommunityFeedbackDialog } from "@/components/community-feedback-dialog"
import { GitFork, Star, Eye, MessageSquare, Share2, Clock, User, Target, Calendar, TrendingUp } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function RoadmapDetailPage() {
  const params = useParams()
  const { toast } = useToast()

  // Mock roadmap data - in real app, this would be fetched based on params.id
  const [roadmap] = useState({
    id: params.id as string,
    title: "Complete Frontend Developer 2024",
    description:
      "A comprehensive roadmap covering HTML, CSS, JavaScript, React, and modern frontend tools. This roadmap is designed to take you from beginner to job-ready frontend developer.",
    type: "frontend",
    author: {
      id: "user1",
      name: "Sarah Chen",
      avatar: "/placeholder.svg",
      reputation: 1250,
      bio: "Senior Frontend Developer with 8+ years experience. Passionate about teaching and helping others grow.",
    },
    modules: [
      {
        id: "module1",
        title: "HTML & CSS Fundamentals",
        description: "Learn the building blocks of web development",
        status: "completed" as const,
        type: "skill" as const,
        estimatedTime: "2 weeks",
        difficulty: "Beginner",
      },
      {
        id: "module2",
        title: "JavaScript Basics",
        description: "Master the fundamentals of JavaScript programming",
        status: "completed" as const,
        type: "skill" as const,
        estimatedTime: "3 weeks",
        difficulty: "Beginner",
      },
      {
        id: "module3",
        title: "React Fundamentals",
        description: "Learn React library for building user interfaces",
        status: "in-progress" as const,
        type: "skill" as const,
        estimatedTime: "4 weeks",
        difficulty: "Intermediate",
      },
      {
        id: "module4",
        title: "Build a Portfolio Website",
        description: "Create a professional portfolio to showcase your work",
        status: "not-started" as const,
        type: "project" as const,
        estimatedTime: "2 weeks",
        difficulty: "Intermediate",
      },
    ],
    stats: {
      forks: 342,
      stars: 1205,
      views: 5420,
      completions: 89,
    },
    tags: ["React", "JavaScript", "CSS", "HTML", "TypeScript"],
    difficulty: "intermediate" as const,
    estimatedTime: "6 months",
    lastUpdated: "2 days ago",
    featured: true,
    trending: true,
    progress: 65,
  })

  const [forkDialogOpen, setForkDialogOpen] = useState(false)
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false)
  const [isStarred, setIsStarred] = useState(false)
  const [isForked, setIsForked] = useState(false)

  const mockFeedback = [
    {
      id: "1",
      author: {
        name: "Alex Rodriguez",
        avatar: "/placeholder.svg",
        reputation: 890,
      },
      type: "review" as const,
      rating: 5,
      content: "Excellent roadmap! Very well structured and comprehensive. Helped me land my first frontend job.",
      helpful: 12,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      replies: [],
    },
    {
      id: "2",
      author: {
        name: "Maya Patel",
        reputation: 567,
      },
      type: "suggestion" as const,
      content: "Would be great to add a module on testing with Jest and React Testing Library.",
      helpful: 8,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      replies: [],
    },
  ]

  const handleFork = (forkData: any) => {
    setIsForked(true)
    toast({
      title: "Roadmap Forked! 🍴",
      description: `Successfully forked "${roadmap.title}" to your account`,
    })
  }

  const handleStar = () => {
    setIsStarred(!isStarred)
    toast({
      title: isStarred ? "Unstarred" : "Starred! ⭐",
      description: isStarred ? "Removed from starred roadmaps" : "Added to your starred roadmaps",
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast({
      title: "Link Copied! 📋",
      description: "Roadmap link copied to clipboard",
    })
  }

  const handleSubmitFeedback = (feedback: any) => {
    toast({
      title: "Feedback Submitted! 💬",
      description: "Thank you for your contribution to the community",
    })
  }

  const completedModules = roadmap.modules.filter((m) => m.status === "completed").length
  const progressPercentage = Math.round((completedModules / roadmap.modules.length) * 100)

  return (
    <div className="container py-6">
      {/* Header */}
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {roadmap.featured && <Badge variant="default">Featured</Badge>}
              {roadmap.trending && (
                <Badge variant="secondary" className="gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Trending
                </Badge>
              )}
              <Badge variant="outline" className="capitalize">
                {roadmap.difficulty}
              </Badge>
              <Badge variant="outline">{roadmap.type}</Badge>
            </div>

            <h1 className="text-3xl font-bold tracking-tight mb-2">{roadmap.title}</h1>
            <p className="text-muted-foreground text-lg">{roadmap.description}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {roadmap.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleStar}
              className={`gap-2 ${isStarred ? "bg-yellow-50 border-yellow-200" : ""}`}
            >
              <Star className={`h-4 w-4 ${isStarred ? "fill-yellow-400 text-yellow-400" : ""}`} />
              {roadmap.stats.stars + (isStarred ? 1 : 0)}
            </Button>

            <Button variant="outline" onClick={() => setForkDialogOpen(true)} className="gap-2">
              <GitFork className="h-4 w-4" />
              Fork ({roadmap.stats.forks})
            </Button>

            <Button variant="outline" onClick={handleShare} className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>

            <Button className="gap-2">
              <Target className="h-4 w-4" />
              Start Learning
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Views</p>
                  <p className="text-2xl font-bold">{roadmap.stats.views}</p>
                </div>
                <Eye className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completions</p>
                  <p className="text-2xl font-bold">{roadmap.stats.completions}</p>
                </div>
                <Target className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Est. Time</p>
                  <p className="text-2xl font-bold">{roadmap.estimatedTime}</p>
                </div>
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Modules</p>
                  <p className="text-2xl font-bold">{roadmap.modules.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Author Info */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={roadmap.author.avatar || "/placeholder.svg"} />
                <AvatarFallback>{roadmap.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{roadmap.author.name}</h3>
                  <Badge variant="outline">{roadmap.author.reputation} reputation</Badge>
                </div>
                <p className="text-muted-foreground">{roadmap.author.bio}</p>
                <p className="text-sm text-muted-foreground mt-1">Last updated {roadmap.lastUpdated}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Follow
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <Tabs defaultValue="modules" className="mt-8">
        <TabsList>
          <TabsTrigger value="modules">Modules ({roadmap.modules.length})</TabsTrigger>
          <TabsTrigger value="feedback">Feedback ({mockFeedback.length})</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
        </TabsList>

        <TabsContent value="modules" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Learning Modules</CardTitle>
                  <CardDescription>
                    {completedModules} of {roadmap.modules.length} modules completed
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{progressPercentage}%</div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>
              <Progress value={progressPercentage} className="mt-4" />
            </CardHeader>
          </Card>

          <div className="space-y-4">
            {roadmap.modules.map((module) => (
              <RoadmapModule key={module.id} module={module} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Community Feedback</h3>
            <Button onClick={() => setFeedbackDialogOpen(true)} className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Add Feedback
            </Button>
          </div>

          <div className="space-y-4">
            {mockFeedback.map((feedback) => (
              <Card key={feedback.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={feedback.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{feedback.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{feedback.author.name}</span>
                        <Badge variant="outline">{feedback.author.reputation} rep</Badge>
                        <Badge variant={feedback.type === "review" ? "default" : "secondary"}>{feedback.type}</Badge>
                        {feedback.rating && (
                          <div className="flex items-center">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < feedback.rating! ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-sm mb-2">{feedback.content}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{feedback.createdAt.toLocaleDateString()}</span>
                        <button className="hover:text-foreground">👍 {feedback.helpful} helpful</button>
                        <button className="hover:text-foreground">Reply</button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Completion Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Started</span>
                    <span className="font-medium">234 learners</span>
                  </div>
                  <div className="flex justify-between">
                    <span>In Progress</span>
                    <span className="font-medium">145 learners</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed</span>
                    <span className="font-medium">{roadmap.stats.completions} learners</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate</span>
                    <span className="font-medium">38%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Per Module</span>
                    <span className="font-medium">2.5 weeks</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Completion</span>
                    <span className="font-medium">5.2 months</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Daily Study Time</span>
                    <span className="font-medium">1.8 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fastest Completion</span>
                    <span className="font-medium">3.1 months</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <RoadmapForkDialog open={forkDialogOpen} onOpenChange={setForkDialogOpen} roadmap={roadmap} onFork={handleFork} />

      <CommunityFeedbackDialog
        open={feedbackDialogOpen}
        onOpenChange={setFeedbackDialogOpen}
        targetTitle={roadmap.title}
        targetType="roadmap"
        existingFeedback={mockFeedback}
        onSubmitFeedback={handleSubmitFeedback}
      />
    </div>
  )
}

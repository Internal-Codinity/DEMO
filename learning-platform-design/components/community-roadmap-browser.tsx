"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RoadmapForkDialog } from "./roadmap-fork-dialog"
import { useToast } from "@/hooks/use-toast"
import { Search, Star, GitFork, Eye, Clock, User, TrendingUp, Heart } from "lucide-react"

// Mock community roadmaps data
const communityRoadmaps = [
  {
    id: "community-1",
    title: "Full-Stack JavaScript Developer",
    description: "Complete path from beginner to full-stack developer using JavaScript ecosystem",
    author: {
      name: "Alex Chen",
      avatar: "/placeholder.svg?height=32&width=32",
      reputation: 1250,
      verified: true,
    },
    modules: [
      { id: "mod1", title: "JavaScript Fundamentals", type: "skill", description: "Learn core JavaScript concepts" },
      { id: "mod2", title: "React Basics", type: "skill", description: "Introduction to React framework" },
      { id: "mod3", title: "Node.js Backend", type: "skill", description: "Server-side JavaScript development" },
      { id: "mod4", title: "Portfolio Project", type: "project", description: "Build a full-stack application" },
    ],
    tags: ["JavaScript", "React", "Node.js", "Full-Stack", "Beginner"],
    stats: {
      stars: 342,
      forks: 89,
      views: 1250,
      completions: 67,
    },
    difficulty: "Intermediate",
    estimatedTime: "3-4 months",
    lastUpdated: "2 days ago",
    category: "Web Development",
    featured: true,
  },
  {
    id: "community-2",
    title: "Machine Learning Engineer Path",
    description: "Comprehensive roadmap to become a machine learning engineer with Python",
    author: {
      name: "Dr. Sarah Kim",
      avatar: "/placeholder.svg?height=32&width=32",
      reputation: 2100,
      verified: true,
    },
    modules: [
      { id: "mod5", title: "Python for ML", type: "skill", description: "Python programming for machine learning" },
      { id: "mod6", title: "Statistics & Math", type: "skill", description: "Mathematical foundations" },
      { id: "mod7", title: "ML Algorithms", type: "skill", description: "Core machine learning algorithms" },
      { id: "mod8", title: "Deep Learning", type: "skill", description: "Neural networks and deep learning" },
      { id: "mod9", title: "ML Project", type: "project", description: "End-to-end ML project" },
    ],
    tags: ["Python", "Machine Learning", "Data Science", "AI", "Advanced"],
    stats: {
      stars: 567,
      forks: 123,
      views: 2100,
      completions: 34,
    },
    difficulty: "Advanced",
    estimatedTime: "6-8 months",
    lastUpdated: "1 week ago",
    category: "Data Science",
    featured: true,
  },
  {
    id: "community-3",
    title: "Mobile App Developer (React Native)",
    description: "Learn to build cross-platform mobile apps with React Native",
    author: {
      name: "Mike Rodriguez",
      avatar: "/placeholder.svg?height=32&width=32",
      reputation: 890,
      verified: false,
    },
    modules: [
      { id: "mod10", title: "React Native Basics", type: "skill", description: "Introduction to React Native" },
      { id: "mod11", title: "Navigation", type: "skill", description: "App navigation patterns" },
      { id: "mod12", title: "State Management", type: "skill", description: "Managing app state" },
      { id: "mod13", title: "Mobile App Project", type: "project", description: "Build and deploy a mobile app" },
    ],
    tags: ["React Native", "Mobile", "JavaScript", "iOS", "Android"],
    stats: {
      stars: 234,
      forks: 45,
      views: 890,
      completions: 23,
    },
    difficulty: "Intermediate",
    estimatedTime: "2-3 months",
    lastUpdated: "3 days ago",
    category: "Mobile Development",
    featured: false,
  },
  {
    id: "community-4",
    title: "DevOps Engineer Bootcamp",
    description: "Complete DevOps pipeline from development to deployment",
    author: {
      name: "Jennifer Wu",
      avatar: "/placeholder.svg?height=32&width=32",
      reputation: 1450,
      verified: true,
    },
    modules: [
      {
        id: "mod14",
        title: "Linux Fundamentals",
        type: "skill",
        description: "Command line and system administration",
      },
      { id: "mod15", title: "Docker & Containers", type: "skill", description: "Containerization technologies" },
      { id: "mod16", title: "CI/CD Pipelines", type: "skill", description: "Continuous integration and deployment" },
      { id: "mod17", title: "Cloud Platforms", type: "skill", description: "AWS, Azure, or GCP" },
      { id: "mod18", title: "Infrastructure Project", type: "project", description: "Deploy a full application stack" },
    ],
    tags: ["DevOps", "Docker", "AWS", "CI/CD", "Linux"],
    stats: {
      stars: 445,
      forks: 78,
      views: 1340,
      completions: 45,
    },
    difficulty: "Advanced",
    estimatedTime: "4-5 months",
    lastUpdated: "5 days ago",
    category: "DevOps",
    featured: false,
  },
]

export function CommunityRoadmapBrowser() {
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [sortBy, setSortBy] = useState("popular")
  const [forkDialogOpen, setForkDialogOpen] = useState(false)
  const [selectedRoadmap, setSelectedRoadmap] = useState<any>(null)

  const categories = ["all", "Web Development", "Data Science", "Mobile Development", "DevOps"]
  const difficulties = ["all", "Beginner", "Intermediate", "Advanced"]

  const filteredRoadmaps = communityRoadmaps.filter((roadmap) => {
    const matchesSearch =
      roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || roadmap.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || roadmap.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const sortedRoadmaps = [...filteredRoadmaps].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.stats.stars - a.stats.stars
      case "recent":
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      case "forks":
        return b.stats.forks - a.stats.forks
      case "completions":
        return b.stats.completions - a.stats.completions
      default:
        return 0
    }
  })

  const handleForkRoadmap = (roadmap: any) => {
    setSelectedRoadmap(roadmap)
    setForkDialogOpen(true)
  }

  const handleForkComplete = (forkData: any) => {
    toast({
      title: "Roadmap Forked Successfully! 🍴",
      description: `"${forkData.title}" has been added to your roadmaps`,
    })
  }

  const handleStarRoadmap = (roadmapId: string) => {
    toast({
      title: "Roadmap Starred! ⭐",
      description: "Added to your starred roadmaps",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Community Roadmaps</h1>
            <p className="text-muted-foreground">Discover and fork roadmaps created by the community</p>
          </div>
          <Button>
            <TrendingUp className="h-4 w-4 mr-2" />
            Create Roadmap
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roadmaps, technologies, or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty} value={difficulty}>
                    {difficulty === "all" ? "All Levels" : difficulty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="forks">Most Forked</SelectItem>
                <SelectItem value="completions">Most Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Tabs defaultValue="featured" className="w-full">
        <TabsList>
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="all">All Roadmaps</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
        </TabsList>

        <TabsContent value="featured" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {sortedRoadmaps
              .filter((r) => r.featured)
              .map((roadmap) => (
                <Card key={roadmap.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{roadmap.description}</CardDescription>
                      </div>
                      <Badge variant="secondary">{roadmap.difficulty}</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {roadmap.author.name}
                        {roadmap.author.verified && (
                          <Badge variant="outline" className="text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {roadmap.estimatedTime}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {roadmap.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {roadmap.tags.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{roadmap.tags.length - 4} more
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {roadmap.stats.stars}
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {roadmap.stats.forks}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {roadmap.stats.views}
                        </div>
                      </div>
                      <span>{roadmap.lastUpdated}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStarRoadmap(roadmap.id)}
                        className="flex-1"
                      >
                        <Heart className="h-4 w-4 mr-1" />
                        Star
                      </Button>
                      <Button size="sm" onClick={() => handleForkRoadmap(roadmap)} className="flex-1">
                        <GitFork className="h-4 w-4 mr-1" />
                        Fork
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4">
            {sortedRoadmaps.map((roadmap) => (
              <Card key={roadmap.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold">{roadmap.title}</h3>
                        <Badge variant="outline">{roadmap.difficulty}</Badge>
                        {roadmap.featured && <Badge>Featured</Badge>}
                      </div>

                      <p className="text-muted-foreground line-clamp-2">{roadmap.description}</p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {roadmap.author.name}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {roadmap.estimatedTime}
                        </div>
                        <span>{roadmap.lastUpdated}</span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {roadmap.tags.slice(0, 5).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 ml-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {roadmap.stats.stars}
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {roadmap.stats.forks}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {roadmap.stats.views}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleStarRoadmap(roadmap.id)}>
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button size="sm" onClick={() => handleForkRoadmap(roadmap)}>
                          <GitFork className="h-4 w-4 mr-1" />
                          Fork
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trending" className="space-y-4">
          <div className="grid gap-4">
            {sortedRoadmaps.slice(0, 3).map((roadmap) => (
              <Card key={roadmap.id} className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <Badge variant="default">Trending</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{roadmap.title}</h3>
                    <p className="text-muted-foreground">{roadmap.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>by {roadmap.author.name}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {roadmap.stats.stars}
                        </div>
                      </div>

                      <Button size="sm" onClick={() => handleForkRoadmap(roadmap)}>
                        <GitFork className="h-4 w-4 mr-1" />
                        Fork
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {selectedRoadmap && (
        <RoadmapForkDialog
          open={forkDialogOpen}
          onOpenChange={setForkDialogOpen}
          roadmap={selectedRoadmap}
          onFork={handleForkComplete}
        />
      )}
    </div>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { PlusCircle, Code, Star, GitFork, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function BitsPage() {
  // Mock data for code bits
  const codeBits = [
    {
      id: 1,
      title: "React useLocalStorage Hook",
      description: "A custom hook to persist state in localStorage with automatic JSON serialization",
      language: "TypeScript",
      tags: ["React", "Hooks", "localStorage", "State Management"],
      stars: 24,
      forks: 5,
      views: 142,
      createdAt: "2023-04-15",
    },
    {
      id: 2,
      title: "Tailwind CSS Glassmorphism Card",
      description: "A reusable card component with glassmorphism effect using Tailwind CSS",
      language: "CSS",
      tags: ["Tailwind CSS", "UI", "Glassmorphism", "Components"],
      stars: 18,
      forks: 3,
      views: 98,
      createdAt: "2023-03-22",
    },
    {
      id: 3,
      title: "Next.js API Route with Rate Limiting",
      description: "Implementation of rate limiting for Next.js API routes using Redis",
      language: "TypeScript",
      tags: ["Next.js", "API", "Rate Limiting", "Redis"],
      stars: 32,
      forks: 7,
      views: 215,
      createdAt: "2023-05-01",
    },
    {
      id: 4,
      title: "MongoDB Aggregation Pipeline for User Stats",
      description: "Advanced MongoDB aggregation pipeline to calculate user activity statistics",
      language: "JavaScript",
      tags: ["MongoDB", "Database", "Aggregation", "Backend"],
      stars: 15,
      forks: 2,
      views: 87,
      createdAt: "2023-02-18",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Code Bits</h1>
        <Button className="button-primary">
          <PlusCircle className="h-5 w-5 mr-2" />
          Create New Bit
        </Button>
      </div>

      <Tabs defaultValue="all">
        <div className="flex items-center justify-between mb-6">
          <TabsList className="grid grid-cols-4 w-[400px]">
            <TabsTrigger value="all">All Bits</TabsTrigger>
            <TabsTrigger value="my">My Bits</TabsTrigger>
            <TabsTrigger value="starred">Starred</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm">
              <option>All Languages</option>
              <option>JavaScript</option>
              <option>TypeScript</option>
              <option>Python</option>
              <option>CSS</option>
            </select>

            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm">
              <option>Most Recent</option>
              <option>Most Stars</option>
              <option>Most Views</option>
              <option>Most Forks</option>
            </select>
          </div>
        </div>

        <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {codeBits.map((bit) => (
            <Card key={bit.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{bit.title}</CardTitle>
                    <CardDescription className="mt-1">{bit.description}</CardDescription>
                  </div>
                  <Badge className="bg-card border-border text-foreground">
                    <Code className="h-3 w-3 mr-1" />
                    {bit.language}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {bit.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-card">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-muted">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{bit.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="h-4 w-4" />
                      <span>{bit.forks}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{bit.views}</span>
                    </div>
                  </div>
                  <span>Created {bit.createdAt}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="my">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium mb-2">You haven't created any bits yet</h3>
            <p className="text-muted mb-6">Share your code snippets, solutions, and utilities with the community</p>
            <Button className="button-primary">
              <PlusCircle className="h-5 w-5 mr-2" />
              Create Your First Bit
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="starred">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium mb-2">You haven't starred any bits yet</h3>
            <p className="text-muted mb-6">Browse the community bits and star the ones you find useful</p>
            <Button variant="outline">Browse Popular Bits</Button>
          </div>
        </TabsContent>

        <TabsContent value="trending">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium mb-2">Trending bits will appear here</h3>
            <p className="text-muted">Check back later for the most popular code bits in the community</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

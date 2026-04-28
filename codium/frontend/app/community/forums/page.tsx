import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MessageSquare, TrendingUp, PlusCircle, Filter, ArrowUpRight, Eye, ThumbsUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Forums | DevBits",
  description: "Join discussions with other developers in the DevBits community forums",
}

export default function ForumsPage() {
  return (
    <div className="container py-10 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Community Forums</h1>
          <p className="text-muted-foreground">Join discussions with other developers</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button className="gap-2">
            <PlusCircle className="h-4 w-4" />
            <span>New Discussion</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search discussions..." className="pl-10" />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm" className="gap-1">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <TrendingUp className="h-4 w-4" />
                <span>Sort</span>
              </Button>
            </div>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Discussions</TabsTrigger>
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6 space-y-4">
              {[
                {
                  title: "Best practices for organizing React components in a large project",
                  category: "React",
                  tags: ["architecture", "best-practices", "organization"],
                  author: {
                    name: "Sarah Chen",
                    avatar: "/placeholder.svg?height=40&width=40",
                  },
                  replies: 24,
                  views: 342,
                  likes: 56,
                  time: "2 hours ago",
                  isHot: true,
                },
                {
                  title: "How to optimize MongoDB queries for better performance?",
                  category: "Databases",
                  tags: ["mongodb", "performance", "optimization"],
                  author: {
                    name: "Michael Rodriguez",
                    avatar: "/placeholder.svg?height=40&width=40",
                  },
                  replies: 18,
                  views: 215,
                  likes: 32,
                  time: "5 hours ago",
                  isHot: false,
                },
                {
                  title: "Implementing authentication with NextAuth.js - best approach?",
                  category: "Next.js",
                  tags: ["authentication", "nextauth", "security"],
                  author: {
                    name: "Alex Johnson",
                    avatar: "/placeholder.svg?height=40&width=40",
                  },
                  replies: 31,
                  views: 420,
                  likes: 67,
                  time: "1 day ago",
                  isHot: true,
                },
                {
                  title: "Strategies for learning TypeScript coming from JavaScript",
                  category: "TypeScript",
                  tags: ["learning", "javascript", "migration"],
                  author: {
                    name: "Emily Taylor",
                    avatar: "/placeholder.svg?height=40&width=40",
                  },
                  replies: 15,
                  views: 189,
                  likes: 28,
                  time: "2 days ago",
                  isHot: false,
                },
                {
                  title: "Handling state management in large Vue applications",
                  category: "Vue.js",
                  tags: ["state-management", "vuex", "pinia"],
                  author: {
                    name: "David Kim",
                    avatar: "/placeholder.svg?height=40&width=40",
                  },
                  replies: 12,
                  views: 156,
                  likes: 19,
                  time: "3 days ago",
                  isHot: false,
                },
              ].map((discussion, i) => (
                <Card key={i} className="hover-lift">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{discussion.category}</Badge>
                          {discussion.isHot && (
                            <Badge
                              variant="secondary"
                              className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                            >
                              Hot
                            </Badge>
                          )}
                        </div>
                        <Link
                          href={`/community/forums/discussion/${i + 1}`}
                          className="text-xl font-semibold hover:text-primary hover:underline line-clamp-2 mb-2"
                        >
                          {discussion.title}
                        </Link>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {discussion.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            <span>{discussion.replies} replies</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{discussion.views} views</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{discussion.likes} likes</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 md:min-w-[140px]">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={discussion.author.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="text-sm">
                            <p className="font-medium">{discussion.author.name}</p>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">{discussion.time}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="popular" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-center text-muted-foreground">Popular discussions will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="recent" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-center text-muted-foreground">Recent discussions will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="unanswered" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-center text-muted-foreground">Unanswered discussions will be displayed here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-center">
            <Button variant="outline">Load More</Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
              <CardDescription>Browse discussions by topic</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { name: "JavaScript", count: 1245 },
                  { name: "React", count: 986 },
                  { name: "Node.js", count: 754 },
                  { name: "TypeScript", count: 632 },
                  { name: "Next.js", count: 521 },
                  { name: "Databases", count: 478 },
                  { name: "DevOps", count: 356 },
                  { name: "Career", count: 289 },
                ].map((category, i) => (
                  <Link
                    key={i}
                    href={`/community/forums/category/${category.name.toLowerCase()}`}
                    className="flex justify-between items-center p-4 hover:bg-muted/50 transition-colors"
                  >
                    <span>{category.name}</span>
                    <Badge variant="secondary">{category.count}</Badge>
                  </Link>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="w-full" asChild>
                <Link href="/community/forums/categories">View All Categories</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Popular Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  "javascript",
                  "react",
                  "typescript",
                  "node.js",
                  "next.js",
                  "css",
                  "html",
                  "api",
                  "performance",
                  "security",
                  "database",
                  "mongodb",
                  "postgresql",
                  "aws",
                  "docker",
                ].map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Contributors</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { name: "Sarah Chen", posts: 142, avatar: "/placeholder.svg?height=40&width=40" },
                  { name: "Michael Rodriguez", posts: 118, avatar: "/placeholder.svg?height=40&width=40" },
                  { name: "Alex Johnson", posts: 97, avatar: "/placeholder.svg?height=40&width=40" },
                  { name: "Emily Taylor", posts: 85, avatar: "/placeholder.svg?height=40&width=40" },
                  { name: "David Kim", posts: 76, avatar: "/placeholder.svg?height=40&width=40" },
                ].map((contributor, i) => (
                  <div key={i} className="flex justify-between items-center p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={contributor.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{contributor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{contributor.name}</span>
                    </div>
                    <Badge variant="outline">{contributor.posts} posts</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Forum Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Discussions</span>
                <span className="font-medium">12,456</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Replies</span>
                <span className="font-medium">87,321</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Users</span>
                <span className="font-medium">3,245</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">New Today</span>
                <span className="font-medium">124</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                Quick Links
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                <Link href="/community/forums/guidelines" className="block p-4 hover:bg-muted/50 transition-colors">
                  Community Guidelines
                </Link>
                <Link href="/community/forums/faq" className="block p-4 hover:bg-muted/50 transition-colors">
                  Forum FAQ
                </Link>
                <Link href="/community/forums/moderators" className="block p-4 hover:bg-muted/50 transition-colors">
                  Meet the Moderators
                </Link>
                <Link href="/community/forums/badges" className="block p-4 hover:bg-muted/50 transition-colors">
                  Forum Badges
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

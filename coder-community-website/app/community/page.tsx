import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Filter, MessageCircle, Search, Share, ThumbsUp, Users } from "lucide-react"

export default function CommunityPage() {
  // Mock data for community posts
  const posts = [
    {
      id: 1,
      author: {
        name: "Sarah Johnson",
        username: "sarahj",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Senior Frontend Developer",
      },
      title: "How I optimized React re-renders and improved performance by 60%",
      content:
        "I recently worked on optimizing a complex React application that was suffering from performance issues. Here's how I identified and fixed unnecessary re-renders using React DevTools and memoization techniques...",
      tags: ["React", "Performance", "JavaScript", "Optimization"],
      likes: 124,
      comments: 32,
      shares: 18,
      timeAgo: "2 hours ago",
      featured: true,
    },
    {
      id: 2,
      author: {
        name: "Michael Chen",
        username: "mikechen",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Full Stack Developer",
      },
      title: "Building a real-time collaborative editor with WebSockets and CRDT",
      content:
        "In this post, I'll walk through how I built a collaborative text editor using WebSockets for real-time communication and Conflict-free Replicated Data Types (CRDTs) for handling concurrent edits...",
      tags: ["WebSockets", "Real-time", "JavaScript", "CRDT"],
      likes: 87,
      comments: 19,
      shares: 12,
      timeAgo: "5 hours ago",
      featured: false,
    },
    {
      id: 3,
      author: {
        name: "Emily Wilson",
        username: "emilyw",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "DevOps Engineer",
      },
      title: "Automating your CI/CD pipeline with GitHub Actions and Docker",
      content:
        "Setting up a robust CI/CD pipeline doesn't have to be complicated. In this guide, I'll show you how to use GitHub Actions and Docker to automate your build, test, and deployment processes...",
      tags: ["DevOps", "CI/CD", "GitHub Actions", "Docker"],
      likes: 103,
      comments: 24,
      shares: 31,
      timeAgo: "1 day ago",
      featured: true,
    },
    {
      id: 4,
      author: {
        name: "David Lee",
        username: "davidlee",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "Backend Developer",
      },
      title: "Scaling Node.js applications with microservices architecture",
      content:
        "As your application grows, a monolithic architecture can become difficult to maintain. Here's how we transitioned our Node.js application to a microservices architecture and the lessons we learned along the way...",
      tags: ["Node.js", "Microservices", "Architecture", "Scaling"],
      likes: 76,
      comments: 15,
      shares: 9,
      timeAgo: "2 days ago",
      featured: false,
    },
  ]

  // Mock data for trending topics
  const trendingTopics = [
    { name: "Next.js 13", count: 1243 },
    { name: "TypeScript", count: 982 },
    { name: "React Server Components", count: 756 },
    { name: "AI in Development", count: 621 },
    { name: "Web Performance", count: 543 },
  ]

  // Mock data for active users
  const activeUsers = [
    {
      name: "John Doe",
      username: "johndoe",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Full Stack Developer",
      posts: 24,
      followers: 156,
    },
    {
      name: "Jane Smith",
      username: "janesmith",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Frontend Developer",
      posts: 18,
      followers: 132,
    },
    {
      name: "Alex Brown",
      username: "alexb",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "DevOps Engineer",
      posts: 15,
      followers: 98,
    },
  ]

  // Mock data for upcoming events
  const events = [
    {
      id: 1,
      title: "React Advanced Conference",
      date: "May 25-26, 2023",
      location: "London, UK",
      attendees: 42,
      virtual: true,
    },
    {
      id: 2,
      title: "TypeScript Meetup",
      date: "June 10, 2023",
      location: "San Francisco, CA",
      attendees: 28,
      virtual: false,
    },
    {
      id: 3,
      title: "Web Performance Workshop",
      date: "June 15, 2023",
      location: "Online",
      attendees: 56,
      virtual: true,
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Community</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="h-5 w-5 mr-2" />
            Filter
          </Button>
          <Button className="button-primary">Create Post</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-3">
                <Avatar>
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <input
                  type="text"
                  placeholder="Share something with the community..."
                  className="flex-1 bg-card border border-border rounded-lg px-4"
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="trending">
            <TabsList className="grid grid-cols-4 w-[400px] mb-6">
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="latest">Latest</TabsTrigger>
              <TabsTrigger value="following">Following</TabsTrigger>
              <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
            </TabsList>

            <TabsContent value="trending" className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id} className={post.featured ? "border-accent-orange" : ""}>
                  {post.featured && (
                    <div className="bg-accent-orange text-white text-xs font-medium px-4 py-1">Featured Post</div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                        <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{post.author.name}</span>
                          <span className="text-xs text-muted">@{post.author.username}</span>
                          <span className="text-xs text-muted">•</span>
                          <span className="text-xs text-muted">{post.timeAgo}</span>
                        </div>
                        <div className="text-xs text-muted mb-3">{post.author.role}</div>

                        <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                        <p className="text-muted mb-4">{post.content}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="bg-card">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-6 text-sm text-muted">
                          <button className="flex items-center gap-1 hover:text-foreground">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-foreground">
                            <MessageCircle className="h-4 w-4" />
                            <span>{post.comments}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-foreground">
                            <Share className="h-4 w-4" />
                            <span>{post.shares}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="latest">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">Latest posts will appear here</h3>
                <p className="text-muted">Check back soon for the newest content from the community</p>
              </div>
            </TabsContent>

            <TabsContent value="following">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">You're not following anyone yet</h3>
                <p className="text-muted mb-6">Follow other developers to see their posts here</p>
                <Button variant="outline">Discover Developers</Button>
              </div>
            </TabsContent>

            <TabsContent value="bookmarked">
              <div className="text-center py-12">
                <h3 className="text-xl font-medium mb-2">No bookmarked posts</h3>
                <p className="text-muted mb-6">Bookmark posts to save them for later</p>
                <Button variant="outline">Browse Trending Posts</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search community..."
                  className="flex-1 bg-transparent border-none p-0 focus:outline-none focus:ring-0"
                />
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Trending Topics</CardTitle>
              <CardDescription>Popular discussions in the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {trendingTopics.map((topic) => (
                  <div key={topic.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-6 bg-accent-purple rounded-full" />
                      <span>{topic.name}</span>
                    </div>
                    <span className="text-xs text-muted">{topic.count} posts</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Active Members</CardTitle>
              <CardDescription>Top contributors this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeUsers.map((user) => (
                  <div key={user.username} className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-medium truncate">{user.name}</span>
                        <span className="text-xs text-muted truncate">@{user.username}</span>
                      </div>
                      <div className="text-xs text-muted">{user.role}</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Follow
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
              <CardDescription>Connect with the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events.map((event) => (
                  <div key={event.id} className="p-3 bg-card rounded-lg">
                    <h4 className="font-medium">{event.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted mt-1">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 text-xs">
                        <Users className="h-3 w-3" />
                        <span>{event.attendees} attending</span>
                      </div>
                      {event.virtual && <Badge className="text-xs bg-accent-blue">Virtual</Badge>}
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  View All Events
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

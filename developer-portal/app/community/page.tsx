import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, ExternalLink, Github, Heart, MessageCircle, MessageSquare, Search, ThumbsUp, Users } from "lucide-react"

export default function CommunityPage() {
  const forumPosts = [
    {
      id: 1,
      title: "How to implement pagination with the API?",
      author: {
        name: "John Doe",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      category: "API",
      replies: 12,
      views: 345,
      lastActivity: "2 hours ago",
      solved: true,
    },
    {
      id: 2,
      title: "Webhook signature verification failing",
      author: {
        name: "Jane Smith",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      category: "Webhooks",
      replies: 8,
      views: 210,
      lastActivity: "1 day ago",
      solved: false,
    },
    {
      id: 3,
      title: "Best practices for error handling",
      author: {
        name: "Alex Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      category: "Best Practices",
      replies: 15,
      views: 420,
      lastActivity: "3 days ago",
      solved: true,
    },
    {
      id: 4,
      title: "Rate limiting issues in production",
      author: {
        name: "Sarah Williams",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      category: "API",
      replies: 6,
      views: 180,
      lastActivity: "5 days ago",
      solved: false,
    },
    {
      id: 5,
      title: "How to use the SDK with TypeScript?",
      author: {
        name: "Michael Brown",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      category: "SDK",
      replies: 10,
      views: 290,
      lastActivity: "1 week ago",
      solved: true,
    },
  ]

  const communityProjects = [
    {
      title: "API Client Generator",
      description: "Generate API clients for multiple languages",
      author: "community-member",
      stars: 156,
      forks: 42,
      language: "TypeScript",
      url: "#",
    },
    {
      title: "Webhook Tester",
      description: "A simple tool to test webhook deliveries",
      author: "webhook-enthusiast",
      stars: 98,
      forks: 23,
      language: "JavaScript",
      url: "#",
    },
    {
      title: "SDK Extensions",
      description: "Useful extensions for the official SDK",
      author: "sdk-expert",
      stars: 76,
      forks: 18,
      language: "Python",
      url: "#",
    },
  ]

  const events = [
    {
      title: "API Workshop",
      description: "Learn how to use our API effectively",
      date: "June 15, 2023",
      time: "10:00 AM - 12:00 PM",
      location: "Online",
      attendees: 120,
      url: "#",
    },
    {
      title: "Developer Meetup",
      description: "Connect with other developers using our platform",
      date: "July 5, 2023",
      time: "6:00 PM - 8:00 PM",
      location: "San Francisco, CA",
      attendees: 85,
      url: "#",
    },
    {
      title: "Hackathon",
      description: "Build something amazing with our API",
      date: "August 12-13, 2023",
      time: "All day",
      location: "Online",
      attendees: 250,
      url: "#",
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Community & Support</h1>
        <p className="text-xl text-muted-foreground">Connect with other developers and get help when you need it</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Developer Forum</CardTitle>
              <CardDescription>Ask questions, share knowledge, and connect with other developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search forum posts" className="pl-9" />
                </div>
                <Button>Ask a Question</Button>
              </div>

              <Tabs defaultValue="recent">
                <TabsList className="mb-4">
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="popular">Popular</TabsTrigger>
                  <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
                </TabsList>

                <TabsContent value="recent" className="space-y-4">
                  {forumPosts.map((post) => (
                    <div key={post.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                          <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">{post.category}</Badge>
                            {post.solved && (
                              <Badge
                                variant="secondary"
                                className="bg-green-500/10 text-green-500 hover:bg-green-500/20"
                              >
                                Solved
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-medium text-lg">
                            <a href="#" className="hover:underline">
                              {post.title}
                            </a>
                          </h3>
                          <div className="flex items-center text-sm text-muted-foreground mt-2">
                            <span className="mr-4">{post.author.name}</span>
                            <div className="flex items-center mr-4">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              <span>{post.replies} replies</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{post.lastActivity}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="popular">
                  <div className="p-8 text-center text-muted-foreground">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4" />
                    <p>Popular discussions will appear here</p>
                  </div>
                </TabsContent>

                <TabsContent value="unanswered">
                  <div className="p-8 text-center text-muted-foreground">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4" />
                    <p>Unanswered questions will appear here</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View All Forum Posts</a>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Projects</CardTitle>
              <CardDescription>Explore projects built by the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communityProjects.map((project) => (
                  <div key={project.title} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-lg">
                        <a href={project.url} className="hover:underline">
                          {project.title}
                        </a>
                      </h3>
                      <div className="flex items-center">
                        <div className="flex items-center mr-3">
                          <Heart className="h-4 w-4 mr-1 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{project.stars}</span>
                        </div>
                        <Badge variant="outline">{project.language}</Badge>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-2">{project.description}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span>by @{project.author}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">
                  <Github className="mr-2 h-4 w-4" />
                  View All Community Projects
                </a>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Join our events to learn and connect with other developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events.map((event) => (
                  <div key={event.title} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-lg">
                        <a href={event.url} className="hover:underline">
                          {event.title}
                        </a>
                      </h3>
                      <Badge variant={event.location === "Online" ? "outline" : "secondary"}>{event.location}</Badge>
                    </div>
                    <p className="text-muted-foreground mb-2">{event.description}</p>
                    <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-4 gap-y-2">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>
                          {event.date}, {event.time}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href="#">View All Events</a>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Support Channels</CardTitle>
              <CardDescription>Get help when you need it</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start">
                <MessageCircle className="h-5 w-5 mr-3 text-blue-500 shrink-0" />
                <div>
                  <h3 className="font-medium">Developer Forum</h3>
                  <p className="text-sm text-muted-foreground mb-1">Ask questions and get answers from the community</p>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <a href="#">Visit Forum</a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start">
                <MessageSquare className="h-5 w-5 mr-3 text-purple-500 shrink-0" />
                <div>
                  <h3 className="font-medium">Discord Community</h3>
                  <p className="text-sm text-muted-foreground mb-1">Chat with other developers in real-time</p>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Join Discord
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start">
                <Github className="h-5 w-5 mr-3 text-green-500 shrink-0" />
                <div>
                  <h3 className="font-medium">GitHub Discussions</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    Discuss code and contribute to our open source projects
                  </p>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      View GitHub
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start">
                <ThumbsUp className="h-5 w-5 mr-3 text-amber-500 shrink-0" />
                <div>
                  <h3 className="font-medium">Support Tickets</h3>
                  <p className="text-sm text-muted-foreground mb-1">Get direct support from our team</p>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <a href="#">Open a Ticket</a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Spotlight</CardTitle>
              <CardDescription>Featured community members and projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Jane Smith" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">Jane Smith</h3>
                    <p className="text-sm text-muted-foreground">
                      Created an open-source SDK extension with 200+ stars
                    </p>
                    <Button variant="link" className="p-0 h-auto" asChild>
                      <a href="#">View Profile</a>
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Alex Johnson" />
                    <AvatarFallback>AJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">Alex Johnson</h3>
                    <p className="text-sm text-muted-foreground">Answered 50+ questions in the developer forum</p>
                    <Button variant="link" className="p-0 h-auto" asChild>
                      <a href="#">View Profile</a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Resources</CardTitle>
              <CardDescription>Helpful resources for developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                  <a href="#">Community Guidelines</a>
                </Button>
                <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                  <a href="#">How to Contribute</a>
                </Button>
                <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                  <a href="#">Code of Conduct</a>
                </Button>
                <Button variant="link" className="h-auto p-0 text-left justify-start" asChild>
                  <a href="#">Become a Community Leader</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

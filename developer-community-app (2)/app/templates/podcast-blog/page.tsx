"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Download,
  Share2,
  Heart,
  MessageSquare,
  Clock,
  Calendar,
  Mic,
  Plus,
  Search,
  Filter,
  Headphones,
  Rss,
} from "lucide-react"

interface Episode {
  id: string
  title: string
  description: string
  duration: string
  publishDate: string
  audioUrl: string
  transcript?: string
  hosts: Array<{
    name: string
    avatar: string
  }>
  guests?: Array<{
    name: string
    avatar: string
    bio: string
  }>
  tags: string[]
  likes: number
  comments: number
  downloads: number
  isLiked: boolean
  isPlaying: boolean
  currentTime: number
}

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: {
    name: string
    avatar: string
  }
  publishDate: string
  readTime: string
  tags: string[]
  likes: number
  comments: number
  relatedEpisode?: string
}

const mockEpisodes: Episode[] = [
  {
    id: "1",
    title: "The Future of Web Development with React Server Components",
    description: "Deep dive into React Server Components and how they're changing the way we build web applications.",
    duration: "45:32",
    publishDate: "2024-01-15",
    audioUrl: "#",
    hosts: [
      { name: "Sarah Chen", avatar: "/placeholder.svg" },
      { name: "Mike Johnson", avatar: "/placeholder.svg" },
    ],
    guests: [
      {
        name: "Dan Abramov",
        avatar: "/placeholder.svg",
        bio: "React Core Team Member at Meta",
      },
    ],
    tags: ["React", "Web Development", "JavaScript"],
    likes: 234,
    comments: 45,
    downloads: 1250,
    isLiked: false,
    isPlaying: false,
    currentTime: 0,
  },
  {
    id: "2",
    title: "Building Scalable APIs: Best Practices and Patterns",
    description: "Learn about designing and implementing scalable REST and GraphQL APIs.",
    duration: "38:15",
    publishDate: "2024-01-08",
    audioUrl: "#",
    hosts: [{ name: "Alex Rivera", avatar: "/placeholder.svg" }],
    guests: [
      {
        name: "Emma Davis",
        avatar: "/placeholder.svg",
        bio: "Senior Backend Engineer at Stripe",
      },
    ],
    tags: ["API", "Backend", "GraphQL"],
    likes: 189,
    comments: 32,
    downloads: 980,
    isLiked: true,
    isPlaying: false,
    currentTime: 0,
  },
]

const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Understanding React Server Components: A Complete Guide",
    excerpt: "React Server Components represent a paradigm shift in how we think about rendering...",
    content: "Full blog post content here...",
    author: { name: "Sarah Chen", avatar: "/placeholder.svg" },
    publishDate: "2024-01-16",
    readTime: "8 min read",
    tags: ["React", "Server Components", "Tutorial"],
    likes: 156,
    comments: 23,
    relatedEpisode: "1",
  },
  {
    id: "2",
    title: "API Design Principles for Modern Applications",
    excerpt: "Building APIs that scale requires careful consideration of design patterns...",
    content: "Full blog post content here...",
    author: { name: "Alex Rivera", avatar: "/placeholder.svg" },
    publishDate: "2024-01-09",
    readTime: "12 min read",
    tags: ["API", "Design", "Best Practices"],
    likes: 203,
    comments: 34,
    relatedEpisode: "2",
  },
]

export default function PodcastBlogTemplate() {
  const [episodes, setEpisodes] = useState<Episode[]>(mockEpisodes)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(mockBlogPosts)
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const [isCreatingEpisode, setIsCreatingEpisode] = useState(false)
  const [isCreatingPost, setIsCreatingPost] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const handlePlayPause = (episodeId: string) => {
    if (currentlyPlaying === episodeId) {
      setCurrentlyPlaying(null)
    } else {
      setCurrentlyPlaying(episodeId)
    }

    setEpisodes((prev) =>
      prev.map((episode) => ({
        ...episode,
        isPlaying: episode.id === episodeId ? !episode.isPlaying : false,
      })),
    )
  }

  const handleLikeEpisode = (episodeId: string) => {
    setEpisodes((prev) =>
      prev.map((episode) =>
        episode.id === episodeId
          ? {
              ...episode,
              isLiked: !episode.isLiked,
              likes: episode.isLiked ? episode.likes - 1 : episode.likes + 1,
            }
          : episode,
      ),
    )
  }

  const handleLikePost = (postId: string) => {
    setBlogPosts((prev) => prev.map((post) => (post.id === postId ? { ...post, likes: post.likes + 1 } : post)))
  }

  const filteredEpisodes = episodes.filter(
    (episode) =>
      episode.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      episode.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="container py-6 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">DevTalk Podcast & Blog</h1>
            <p className="text-muted-foreground mt-2">
              Conversations with developers, for developers. Plus in-depth articles and tutorials.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Rss className="h-4 w-4 mr-2" />
              Subscribe
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download App
            </Button>
          </div>
        </div>
      </section>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search episodes and articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      <Tabs defaultValue="episodes" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="episodes">
            <Headphones className="h-4 w-4 mr-2" />
            Episodes
          </TabsTrigger>
          <TabsTrigger value="blog">
            <MessageSquare className="h-4 w-4 mr-2" />
            Blog
          </TabsTrigger>
          <TabsTrigger value="create">
            <Plus className="h-4 w-4 mr-2" />
            Create
          </TabsTrigger>
        </TabsList>

        <TabsContent value="episodes" className="mt-6 space-y-6">
          {/* Featured Episode */}
          {filteredEpisodes.length > 0 && (
            <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Badge className="bg-white/20 text-white mb-2">Latest Episode</Badge>
                    <h2 className="text-2xl font-bold mb-2">{filteredEpisodes[0].title}</h2>
                    <p className="text-white/90 mb-4">{filteredEpisodes[0].description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {filteredEpisodes[0].duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(filteredEpisodes[0].publishDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {filteredEpisodes[0].downloads}
                      </span>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="bg-white text-purple-500 hover:bg-white/90"
                    onClick={() => handlePlayPause(filteredEpisodes[0].id)}
                  >
                    {filteredEpisodes[0].isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Episode List */}
          <div className="space-y-4">
            {filteredEpisodes.map((episode) => (
              <Card key={episode.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-shrink-0"
                      onClick={() => handlePlayPause(episode.id)}
                    >
                      {episode.isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>

                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold">{episode.title}</h3>
                        <p className="text-muted-foreground">{episode.description}</p>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {episode.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(episode.publishDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {episode.downloads}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Hosts:</span>
                        {episode.hosts.map((host, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={host.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{host.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{host.name}</span>
                          </div>
                        ))}
                        {episode.guests && episode.guests.length > 0 && (
                          <>
                            <span className="text-sm font-medium ml-4">Guest:</span>
                            {episode.guests.map((guest, index) => (
                              <div key={index} className="flex items-center gap-1">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={guest.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>{guest.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="text-sm">{guest.name}</span>
                              </div>
                            ))}
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {episode.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {episode.isPlaying && (
                        <div className="space-y-2">
                          <Progress value={33} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>15:24</span>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <SkipBack className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Volume2 className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <SkipForward className="h-3 w-3" />
                              </Button>
                            </div>
                            <span>{episode.duration}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Heart className={`h-4 w-4 ${episode.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                            {episode.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            {episode.comments}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleLikeEpisode(episode.id)}>
                            <Heart className={`h-4 w-4 ${episode.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="blog" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{post.title}</CardTitle>
                      <CardDescription>{post.excerpt}</CardDescription>
                    </div>
                    {post.relatedEpisode && (
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Mic className="h-3 w-3" />
                        Episode
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-sm">
                      <div className="font-medium">{post.author.name}</div>
                      <div className="text-muted-foreground">
                        {new Date(post.publishDate).toLocaleDateString()} • {post.readTime}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        {post.comments}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleLikePost(post.id)}>
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button className="w-full">Read Article</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="create" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Create New Episode</CardTitle>
                <CardDescription>Record and publish a new podcast episode</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Episode title" />
                <Textarea placeholder="Episode description" />
                <Input placeholder="Duration (e.g., 45:32)" />
                <Input type="file" accept="audio/*" />
                <Input placeholder="Tags (comma separated)" />
                <Button className="w-full">
                  <Mic className="h-4 w-4 mr-2" />
                  Publish Episode
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Write New Article</CardTitle>
                <CardDescription>Create a blog post to complement your episodes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Article title" />
                <Textarea placeholder="Article excerpt" />
                <Textarea placeholder="Full content" rows={6} />
                <Input placeholder="Tags (comma separated)" />
                <Button className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Publish Article
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

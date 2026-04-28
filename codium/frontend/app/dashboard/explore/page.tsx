"use client"

import { useState, useEffect, useRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Search,
  TrendingUp,
  Filter,
  Code,
  Video,
  Newspaper,
  Bookmark,
  Heart,
  MessageCircle,
  Share2,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react"
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import { showNotification } from "@/lib/utils/notifications"

export default function ExplorePage() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [videoDialogOpen, setVideoDialogOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({})
  const [bookmarkedItems, setBookmarkedItems] = useState<Record<string, boolean>>({})
  const videoRef = useRef<HTMLVideoElement>(null)

  // Simulate loading delay for smoother animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Handle video playback
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay was prevented
          setIsPlaying(false)
        })
      } else {
        videoRef.current.pause()
      }

      videoRef.current.muted = isMuted
    }
  }, [isPlaying, isMuted, currentVideo, videoDialogOpen])

  const handleVideoClick = (index: number) => {
    setCurrentVideo(index)
    setVideoDialogOpen(true)
    setIsPlaying(true)
  }

  const handleLike = (id: string) => {
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }))
    showNotification({
      title: likedItems[id] ? "Removed Like" : "Added Like",
      description: likedItems[id] ? "You've removed your like" : "You've liked this item",
      type: "success",
    })
  }

  const handleBookmark = (id: string) => {
    setBookmarkedItems((prev) => ({ ...prev, [id]: !prev[id] }))
    showNotification({
      title: bookmarkedItems[id] ? "Removed Bookmark" : "Added Bookmark",
      description: bookmarkedItems[id] ? "Item removed from your bookmarks" : "Item saved to your bookmarks",
      type: "success",
    })
  }

  const handleComment = () => {
    if (!commentText.trim()) return

    showNotification({
      title: "Comment Added",
      description: "Your comment has been posted successfully",
      type: "success",
    })
    setCommentText("")
  }

  const handleShare = (title: string) => {
    showNotification({
      title: "Shared Successfully",
      description: `You've shared "${title}" with your network`,
      type: "success",
    })
  }

  const nextVideo = () => {
    if (currentVideo !== null && currentVideo < 5) {
      setCurrentVideo(currentVideo + 1)
      setIsPlaying(true)
    }
  }

  const prevVideo = () => {
    if (currentVideo !== null && currentVideo > 0) {
      setCurrentVideo(currentVideo - 1)
      setIsPlaying(true)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Explore</h1>
          <p className="text-muted-foreground">Discover trending content, projects, and developers</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search explore..." className="pl-10" />
        </div>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="reels">Reels</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <TabsContent value="all" className="space-y-8">
          {/* Featured Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Featured</h2>
              <Button variant="link" size="sm">
                See all
              </Button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-4">
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: "feat1",
                    title: "Building a Real-time Chat App with WebSockets",
                    image: "bg-gradient-to-r from-blue-500 to-purple-600",
                    author: "Sarah Chen",
                    avatar: "/placeholder.svg?height=40&width=40",
                    category: "Tutorial",
                  },
                  {
                    id: "feat2",
                    title: "10x Your Productivity with These VS Code Extensions",
                    image: "bg-gradient-to-r from-green-500 to-emerald-600",
                    author: "David Kim",
                    avatar: "/placeholder.svg?height=40&width=40",
                    category: "Tools",
                  },
                  {
                    id: "feat3",
                    title: "Understanding React Server Components",
                    image: "bg-gradient-to-r from-orange-500 to-red-600",
                    author: "Maria Rodriguez",
                    avatar: "/placeholder.svg?height=40&width=40",
                    category: "React",
                  },
                ].map((item, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className={`h-48 ${item.image} flex items-center justify-center`}>
                      <Code className="h-12 w-12 text-white" />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={item.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{item.author[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{item.author}</span>
                      </div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <div className="flex justify-between items-center">
                        <Badge variant="outline">{item.category}</Badge>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleLike(item.id)}>
                            <Heart className={`h-4 w-4 ${likedItems[item.id] ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setCommentText(`Commenting on: ${item.title}`)}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleShare(item.title)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Trending Reels */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Trending Reels</h2>
              <Button variant="link" size="sm" onClick={() => setActiveTab("reels")}>
                See all
              </Button>
            </div>

            {loading ? (
              <div className="relative">
                <ScrollArea>
                  <div className="flex space-x-4 pb-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Skeleton key={i} className="h-64 w-40 shrink-0 rounded-md" />
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
            ) : (
              <div className="relative">
                <ScrollArea>
                  <div className="flex space-x-4 pb-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Card
                        key={i}
                        className="h-64 w-40 shrink-0 overflow-hidden relative group cursor-pointer"
                        onClick={() => handleVideoClick(i)}
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br from-purple-${(i % 3) * 100 + 400} to-pink-${(i % 3) * 100 + 500}`}
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Video className="h-8 w-8 text-white opacity-50 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Play className="h-12 w-12 text-white" />
                            </div>
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
                          <p className="text-sm font-medium">Quick Tip #{i + 1}</p>
                          <p className="text-xs">Learn this cool coding trick in 30 seconds</p>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="bg-black/50 text-white border-none">
                            0:{15 + i * 5}
                          </Badge>
                        </div>
                        <div className="absolute bottom-14 right-2">
                          <div className="flex flex-col gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleLike(`reel${i}`)
                              }}
                            >
                              <Heart
                                className={`h-4 w-4 ${likedItems[`reel${i}`] ? "fill-red-500 text-red-500" : ""}`}
                              />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40"
                              onClick={(e) => {
                                e.stopPropagation()
                                setCommentText(`Commenting on Reel #${i + 1}`)
                              }}
                            >
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleShare(`Reel #${i + 1}`)
                              }}
                            >
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
            )}
          </section>

          {/* Trending Projects */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Trending Projects</h2>
              <Button variant="link" size="sm" onClick={() => setActiveTab("projects")}>
                See all
              </Button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <Skeleton className="h-12 w-12 rounded-md" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-full" />
                          <div className="flex gap-2">
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    id: "proj1",
                    title: "DevTracker",
                    description: "A developer productivity tracking tool with analytics and insights",
                    stars: 423,
                    forks: 89,
                    language: "TypeScript",
                    author: "Michael Brown",
                  },
                  {
                    id: "proj2",
                    title: "CodeSnippets",
                    description: "A collection of reusable code snippets for common programming tasks",
                    stars: 312,
                    forks: 67,
                    language: "JavaScript",
                    author: "Emily Taylor",
                  },
                  {
                    id: "proj3",
                    title: "APIHub",
                    description: "A central hub for managing and documenting APIs with automatic testing",
                    stars: 287,
                    forks: 42,
                    language: "Python",
                    author: "James Wilson",
                  },
                  {
                    id: "proj4",
                    title: "DevBits UI",
                    description: "A modern UI component library for web applications with accessibility built-in",
                    stars: 198,
                    forks: 31,
                    language: "React",
                    author: "Priya Patel",
                  },
                ].map((project, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div
                          className={`h-12 w-12 rounded-md bg-gradient-to-br from-purple-${(i % 3) * 100 + 400} to-pink-${(i % 3) * 100 + 500} flex items-center justify-center text-white font-bold`}
                        >
                          {project.title.charAt(0)}
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex justify-between">
                            <h3 className="font-semibold">{project.title}</h3>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <TrendingUp className="h-3 w-3" />
                              <span>Trending</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <Badge variant="outline">{project.language}</Badge>
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Star className="h-3 w-3" /> {project.stars}
                            </span>
                            <span className="text-muted-foreground flex items-center gap-1">
                              <GitFork className="h-3 w-3" /> {project.forks}
                            </span>
                            <span className="text-muted-foreground">by {project.author}</span>
                          </div>
                          <div className="flex gap-2 mt-2">
                            <Button variant="ghost" size="sm" className="h-8" onClick={() => handleLike(project.id)}>
                              <Heart
                                className={`h-4 w-4 mr-1 ${likedItems[project.id] ? "fill-red-500 text-red-500" : ""}`}
                              />
                              <span>Like</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8"
                              onClick={() => handleBookmark(project.id)}
                            >
                              <Bookmark
                                className={`h-4 w-4 mr-1 ${
                                  bookmarkedItems[project.id] ? "fill-blue-500 text-blue-500" : ""
                                }`}
                              />
                              <span>Save</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8"
                              onClick={() => handleShare(project.title)}
                            >
                              <Share2 className="h-4 w-4 mr-1" />
                              <span>Share</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Developers to Follow */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Developers to Follow</h2>
              <Button variant="link" size="sm" onClick={() => setActiveTab("people")}>
                See all
              </Button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4 flex flex-col items-center text-center">
                      <Skeleton className="h-16 w-16 rounded-full mb-3" />
                      <Skeleton className="h-5 w-24 mb-1" />
                      <Skeleton className="h-4 w-32 mb-3" />
                      <Skeleton className="h-8 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  {
                    id: "dev1",
                    name: "Alex Johnson",
                    role: "Full Stack Developer",
                    avatar: "/placeholder.svg?height=64&width=64",
                    followers: 1256,
                    following: false,
                  },
                  {
                    id: "dev2",
                    name: "Sophia Garcia",
                    role: "UX Designer & Developer",
                    avatar: "/placeholder.svg?height=64&width=64",
                    followers: 987,
                    following: false,
                  },
                  {
                    id: "dev3",
                    name: "Marcus Lee",
                    role: "DevOps Engineer",
                    avatar: "/placeholder.svg?height=64&width=64",
                    followers: 842,
                    following: false,
                  },
                  {
                    id: "dev4",
                    name: "Olivia Chen",
                    role: "AI & ML Specialist",
                    avatar: "/placeholder.svg?height=64&width=64",
                    followers: 1103,
                    following: false,
                  },
                ].map((dev, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex flex-col items-center text-center">
                      <Avatar className="h-16 w-16 mb-3">
                        <AvatarImage src={dev.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{dev.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <h3 className="font-semibold">{dev.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{dev.role}</p>
                      <Button
                        className="w-full"
                        variant={likedItems[dev.id] ? "default" : "outline"}
                        onClick={() => handleLike(dev.id)}
                      >
                        {likedItems[dev.id] ? "Following" : "Follow"}
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2">{dev.followers} followers</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Latest Articles */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Latest Articles</h2>
              <Button variant="link" size="sm">
                See all
              </Button>
            </div>

            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <Skeleton className="h-20 w-20 rounded-md hidden sm:block" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full" />
                          <div className="flex justify-between">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-16" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  {
                    id: "art1",
                    title: "The Future of Web Development: What to Expect in 2025",
                    excerpt:
                      "Explore the upcoming trends and technologies that will shape the web development landscape in the coming years.",
                    author: "David Kim",
                    date: "2 days ago",
                    readTime: "8 min read",
                    category: "Web Development",
                  },
                  {
                    id: "art2",
                    title: "Mastering TypeScript: Advanced Types and Patterns",
                    excerpt:
                      "Take your TypeScript skills to the next level with these advanced type techniques and design patterns.",
                    author: "Emily Taylor",
                    date: "4 days ago",
                    readTime: "12 min read",
                    category: "TypeScript",
                  },
                  {
                    id: "art3",
                    title: "Building Accessible UIs: A Comprehensive Guide",
                    excerpt:
                      "Learn how to create web applications that are accessible to everyone, including users with disabilities.",
                    author: "Priya Patel",
                    date: "1 week ago",
                    readTime: "10 min read",
                    category: "Accessibility",
                  },
                ].map((article, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div
                          className={`h-20 w-20 rounded-md bg-gradient-to-br from-purple-${(i % 3) * 100 + 400} to-pink-${(i % 3) * 100 + 500} flex items-center justify-center text-white hidden sm:flex`}
                        >
                          <Newspaper className="h-8 w-8" />
                        </div>
                        <div className="space-y-2 flex-1">
                          <h3 className="font-semibold">{article.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
                          <div className="flex justify-between items-center text-xs text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{article.category}</Badge>
                              <span>{article.date}</span>
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 gap-1"
                                onClick={() => handleBookmark(article.id)}
                              >
                                <Bookmark
                                  className={`h-3 w-3 ${
                                    bookmarkedItems[article.id] ? "fill-blue-500 text-blue-500" : ""
                                  }`}
                                />
                                <span>Save</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 gap-1"
                                onClick={() => handleShare(article.title)}
                              >
                                <Share2 className="h-3 w-3" />
                                <span>Share</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </TabsContent>

        <TabsContent value="trending">
          {/* Trending content will go here */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-md" />)
              : Array.from({ length: 9 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div
                      className={`h-40 bg-gradient-to-r from-${getRandomColor(i)}-500 to-${getRandomColor(i + 1)}-500 flex items-center justify-center`}
                    >
                      <TrendingUp className="h-12 w-12 text-white" />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={`/placeholder.svg?height=24&width=24`} />
                            <AvatarFallback>U{i}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-muted-foreground">User {i + 1}</span>
                        </div>
                        <Badge variant="secondary">Trending #{i + 1}</Badge>
                      </div>
                      <h3 className="font-semibold mb-1">Trending Item Title {i + 1}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        This is a trending item that's getting a lot of attention in the developer community right now.
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1"
                            onClick={() => handleLike(`trend${i}`)}
                          >
                            <Heart
                              className={`h-4 w-4 ${likedItems[`trend${i}`] ? "fill-red-500 text-red-500" : ""}`}
                            />
                            <span>{100 + i * 42}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1"
                            onClick={() => setCommentText(`Commenting on Trending Item #${i + 1}`)}
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>{20 + i * 7}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1"
                            onClick={() => handleShare(`Trending Item #${i + 1}`)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <span className="text-xs text-muted-foreground">{i + 1}h ago</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </TabsContent>

        <TabsContent value="reels">
          {/* Reels content will go here */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {loading
              ? Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="h-80 w-full rounded-md" />)
              : Array.from({ length: 10 }).map((_, i) => (
                  <Card
                    key={i}
                    className="h-80 overflow-hidden relative group cursor-pointer"
                    onClick={() => handleVideoClick(i)}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br from-${getRandomColor(i)}-400 to-${getRandomColor(i + 2)}-600`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Video className="h-12 w-12 text-white opacity-50 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Play className="h-16 w-16 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="h-6 w-6 border border-white">
                          <AvatarImage src={`/placeholder.svg?height=24&width=24`} />
                          <AvatarFallback>U{i}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">User {i + 1}</span>
                      </div>
                      <p className="text-sm font-medium">Coding Reel #{i + 1}</p>
                      <p className="text-xs opacity-80">Watch this amazing coding technique in action</p>
                    </div>
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="bg-black/50 text-white border-none">
                        0:{30 + i * 15}
                      </Badge>
                    </div>
                    <div className="absolute right-2 bottom-16">
                      <div className="flex flex-col gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 rounded-full bg-black/20 text-white hover:bg-black/40"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleLike(`reelpage${i}`)
                          }}
                        >
                          <Heart
                            className={`h-5 w-5 ${likedItems[`reelpage${i}`] ? "fill-red-500 text-red-500" : ""}`}
                          />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 rounded-full bg-black/20 text-white hover:bg-black/40"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCommentText(`Commenting on Reel #${i + 1}`)
                          }}
                        >
                          <MessageCircle className="h-5 w-5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 rounded-full bg-black/20 text-white hover:bg-black/40"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleBookmark(`reelpage${i}`)
                          }}
                        >
                          <Bookmark
                            className={`h-5 w-5 ${bookmarkedItems[`reelpage${i}`] ? "fill-blue-500 text-blue-500" : ""}`}
                          />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 rounded-full bg-black/20 text-white hover:bg-black/40"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleShare(`Reel #${i + 1}`)
                          }}
                        >
                          <Share2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
          </div>
        </TabsContent>

        <TabsContent value="projects">
          {/* Projects content will go here */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-md" />)
              : Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div
                      className={`h-32 bg-gradient-to-r from-${getRandomColor(i)}-500 to-${getRandomColor(i + 1)}-600 relative`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code className="h-10 w-10 text-white" />
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary" className="bg-black/30 text-white border-none">
                          {["Open Source", "Personal", "Team", "Enterprise"][i % 4]}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-1">Project Title {i + 1}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        A comprehensive description of this amazing project that showcases various technologies and
                        solutions.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {["React", "TypeScript", "Node.js", "MongoDB", "GraphQL", "AWS"]
                          .slice(0, 3 + (i % 4))
                          .map((tech) => (
                            <Badge key={tech} variant="outline">
                              {tech}
                            </Badge>
                          ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={`/placeholder.svg?height=24&width=24`} />
                            <AvatarFallback>U{i}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-muted-foreground">by User {i + 1}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground text-sm">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" /> {100 + i * 42}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="h-3 w-3" /> {20 + i * 7}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button variant="ghost" size="sm" className="h-8" onClick={() => handleLike(`projpage${i}`)}>
                          <Heart
                            className={`h-4 w-4 mr-1 ${likedItems[`projpage${i}`] ? "fill-red-500 text-red-500" : ""}`}
                          />
                          <span>Like</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8"
                          onClick={() => handleBookmark(`projpage${i}`)}
                        >
                          <Bookmark
                            className={`h-4 w-4 mr-1 ${
                              bookmarkedItems[`projpage${i}`] ? "fill-blue-500 text-blue-500" : ""
                            }`}
                          />
                          <span>Save</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8"
                          onClick={() => handleShare(`Project #${i + 1}`)}
                        >
                          <Share2 className="h-4 w-4 mr-1" />
                          <span>Share</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </TabsContent>

        <TabsContent value="people">
          {/* People content will go here */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-md" />)
              : Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div
                      className={`h-24 bg-gradient-to-r from-${getRandomColor(i)}-400 to-${getRandomColor(i + 1)}-500`}
                    ></div>
                    <CardContent className="p-4 pt-0 relative">
                      <div className="flex justify-center">
                        <Avatar className="h-16 w-16 -mt-8 border-4 border-background">
                          <AvatarImage src={`/placeholder.svg?height=64&width=64`} />
                          <AvatarFallback>U{i}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="text-center mt-2">
                        <h3 className="font-semibold">Developer Name {i + 1}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {["Frontend", "Backend", "Full Stack", "DevOps"][i % 4]} Developer
                        </p>
                        <div className="flex justify-center gap-2 mb-3">
                          {["React", "Node.js", "Python"].slice(0, 1 + (i % 3)).map((skill) => (
                            <Badge key={skill} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground mb-3">
                          <span>{10 + i * 5} bits</span>
                          <span>{100 + i * 50} followers</span>
                          <span>{i + 1} years</span>
                        </div>
                        <Button
                          className="w-full"
                          variant={likedItems[`devpage${i}`] ? "default" : "outline"}
                          onClick={() => handleLike(`devpage${i}`)}
                        >
                          {likedItems[`devpage${i}`] ? "Following" : "Follow"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Video Dialog */}
      <Dialog open={videoDialogOpen} onOpenChange={setVideoDialogOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black text-white">
          <div className="relative">
            <div className="aspect-video bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                className="w-full h-full object-contain"
                src={`/placeholder.svg?height=720&width=1280`}
                poster={`/placeholder.svg?height=720&width=1280`}
                onClick={() => setIsPlaying(!isPlaying)}
              />
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="h-20 w-20 text-white opacity-70" />
                </div>
              )}
              <div className="absolute top-4 right-4 z-10">
                <DialogClose asChild>
                  <Button variant="ghost" size="icon" className="rounded-full bg-black/50 text-white">
                    <X className="h-5 w-5" />
                  </Button>
                </DialogClose>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-lg">
                      {currentVideo !== null ? `Coding Reel #${currentVideo + 1}` : "Video"}
                    </h3>
                    <p className="text-sm text-gray-300">
                      {currentVideo !== null ? `Learn this cool coding trick in 30 seconds` : "Description"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full bg-white/10 hover:bg-white/20"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full bg-white/10 hover:bg-white/20"
                      onClick={() => {
                        // Request fullscreen
                        const videoElement = videoRef.current
                        if (videoElement) {
                          if (videoElement.requestFullscreen) {
                            videoElement.requestFullscreen()
                          }
                        }
                      }}
                    >
                      <Maximize className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-white/10 hover:bg-white/20"
                    onClick={prevVideo}
                    disabled={currentVideo === 0}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-white/10 hover:bg-white/20 h-12 w-12"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-white/10 hover:bg-white/20"
                    onClick={nextVideo}
                    disabled={currentVideo === 5}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="bg-background text-foreground p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">User {currentVideo !== null ? currentVideo + 1 : ""}</p>
                    <p className="text-sm text-muted-foreground">1.2K followers</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={likedItems[`videodialog${currentVideo}`] ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleLike(`videodialog${currentVideo}`)}
                  >
                    <Heart
                      className={`h-4 w-4 mr-2 ${
                        likedItems[`videodialog${currentVideo}`] ? "fill-white" : "text-foreground"
                      }`}
                    />
                    {likedItems[`videodialog${currentVideo}`] ? "Liked" : "Like"}
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleShare(`Video #${currentVideo + 1}`)}>
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBookmark(`videodialog${currentVideo}`)}>
                        <Bookmark className="h-4 w-4 mr-2" />
                        Save
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-1">Comments</h4>
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="resize-none"
                      />
                      <div className="flex justify-end mt-2">
                        <Button size="sm" onClick={handleComment} disabled={!commentText.trim()}>
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      author: "Sarah Chen",
                      avatar: "/placeholder.svg?height=32&width=32",
                      comment: "This is such a useful tip! I've been looking for a solution like this.",
                      time: "2 hours ago",
                      likes: 12,
                    },
                    {
                      author: "David Kim",
                      avatar: "/placeholder.svg?height=32&width=32",
                      comment: "Great explanation! Could you also cover how this works with async functions?",
                      time: "1 day ago",
                      likes: 8,
                    },
                    {
                      author: "Emily Taylor",
                      avatar: "/placeholder.svg?height=32&width=32",
                      comment:
                        "I've been using this technique for a while and it's been a game changer for my workflow.",
                      time: "3 days ago",
                      likes: 24,
                    },
                  ].map((comment, i) => (
                    <div key={i} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{comment.author[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm">{comment.author}</p>
                          <p className="text-xs text-muted-foreground">{comment.time}</p>
                        </div>
                        <p className="text-sm">{comment.comment}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2"
                            onClick={() => handleLike(`comment${i}`)}
                          >
                            <Heart
                              className={`h-3 w-3 mr-1 ${likedItems[`comment${i}`] ? "fill-red-500 text-red-500" : ""}`}
                            />
                            <span className="text-xs">{comment.likes}</span>
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            <span className="text-xs">Reply</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Helper function to get random colors for gradients
function getRandomColor(seed: number) {
  const colors = ["blue", "purple", "pink", "orange", "green", "teal", "cyan", "red", "yellow", "indigo"]
  return colors[seed % colors.length]
}

// Missing components
function Star(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function GitFork(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" />
      <path d="M12 12v3" />
    </svg>
  )
}

"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Heart, MessageSquare, Share2, MoreHorizontal, Eye, Calendar, Code, Users, Award } from "lucide-react"
import { BookmarkButton } from "@/components/shared/bookmark-button"
import { toast } from "@/components/ui/use-toast"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

interface ActivityItem {
  id: string
  type: "post" | "comment" | "code_share" | "community_join" | "achievement" | "event"
  title: string
  content?: string
  author: {
    id: string
    name: string
    avatar: string
    role?: string
  }
  community: {
    id: string
    name: string
    avatar: string
  }
  timestamp: Date
  stats: {
    likes: number
    comments: number
    views: number
    shares: number
  }
  tags: string[]
  isLiked: boolean
  url: string
  metadata?: {
    language?: string
    difficulty?: string
    duration?: string
    participants?: number
  }
}

const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "post",
    title: "Advanced React Patterns: Compound Components",
    content:
      "Just published a comprehensive guide on compound components in React. This pattern is incredibly powerful for building flexible and reusable UI components...",
    author: {
      id: "1",
      name: "Alice Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Senior Developer",
    },
    community: {
      id: "react-dev",
      name: "React Developers",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    stats: { likes: 24, comments: 8, views: 156, shares: 5 },
    tags: ["react", "patterns", "components"],
    isLiked: false,
    url: "/posts/advanced-react-patterns",
  },
  {
    id: "2",
    type: "code_share",
    title: "Custom Hook for API State Management",
    content:
      "A reusable hook that handles loading, error, and success states for API calls. Includes retry logic and caching.",
    author: {
      id: "2",
      name: "Bob Smith",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Full Stack Developer",
    },
    community: {
      id: "frontend-masters",
      name: "Frontend Masters",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    stats: { likes: 18, comments: 12, views: 89, shares: 3 },
    tags: ["react", "hooks", "api", "typescript"],
    isLiked: true,
    url: "/code/api-state-hook",
    metadata: { language: "TypeScript", difficulty: "Intermediate" },
  },
  {
    id: "3",
    type: "achievement",
    title: "Earned 'Code Contributor' Badge",
    content: "Congratulations on sharing 10 code snippets with the community!",
    author: {
      id: "3",
      name: "Charlie Davis",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    community: {
      id: "dev-community",
      name: "Dev Community",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    stats: { likes: 12, comments: 3, views: 45, shares: 1 },
    tags: ["achievement", "milestone"],
    isLiked: false,
    url: "/profile/charlie-davis",
  },
]

export function ActivityFeed() {
  const [activities, setActivities] = useState<ActivityItem[]>(mockActivities)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  const handleLike = useCallback((activityId: string) => {
    setActivities((prev) =>
      prev.map((activity) => {
        if (activity.id === activityId) {
          const newIsLiked = !activity.isLiked
          return {
            ...activity,
            isLiked: newIsLiked,
            stats: {
              ...activity.stats,
              likes: newIsLiked ? activity.stats.likes + 1 : activity.stats.likes - 1,
            },
          }
        }
        return activity
      }),
    )

    toast({
      title: "Success",
      description: "Your reaction has been recorded.",
    })
  }, [])

  const handleShare = useCallback((activity: ActivityItem) => {
    const shareUrl = `${window.location.origin}${activity.url}`
    navigator.clipboard.writeText(shareUrl)

    // Update share count
    setActivities((prev) =>
      prev.map((a) => (a.id === activity.id ? { ...a, stats: { ...a.stats, shares: a.stats.shares + 1 } } : a)),
    )

    toast({
      title: "Link Copied",
      description: "The link has been copied to your clipboard.",
    })
  }, [])

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const newActivities = [...activities] // In real app, fetch from API
      setActivities(newActivities)
      setPage((prev) => prev + 1)

      // Simulate end of data
      if (page >= 3) {
        setHasMore(false)
      }

      setIsLoading(false)
    }, 1000)
  }, [activities, isLoading, hasMore, page])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "post":
        return <MessageSquare className="h-4 w-4" />
      case "code_share":
        return <Code className="h-4 w-4" />
      case "community_join":
        return <Users className="h-4 w-4" />
      case "achievement":
        return <Award className="h-4 w-4" />
      case "event":
        return <Calendar className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "post":
        return "text-blue-500"
      case "code_share":
        return "text-green-500"
      case "community_join":
        return "text-purple-500"
      case "achievement":
        return "text-yellow-500"
      case "event":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Activity Feed</h2>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-2" />
          Mark All Read
        </Button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <Card key={activity.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={activity.author.avatar || "/placeholder.svg"} alt={activity.author.name} />
                    <AvatarFallback>{activity.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{activity.author.name}</span>
                      {activity.author.role && (
                        <Badge variant="secondary" className="text-xs">
                          {activity.author.role}
                        </Badge>
                      )}
                      <div className={`${getActivityColor(activity.type)}`}>{getActivityIcon(activity.type)}</div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                      <span>in</span>
                      <Link
                        href={`/community/${activity.community.id}`}
                        className="hover:text-primary transition-colors"
                      >
                        {activity.community.name}
                      </Link>
                      <span>•</span>
                      <span>{formatDistanceToNow(activity.timestamp, { addSuffix: true })}</span>
                    </div>
                  </div>
                </div>

                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <Link href={activity.url} className="hover:text-primary transition-colors">
                    <h3 className="font-semibold text-lg">{activity.title}</h3>
                  </Link>
                  {activity.content && <p className="text-muted-foreground mt-1 line-clamp-2">{activity.content}</p>}
                </div>

                {activity.metadata && (
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    {activity.metadata.language && (
                      <div className="flex items-center space-x-1">
                        <Code className="h-3 w-3" />
                        <span>{activity.metadata.language}</span>
                      </div>
                    )}
                    {activity.metadata.difficulty && (
                      <Badge variant="outline" className="text-xs">
                        {activity.metadata.difficulty}
                      </Badge>
                    )}
                    {activity.metadata.duration && <span>{activity.metadata.duration}</span>}
                  </div>
                )}

                <div className="flex flex-wrap gap-1">
                  {activity.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(activity.id)}
                      className={activity.isLiked ? "text-red-500" : ""}
                    >
                      <Heart className={`h-4 w-4 mr-1 ${activity.isLiked ? "fill-current" : ""}`} />
                      {activity.stats.likes}
                    </Button>

                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`${activity.url}#comments`}>
                        <MessageSquare className="h-4 w-4 mr-1" />
                        {activity.stats.comments}
                      </Link>
                    </Button>

                    <Button variant="ghost" size="sm" onClick={() => handleShare(activity)}>
                      <Share2 className="h-4 w-4 mr-1" />
                      {activity.stats.shares}
                    </Button>

                    <span className="text-sm text-muted-foreground flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {activity.stats.views}
                    </span>
                  </div>

                  <BookmarkButton
                    itemId={activity.id}
                    itemType={activity.type}
                    title={activity.title}
                    description={activity.content}
                    url={activity.url}
                    author={activity.author}
                    community={activity.community.name}
                    tags={activity.tags}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {hasMore && (
        <div className="text-center">
          <Button variant="outline" onClick={loadMore} disabled={isLoading}>
            {isLoading ? "Loading..." : "Load More"}
          </Button>
        </div>
      )}

      {!hasMore && activities.length > 0 && (
        <div className="text-center text-muted-foreground py-4">You've reached the end of your feed</div>
      )}
    </div>
  )
}

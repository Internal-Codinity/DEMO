"use client"

import { useState } from "react"
import { Heart, MessageSquare, Share2, MoreHorizontal, Bookmark } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface DevFeedPost {
  id: string
  author: {
    id: string
    name: string
    username: string
    avatar: string
  }
  content: string
  images?: string[]
  codeSnippet?: {
    language: string
    code: string
  }
  tags: string[]
  likes: number
  comments: number
  shares: number
  createdAt: string
}

interface DevFeedPostProps {
  post: DevFeedPost
  variant?: "default" | "compact"
}

export default function DevFeedPost({ post, variant = "default" }: DevFeedPostProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likeCount, setLikeCount] = useState(post.likes)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1)
    } else {
      setLikeCount(likeCount + 1)
    }
    setIsLiked(!isLiked)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <Avatar className="h-8 w-8 mr-2">
                <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-sm">{post.author.name}</div>
                <div className="text-xs text-muted">@{post.author.username}</div>
              </div>
            </div>
            <div className="text-xs text-muted">{formatDate(post.createdAt)}</div>
          </div>
          <p className="text-sm mb-3 line-clamp-3">{post.content}</p>
          <div className="flex items-center justify-between text-xs text-muted">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="h-8 px-2 text-xs" onClick={handleLike}>
                <Heart className={`h-3 w-3 mr-1 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                {likeCount}
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
                <MessageSquare className="h-3 w-3 mr-1" />
                {post.comments}
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="h-8 px-2" onClick={handleSave}>
              <Bookmark className={`h-3 w-3 ${isSaved ? "fill-current" : ""}`} />
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between">
          <div className="flex items-center">
            <Avatar className="h-10 w-10 mr-3">
              <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
              <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{post.author.name}</div>
              <div className="text-xs text-muted">
                @{post.author.username} • {formatDate(post.createdAt)}
              </div>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Save post</DropdownMenuItem>
              <DropdownMenuItem>Copy link</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-500">Report</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-sm mb-4">{post.content}</p>

        {post.images && post.images.length > 0 && (
          <div className={`grid gap-2 mb-4 ${post.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
            {post.images.map((image, index) => (
              <img
                key={index}
                src={image || "/placeholder.svg"}
                alt={`Post image ${index + 1}`}
                className="rounded-lg w-full h-48 object-cover"
              />
            ))}
          </div>
        )}

        {post.codeSnippet && (
          <div className="bg-card border border-border rounded-lg p-3 mb-4 overflow-x-auto">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline" className="text-xs">
                {post.codeSnippet.language}
              </Badge>
              <Button variant="ghost" size="sm" className="h-6 text-xs">
                Copy
              </Button>
            </div>
            <pre className="text-xs">
              <code>{post.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-border">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="flex items-center" onClick={handleLike}>
            <Heart className={`h-4 w-4 mr-1 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
            <span>{likeCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center">
            <MessageSquare className="h-4 w-4 mr-1" />
            <span>{post.comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center">
            <Share2 className="h-4 w-4 mr-1" />
            <span>{post.shares}</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="flex items-center" onClick={handleSave}>
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
        </Button>
      </CardFooter>
    </Card>
  )
}

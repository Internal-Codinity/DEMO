"use client"

import { useState } from "react"
import { Copy, Heart, MessageSquare, Share2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import type { CodeSnippet } from "../data/code-snippets"

interface CodeSnippetCardProps {
  snippet: CodeSnippet
  variant?: "default" | "compact"
}

export default function CodeSnippetCard({ snippet, variant = "default" }: CodeSnippetCardProps) {
  const [isCopied, setIsCopied] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  // Copy code to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet.code)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  // Toggle like
  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground line-clamp-1">{snippet.title}</h3>
            <Badge variant="secondary" className="text-xs">
              {snippet.language}
            </Badge>
          </div>
          <p className="text-muted text-sm line-clamp-2 mb-3">{snippet.description}</p>
          <div className="bg-card border border-border rounded p-2 max-h-20 overflow-hidden">
            <pre className="text-xs text-muted overflow-hidden">
              <code>{snippet.code.split("\n").slice(0, 3).join("\n")}...</code>
            </pre>
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-muted">
            <div className="flex items-center">
              <img src={"/placeholder.svg?height=20&width=20"} alt="Author" className="w-5 h-5 rounded-full mr-1" />
              <span>Author Name</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={toggleLike}>
                <Heart className={`h-4 w-4 ${isLiked ? "fill-accent-orange text-accent-orange" : ""}`} />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">{snippet.title}</h3>
          <Badge variant="secondary">{snippet.language}</Badge>
        </div>
        <p className="text-muted text-sm mb-4">{snippet.description}</p>
        <div className="bg-card border border-border rounded p-3 max-h-40 overflow-auto">
          <pre className="text-xs text-muted">
            <code>{snippet.code}</code>
          </pre>
        </div>
        <div className="flex flex-wrap gap-1 mt-3">
          {snippet.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center mt-4 text-sm">
          <img src={"/placeholder.svg?height=24&width=24"} alt="Author" className="w-6 h-6 rounded-full mr-2" />
          <span className="text-muted">Author Name</span>
          <span className="mx-2 text-muted">•</span>
          <span className="text-xs text-muted">{formatDate(snippet.createdAt)}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="flex items-center text-xs" onClick={toggleLike}>
            <Heart className={`h-4 w-4 mr-1 ${isLiked ? "fill-accent-orange text-accent-orange" : ""}`} />
            {isLiked ? snippet.likes + 1 : snippet.likes}
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center text-xs">
            <MessageSquare className="h-4 w-4 mr-1" />
            {snippet.comments}
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center text-xs">
            <Share2 className="h-4 w-4 mr-1" />
            Share
          </Button>
        </div>
        <Button variant="secondary" size="sm" className="flex items-center text-xs" onClick={copyToClipboard}>
          <Copy className="h-4 w-4 mr-1" />
          {isCopied ? "Copied!" : "Copy Code"}
        </Button>
      </CardFooter>
    </Card>
  )
}

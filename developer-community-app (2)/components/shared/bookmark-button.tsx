"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"

interface BookmarkButtonProps {
  itemId: string
  itemType: "post" | "comment" | "code" | "resource" | "community"
  title: string
  description?: string
  url: string
  author?: {
    name: string
    avatar: string
  }
  community?: string
  tags?: string[]
  className?: string
  variant?: "default" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
  showText?: boolean
}

export function BookmarkButton({
  itemId,
  itemType,
  title,
  description,
  url,
  author,
  community,
  tags = [],
  className,
  variant = "ghost",
  size = "sm",
  showText = false,
}: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Check if item is bookmarked on mount
  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
    setIsBookmarked(bookmarks.some((b: any) => b.id === itemId))
  }, [itemId])

  const handleToggleBookmark = async () => {
    setIsLoading(true)

    try {
      const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")

      if (isBookmarked) {
        // Remove bookmark
        const updatedBookmarks = bookmarks.filter((b: any) => b.id !== itemId)
        localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks))
        setIsBookmarked(false)

        toast({
          title: "Bookmark Removed",
          description: `"${title}" has been removed from your bookmarks.`,
        })
      } else {
        // Add bookmark
        const newBookmark = {
          id: itemId,
          title,
          description: description || "",
          url,
          type: itemType,
          author: author || { name: "Unknown", avatar: "" },
          community: community || "Unknown",
          tags,
          createdAt: new Date(),
          bookmarkedAt: new Date(),
        }

        const updatedBookmarks = [...bookmarks, newBookmark]
        localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks))
        setIsBookmarked(true)

        toast({
          title: "Bookmark Added",
          description: `"${title}" has been added to your bookmarks.`,
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update bookmark. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggleBookmark}
      disabled={isLoading}
      className={cn("transition-colors", isBookmarked && "text-primary", className)}
    >
      {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
      {showText && <span className="ml-2">{isBookmarked ? "Bookmarked" : "Bookmark"}</span>}
    </Button>
  )
}

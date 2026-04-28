"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Search,
  Bookmark,
  SortAsc,
  Trash2,
  Share2,
  ExternalLink,
  Calendar,
  User,
  MessageSquare,
  Code,
  FileText,
} from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"

interface BookmarkItem {
  id: string
  title: string
  description: string
  url: string
  type: "post" | "comment" | "code" | "resource" | "community"
  author: {
    name: string
    avatar: string
  }
  community: string
  tags: string[]
  createdAt: Date
  bookmarkedAt: Date
}

const mockBookmarks: BookmarkItem[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    description:
      "A comprehensive guide to advanced React patterns including render props, HOCs, and compound components.",
    url: "/posts/advanced-react-patterns",
    type: "post",
    author: { name: "Alice Chen", avatar: "/placeholder.svg?height=32&width=32" },
    community: "React Developers",
    tags: ["react", "patterns", "advanced"],
    createdAt: new Date("2023-11-15"),
    bookmarkedAt: new Date("2023-11-16"),
  },
  {
    id: "2",
    title: "Custom Hook for API Calls",
    description: "A reusable custom hook for handling API calls with loading states and error handling.",
    url: "/code/custom-api-hook",
    type: "code",
    author: { name: "Bob Smith", avatar: "/placeholder.svg?height=32&width=32" },
    community: "Frontend Masters",
    tags: ["react", "hooks", "api"],
    createdAt: new Date("2023-11-10"),
    bookmarkedAt: new Date("2023-11-12"),
  },
  {
    id: "3",
    title: "TypeScript Best Practices",
    description: "Essential TypeScript best practices for large-scale applications.",
    url: "/resources/typescript-best-practices",
    type: "resource",
    author: { name: "Charlie Davis", avatar: "/placeholder.svg?height=32&width=32" },
    community: "TypeScript Community",
    tags: ["typescript", "best-practices", "enterprise"],
    createdAt: new Date("2023-11-08"),
    bookmarkedAt: new Date("2023-11-09"),
  },
]

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(mockBookmarks)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"recent" | "oldest" | "title">("recent")
  const [selectedBookmarks, setSelectedBookmarks] = useState<string[]>([])

  const filteredBookmarks = bookmarks
    .filter((bookmark) => {
      const matchesSearch =
        bookmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bookmark.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bookmark.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesType = selectedType === "all" || bookmark.type === selectedType
      return matchesSearch && matchesType
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return b.bookmarkedAt.getTime() - a.bookmarkedAt.getTime()
        case "oldest":
          return a.bookmarkedAt.getTime() - b.bookmarkedAt.getTime()
        case "title":
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

  const handleRemoveBookmark = (id: string) => {
    setBookmarks(bookmarks.filter((b) => b.id !== id))
    setSelectedBookmarks(selectedBookmarks.filter((bid) => bid !== id))
    toast({
      title: "Bookmark Removed",
      description: "The bookmark has been removed from your collection.",
    })
  }

  const handleBulkDelete = () => {
    setBookmarks(bookmarks.filter((b) => !selectedBookmarks.includes(b.id)))
    setSelectedBookmarks([])
    toast({
      title: "Bookmarks Removed",
      description: `${selectedBookmarks.length} bookmarks have been removed.`,
    })
  }

  const handleShare = (bookmark: BookmarkItem) => {
    navigator.clipboard.writeText(window.location.origin + bookmark.url)
    toast({
      title: "Link Copied",
      description: "The bookmark link has been copied to your clipboard.",
    })
  }

  const toggleBookmarkSelection = (id: string) => {
    setSelectedBookmarks((prev) => (prev.includes(id) ? prev.filter((bid) => bid !== id) : [...prev, id]))
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "post":
        return <MessageSquare className="h-4 w-4" />
      case "code":
        return <Code className="h-4 w-4" />
      case "resource":
        return <FileText className="h-4 w-4" />
      case "community":
        return <User className="h-4 w-4" />
      default:
        return <Bookmark className="h-4 w-4" />
    }
  }

  return (
    <div className="container py-6 space-y-6">
      <Toaster />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Bookmarks</h1>
          <p className="text-muted-foreground">
            {bookmarks.length} saved items • {selectedBookmarks.length} selected
          </p>
        </div>

        {selectedBookmarks.length > 0 && (
          <Button variant="destructive" onClick={handleBulkDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Selected ({selectedBookmarks.length})
          </Button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bookmarks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        <Tabs value={selectedType} onValueChange={setSelectedType}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="post">Posts</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="resource">Resources</TabsTrigger>
            <TabsTrigger value="community">Communities</TabsTrigger>
          </TabsList>
        </Tabs>

        <Button variant="outline" onClick={() => setSortBy(sortBy === "recent" ? "oldest" : "recent")}>
          <SortAsc className="h-4 w-4 mr-2" />
          {sortBy === "recent" ? "Newest First" : "Oldest First"}
        </Button>
      </div>

      <div className="grid gap-4">
        {filteredBookmarks.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No bookmarks found</h3>
              <p className="text-muted-foreground text-center">
                {searchTerm ? "Try adjusting your search terms" : "Start bookmarking content to see it here"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredBookmarks.map((bookmark) => (
            <Card
              key={bookmark.id}
              className={`transition-colors ${selectedBookmarks.includes(bookmark.id) ? "border-primary bg-primary/5" : ""}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <input
                      type="checkbox"
                      checked={selectedBookmarks.includes(bookmark.id)}
                      onChange={() => toggleBookmarkSelection(bookmark.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getTypeIcon(bookmark.type)}
                        <Badge variant="outline">{bookmark.type}</Badge>
                        <span className="text-sm text-muted-foreground">in {bookmark.community}</span>
                      </div>
                      <CardTitle className="text-lg">
                        <Link href={bookmark.url} className="hover:text-primary transition-colors">
                          {bookmark.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="mt-1">{bookmark.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => handleShare(bookmark)}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={bookmark.url}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveBookmark(bookmark.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={bookmark.author.avatar || "/placeholder.svg"} alt={bookmark.author.name} />
                        <AvatarFallback>{bookmark.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-muted-foreground">{bookmark.author.name}</span>
                    </div>

                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>Saved {bookmark.bookmarkedAt.toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {bookmark.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

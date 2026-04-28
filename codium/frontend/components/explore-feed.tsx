"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Heart, MessageCircle, Share2, Bookmark, Search, TrendingUp, Zap, Clock } from "lucide-react"
import { getExploreBits } from "@/lib/mock-data/utils"

export default function ExploreFeed() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("trending")
  const exploreBits = getExploreBits()

  // Filter bits based on search query
  const filteredBits = exploreBits.filter(
    (bit) =>
      searchQuery === "" ||
      bit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bit.content.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Sort bits based on active filter
  const sortedBits = [...filteredBits].sort((a, b) => {
    if (activeFilter === "trending") return b.trending - a.trending
    if (activeFilter === "popular") return b.likes - a.likes
    if (activeFilter === "recent") return new Date(b.date).getTime() - new Date(a.date).getTime()
    return 0
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          <Button
            variant={activeFilter === "trending" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("trending")}
            className="gap-1"
          >
            <TrendingUp className="h-4 w-4" />
            <span>Trending</span>
          </Button>
          <Button
            variant={activeFilter === "popular" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("popular")}
            className="gap-1"
          >
            <Zap className="h-4 w-4" />
            <span>Popular</span>
          </Button>
          <Button
            variant={activeFilter === "recent" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter("recent")}
            className="gap-1"
          >
            <Clock className="h-4 w-4" />
            <span>Recent</span>
          </Button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search explore feed..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedBits.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">No bits found. Try a different search query.</p>
            </CardContent>
          </Card>
        ) : (
          sortedBits.map((bit) => (
            <Card key={bit.id} className="overflow-hidden hover-lift">
              <CardHeader className="p-4 pb-0">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={bit.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{bit.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{bit.author.name}</p>
                      <p className="text-xs text-muted-foreground">{bit.date}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{bit.category}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <h3 className="text-xl font-semibold mb-2">{bit.title}</h3>
                <p className="text-muted-foreground line-clamp-3">{bit.content}</p>
                {bit.tags && bit.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {bit.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
              <Separator />
              <CardFooter className="p-4 flex justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="gap-1">
                    <Heart className="h-4 w-4" />
                    <span>{bit.likes}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{bit.comments}</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

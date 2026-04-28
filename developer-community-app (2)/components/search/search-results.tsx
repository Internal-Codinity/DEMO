"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Users, User, Code, Heart, ExternalLink, Search } from "lucide-react"
import { searchContent, type SearchResult } from "@/lib/search"
import { formatDistanceToNow } from "date-fns"

interface SearchResultsProps {
  query: string
  type: string
  community: string
}

export function SearchResults({ query, type, community }: SearchResultsProps) {
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [totalResults, setTotalResults] = useState(0)

  useEffect(() => {
    if (query.trim()) {
      performSearch()
    } else {
      setResults([])
      setTotalResults(0)
    }
  }, [query, type, community])

  const performSearch = async () => {
    setLoading(true)
    try {
      const searchResults = await searchContent(query, type, community)
      setResults(searchResults.results)
      setTotalResults(searchResults.total)
    } catch (error) {
      console.error("Search failed:", error)
      setResults([])
      setTotalResults(0)
    } finally {
      setLoading(false)
    }
  }

  const getResultIcon = (resultType: string) => {
    switch (resultType) {
      case "post":
        return <MessageSquare className="h-4 w-4" />
      case "community":
        return <Users className="h-4 w-4" />
      case "user":
        return <User className="h-4 w-4" />
      case "code":
        return <Code className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const groupedResults = results.reduce(
    (acc, result) => {
      if (!acc[result.type]) {
        acc[result.type] = []
      }
      acc[result.type].push(result)
      return acc
    },
    {} as Record<string, SearchResult[]>,
  )

  if (!query.trim()) {
    return (
      <div className="text-center py-12">
        <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium mb-2">Start searching</h3>
        <p className="text-muted-foreground">Enter a search term to find posts, communities, and users</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </CardHeader>
            <CardContent>
              <div className="h-16 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium mb-2">No results found</h3>
        <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Found {totalResults} result{totalResults !== 1 ? "s" : ""} for "{query}"
        </p>
      </div>

      {type === "all" ? (
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All ({totalResults})</TabsTrigger>
            {Object.entries(groupedResults).map(([resultType, typeResults]) => (
              <TabsTrigger key={resultType} value={resultType}>
                {resultType.charAt(0).toUpperCase() + resultType.slice(1)}s ({typeResults.length})
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-4">
              {results.map((result) => (
                <SearchResultCard key={result.id} result={result} />
              ))}
            </div>
          </TabsContent>

          {Object.entries(groupedResults).map(([resultType, typeResults]) => (
            <TabsContent key={resultType} value={resultType}>
              <div className="space-y-4">
                {typeResults.map((result) => (
                  <SearchResultCard key={result.id} result={result} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <SearchResultCard key={result.id} result={result} />
          ))}
        </div>
      )}
    </div>
  )
}

function SearchResultCard({ result }: { result: SearchResult }) {
  const getResultIcon = (resultType: string) => {
    switch (resultType) {
      case "post":
        return <MessageSquare className="h-4 w-4" />
      case "community":
        return <Users className="h-4 w-4" />
      case "user":
        return <User className="h-4 w-4" />
      case "code":
        return <Code className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getResultIcon(result.type)}
              <Badge variant="outline">{result.type}</Badge>
              {result.community && <Badge variant="secondary">{result.community}</Badge>}
            </div>
            <CardTitle className="text-lg">{result.title}</CardTitle>
            <CardDescription>{result.excerpt}</CardDescription>
          </div>
          <Button variant="ghost" size="sm">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {result.author && (
              <div className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={result.author.avatar || "/placeholder.svg"} alt={result.author.name} />
                  <AvatarFallback>
                    {result.author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">{result.author.name}</span>
              </div>
            )}
            {result.createdAt && (
              <span className="text-sm text-muted-foreground">
                {formatDistanceToNow(result.createdAt, { addSuffix: true })}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            {result.stats?.likes && (
              <div className="flex items-center space-x-1">
                <Heart className="h-4 w-4" />
                <span>{result.stats.likes}</span>
              </div>
            )}
            {result.stats?.comments && (
              <div className="flex items-center space-x-1">
                <MessageSquare className="h-4 w-4" />
                <span>{result.stats.comments}</span>
              </div>
            )}
            {result.stats?.members && (
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{result.stats.members}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, X, Filter } from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"

interface SearchBarProps {
  initialQuery?: string
  initialType?: string
  initialCommunity?: string
}

export function SearchBar({ initialQuery = "", initialType = "all", initialCommunity = "" }: SearchBarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState(initialType)
  const [community, setCommunity] = useState(initialCommunity)
  const [showFilters, setShowFilters] = useState(false)

  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    if (debouncedQuery || type !== "all" || community) {
      const params = new URLSearchParams()
      if (debouncedQuery) params.set("q", debouncedQuery)
      if (type !== "all") params.set("type", type)
      if (community) params.set("community", community)

      router.push(`/search?${params.toString()}`)
    }
  }, [debouncedQuery, type, community, router])

  const handleClearFilters = () => {
    setType("all")
    setCommunity("")
    setQuery("")
  }

  const activeFilters = [
    type !== "all" && { key: "type", value: type, label: `Type: ${type}` },
    community && { key: "community", value: community, label: `Community: ${community}` },
  ].filter(Boolean)

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts, communities, users..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className={showFilters ? "bg-muted" : ""}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-4 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Type:</label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="posts">Posts</SelectItem>
                <SelectItem value="comments">Comments</SelectItem>
                <SelectItem value="communities">Communities</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="code">Code</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Community:</label>
            <Select value={community} onValueChange={setCommunity}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All communities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All communities</SelectItem>
                <SelectItem value="react-developers">React Developers</SelectItem>
                <SelectItem value="typescript-hub">TypeScript Hub</SelectItem>
                <SelectItem value="web-design">Web Design</SelectItem>
                <SelectItem value="backend-devs">Backend Developers</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {activeFilters.length > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      )}

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <Badge key={filter.key} variant="secondary" className="flex items-center space-x-1">
              <span>{filter.label}</span>
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => {
                  if (filter.key === "type") setType("all")
                  if (filter.key === "community") setCommunity("")
                }}
              />
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}

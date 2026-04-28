"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Hash, Users, MessageSquare, Plus, Minus, Eye, ArrowUp, ArrowDown } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import Link from "next/link"

interface TrendingTopic {
  id: string
  name: string
  hashtag: string
  description: string
  category: "technology" | "programming" | "design" | "career" | "general"
  stats: {
    posts: number
    followers: number
    growth: number // percentage change
    engagement: number
  }
  isFollowing: boolean
  trending: "up" | "down" | "stable"
  timeframe: "1h" | "24h" | "7d" | "30d"
}

const mockTopics: TrendingTopic[] = [
  {
    id: "1",
    name: "React 19 Alpha",
    hashtag: "#react19",
    description: "Discussion about the new React 19 alpha release and its features",
    category: "technology",
    stats: { posts: 156, followers: 2340, growth: 45.2, engagement: 78 },
    isFollowing: false,
    trending: "up",
    timeframe: "24h",
  },
  {
    id: "2",
    name: "TypeScript 5.3",
    hashtag: "#typescript53",
    description: "New features and improvements in TypeScript 5.3",
    category: "programming",
    stats: { posts: 89, followers: 1890, growth: 23.1, engagement: 65 },
    isFollowing: true,
    trending: "up",
    timeframe: "24h",
  },
  {
    id: "3",
    name: "AI Code Review",
    hashtag: "#aicodereview",
    description: "Using AI tools for automated code review and quality assurance",
    category: "technology",
    stats: { posts: 234, followers: 3450, growth: -5.3, engagement: 82 },
    isFollowing: false,
    trending: "down",
    timeframe: "7d",
  },
  {
    id: "4",
    name: "Remote Work Tips",
    hashtag: "#remotework",
    description: "Best practices and tips for effective remote development work",
    category: "career",
    stats: { posts: 67, followers: 1234, growth: 12.8, engagement: 71 },
    isFollowing: true,
    trending: "stable",
    timeframe: "7d",
  },
]

export function TrendingTopics() {
  const [topics, setTopics] = useState<TrendingTopic[]>(mockTopics)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [timeframe, setTimeframe] = useState<"1h" | "24h" | "7d" | "30d">("24h")

  const filteredTopics = topics
    .filter((topic) => selectedCategory === "all" || topic.category === selectedCategory)
    .filter((topic) => topic.timeframe === timeframe)
    .sort((a, b) => b.stats.growth - a.stats.growth)

  const handleFollowTopic = (topicId: string) => {
    setTopics((prev) =>
      prev.map((topic) => {
        if (topic.id === topicId) {
          const newIsFollowing = !topic.isFollowing
          const newFollowers = newIsFollowing ? topic.stats.followers + 1 : topic.stats.followers - 1

          toast({
            title: newIsFollowing ? "Following Topic" : "Unfollowed Topic",
            description: `You are ${newIsFollowing ? "now following" : "no longer following"} ${topic.name}`,
          })

          return {
            ...topic,
            isFollowing: newIsFollowing,
            stats: { ...topic.stats, followers: newFollowers },
          }
        }
        return topic
      }),
    )
  }

  const getTrendingIcon = (trending: string) => {
    switch (trending) {
      case "up":
        return <ArrowUp className="h-3 w-3 text-green-500" />
      case "down":
        return <ArrowDown className="h-3 w-3 text-red-500" />
      default:
        return <TrendingUp className="h-3 w-3 text-blue-500" />
    }
  }

  const getTrendingColor = (trending: string) => {
    switch (trending) {
      case "up":
        return "text-green-500"
      case "down":
        return "text-red-500"
      default:
        return "text-blue-500"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "technology":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "programming":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "design":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      case "career":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Trending Topics</h2>
          <p className="text-muted-foreground">Discover what the community is talking about</p>
        </div>

        <Tabs value={timeframe} onValueChange={(value) => setTimeframe(value as any)}>
          <TabsList>
            <TabsTrigger value="1h">1H</TabsTrigger>
            <TabsTrigger value="24h">24H</TabsTrigger>
            <TabsTrigger value="7d">7D</TabsTrigger>
            <TabsTrigger value="30d">30D</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="technology">Tech</TabsTrigger>
          <TabsTrigger value="programming">Code</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="career">Career</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic, index) => (
              <Card key={topic.id} className="relative overflow-hidden">
                <div className="absolute top-2 left-2">
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>

                <CardHeader className="pt-8">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Hash className="h-4 w-4 text-muted-foreground" />
                        <Link
                          href={`/topics/${topic.hashtag.slice(1)}`}
                          className="font-mono text-sm text-primary hover:underline"
                        >
                          {topic.hashtag}
                        </Link>
                      </div>
                      <CardTitle className="text-lg">{topic.name}</CardTitle>
                      <CardDescription className="mt-1">{topic.description}</CardDescription>
                    </div>

                    <Button
                      variant={topic.isFollowing ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleFollowTopic(topic.id)}
                    >
                      {topic.isFollowing ? (
                        <>
                          <Minus className="h-3 w-3 mr-1" />
                          Following
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3 mr-1" />
                          Follow
                        </>
                      )}
                    </Button>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge className={getCategoryColor(topic.category)}>{topic.category}</Badge>

                      <div className="flex items-center space-x-1">
                        {getTrendingIcon(topic.trending)}
                        <span className={`text-sm font-medium ${getTrendingColor(topic.trending)}`}>
                          {topic.stats.growth > 0 ? "+" : ""}
                          {topic.stats.growth.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="flex items-center justify-center space-x-1">
                          <MessageSquare className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-medium">{topic.stats.posts}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Posts</span>
                      </div>

                      <div>
                        <div className="flex items-center justify-center space-x-1">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-medium">{topic.stats.followers}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Followers</span>
                      </div>

                      <div>
                        <div className="flex items-center justify-center space-x-1">
                          <Eye className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-medium">{topic.stats.engagement}%</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Engagement</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTopics.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <TrendingUp className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No trending topics</h3>
                <p className="text-muted-foreground text-center">
                  No topics are trending in this category for the selected timeframe.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

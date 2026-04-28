"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { TrendSparkline } from "@/components/advanced-visualizations/trend-sparkline"
import { ExternalLink, Search, Rss, TrendingUp, Clock, Filter } from "lucide-react"
import type { Node } from "@/lib/types"

interface TechNewsIntegrationProps {
  nodes: Node[]
}

interface NewsItem {
  id: string
  title: string
  url: string
  source: string
  date: string
  summary: string
  image?: string
  tags: string[]
  relatedTech: string[]
}

export function TechNewsIntegration({ nodes }: TechNewsIntegrationProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [newsItems, setNewsItems] = useState<NewsItem[]>([])
  const [filteredItems, setFilteredItems] = useState<NewsItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("trending")

  // Generate mock news data based on nodes
  useEffect(() => {
    if (!nodes || nodes.length === 0) return

    const mockSources = ["TechCrunch", "Hacker News", "The Verge", "Wired", "MIT Technology Review", "Dev.to"]
    const mockTags = ["Announcement", "Release", "Tutorial", "Opinion", "Research", "Industry"]

    // Get trending technologies
    const trendingTech = nodes
      .filter((node) => (node.attributes?.trend_score || 0) > 70)
      .sort((a, b) => (b.attributes?.trend_score || 0) - (a.attributes?.trend_score || 0))
      .slice(0, 10)

    // Generate news items
    const generatedNews: NewsItem[] = []

    // Generate trending news
    trendingTech.forEach((tech) => {
      const randomSource = mockSources[Math.floor(Math.random() * mockSources.length)]
      const randomTag = mockTags[Math.floor(Math.random() * mockTags.length)]
      const daysAgo = Math.floor(Math.random() * 7) + 1
      const date = new Date()
      date.setDate(date.getDate() - daysAgo)

      // Generate related technologies
      const relatedTech = nodes
        .filter(
          (node) => node.type === tech.type && node.id !== tech.id && Math.random() > 0.7, // 30% chance of being related
        )
        .slice(0, 3)
        .map((node) => node.label)

      // Add trending news item
      generatedNews.push({
        id: `news-${tech.id}-trending`,
        title: `${tech.label} ${Math.random() > 0.5 ? "releases" : "announces"} ${
          Math.random() > 0.5 ? "major" : "new"
        } update with ${Math.random() > 0.5 ? "improved" : "enhanced"} features`,
        url: "#",
        source: randomSource,
        date: date.toISOString(),
        summary: `The latest update to ${tech.label} brings significant improvements to ${
          tech.description?.split(" ").slice(0, 10).join(" ") || "its core functionality"
        }... Read more about how this affects the ecosystem and what developers can expect.`,
        image: `/placeholder.svg?height=200&width=300`,
        tags: [randomTag, tech.type],
        relatedTech: [tech.label, ...relatedTech],
      })

      // Add tutorial or guide
      if (Math.random() > 0.5) {
        const tutorialDate = new Date()
        tutorialDate.setDate(tutorialDate.getDate() - Math.floor(Math.random() * 14) - 1)

        generatedNews.push({
          id: `news-${tech.id}-tutorial`,
          title: `How to build a ${Math.random() > 0.5 ? "modern" : "scalable"} application with ${tech.label}`,
          url: "#",
          source: "Dev.to",
          date: tutorialDate.toISOString(),
          summary: `This comprehensive tutorial walks through creating a ${
            Math.random() > 0.5 ? "production-ready" : "feature-rich"
          } application using ${tech.label}. Learn best practices and advanced techniques.`,
          tags: ["Tutorial", tech.type],
          relatedTech: [tech.label],
        })
      }
    })

    // Generate general industry news
    for (let i = 0; i < 5; i++) {
      const randomSource = mockSources[Math.floor(Math.random() * mockSources.length)]
      const randomTag = mockTags[Math.floor(Math.random() * mockTags.length)]
      const daysAgo = Math.floor(Math.random() * 30) + 1
      const date = new Date()
      date.setDate(date.getDate() - daysAgo)

      // Random selection of technologies
      const randomTech = nodes
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 3) + 1)
        .map((node) => node.label)

      generatedNews.push({
        id: `news-general-${i}`,
        title: `${
          Math.random() > 0.5 ? "The future of" : "What's next for"
        } ${randomTech.join(" and ")} in ${new Date().getFullYear()}`,
        url: "#",
        source: randomSource,
        date: date.toISOString(),
        summary: `Industry experts weigh in on the evolving landscape of ${randomTech.join(
          ", ",
        )} and what developers should be preparing for in the coming months.`,
        image: Math.random() > 0.7 ? `/placeholder.svg?height=200&width=300` : undefined,
        tags: [randomTag, "Industry"],
        relatedTech: randomTech,
      })
    }

    // Sort by date (newest first)
    generatedNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    setNewsItems(generatedNews)
    setFilteredItems(generatedNews)
    setIsLoading(false)
  }, [nodes])

  // Filter news based on search and selected tech
  useEffect(() => {
    if (newsItems.length === 0) return

    let filtered = [...newsItems]

    // Filter by tab
    if (activeTab === "trending") {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.date)
        const oneWeekAgo = new Date()
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
        return itemDate >= oneWeekAgo
      })
    } else if (activeTab === "tutorials") {
      filtered = filtered.filter((item) => item.tags.includes("Tutorial"))
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query) ||
          item.relatedTech.some((tech) => tech.toLowerCase().includes(query)),
      )
    }

    // Filter by selected technologies
    if (selectedTech.length > 0) {
      filtered = filtered.filter((item) => item.relatedTech.some((tech) => selectedTech.includes(tech)))
    }

    setFilteredItems(filtered)
  }, [newsItems, searchQuery, selectedTech, activeTab])

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return "Today"
    } else if (diffDays === 1) {
      return "Yesterday"
    } else if (diffDays < 7) {
      return `${diffDays} days ago`
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    }
  }

  // Toggle tech selection
  const toggleTechSelection = (tech: string) => {
    if (selectedTech.includes(tech)) {
      setSelectedTech(selectedTech.filter((t) => t !== tech))
    } else {
      setSelectedTech([...selectedTech, tech])
    }
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rss className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Tech News & Updates</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search news..."
                className="pl-8 w-[200px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        <CardDescription>Stay updated with the latest technology news and trends</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trending" className="w-full" onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="trending" className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                <span>Trending</span>
              </TabsTrigger>
              <TabsTrigger value="all" className="flex items-center gap-1">
                <Rss className="h-4 w-4" />
                <span>All News</span>
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Tutorials</span>
              </TabsTrigger>
            </TabsList>

            <div className="relative">
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Filter className="h-4 w-4" />
                <span>Filter by Tech</span>
              </Button>
              <div className="absolute right-0 top-10 z-10 w-[250px] rounded-md border bg-popover p-2 shadow-md">
                <div className="max-h-[200px] overflow-y-auto space-y-1">
                  {Array.from(new Set(newsItems.flatMap((item) => item.relatedTech)))
                    .sort()
                    .map((tech) => (
                      <div
                        key={tech}
                        className={`flex items-center justify-between rounded-md px-2 py-1 text-sm cursor-pointer ${
                          selectedTech.includes(tech) ? "bg-primary/10" : "hover:bg-muted"
                        }`}
                        onClick={() => toggleTechSelection(tech)}
                      >
                        <span>{tech}</span>
                        {selectedTech.includes(tech) && (
                          <Badge variant="outline" className="text-xs">
                            Selected
                          </Badge>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <TabsContent value="trending" className="mt-0">
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="flex">
                      <div className="w-1/4">
                        <Skeleton className="h-[150px] w-full" />
                      </div>
                      <div className="w-3/4 p-4 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <div className="flex gap-2 mt-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No news items match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech([])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        {item.image && (
                          <div className="w-full md:w-1/4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className={`w-full ${item.image ? "md:w-3/4" : ""} p-4 space-y-2`}>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {item.source}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                          </div>
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.summary}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.relatedTech.map((tech) => {
                              const techNode = nodes.find((n) => n.label === tech)
                              return (
                                <div key={tech} className="flex items-center gap-1">
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      selectedTech.includes(tech) ? "bg-primary/10" : ""
                                    } cursor-pointer`}
                                    onClick={() => toggleTechSelection(tech)}
                                  >
                                    {tech}
                                  </Badge>
                                  {techNode && (
                                    <TrendSparkline node={techNode} width={30} height={15} className="ml-1" />
                                  )}
                                </div>
                              )
                            })}
                          </div>
                          <div className="pt-2">
                            <Button variant="link" size="sm" className="p-0 h-auto">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Read full article
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="all" className="mt-0">
            {/* Same content structure as trending tab */}
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="flex">
                      <div className="w-1/4">
                        <Skeleton className="h-[150px] w-full" />
                      </div>
                      <div className="w-3/4 p-4 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <div className="flex gap-2 mt-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No news items match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech([])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        {item.image && (
                          <div className="w-full md:w-1/4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className={`w-full ${item.image ? "md:w-3/4" : ""} p-4 space-y-2`}>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {item.source}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                          </div>
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.summary}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.relatedTech.map((tech) => {
                              const techNode = nodes.find((n) => n.label === tech)
                              return (
                                <div key={tech} className="flex items-center gap-1">
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      selectedTech.includes(tech) ? "bg-primary/10" : ""
                                    } cursor-pointer`}
                                    onClick={() => toggleTechSelection(tech)}
                                  >
                                    {tech}
                                  </Badge>
                                  {techNode && (
                                    <TrendSparkline node={techNode} width={30} height={15} className="ml-1" />
                                  )}
                                </div>
                              )
                            })}
                          </div>
                          <div className="pt-2">
                            <Button variant="link" size="sm" className="p-0 h-auto">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Read full article
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="tutorials" className="mt-0">
            {/* Same content structure as trending tab */}
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="flex">
                      <div className="w-1/4">
                        <Skeleton className="h-[150px] w-full" />
                      </div>
                      <div className="w-3/4 p-4 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <div className="flex gap-2 mt-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No tutorials match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech([])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        {item.image && (
                          <div className="w-full md:w-1/4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className={`w-full ${item.image ? "md:w-3/4" : ""} p-4 space-y-2`}>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {item.source}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                          </div>
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.summary}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.relatedTech.map((tech) => {
                              const techNode = nodes.find((n) => n.label === tech)
                              return (
                                <div key={tech} className="flex items-center gap-1">
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      selectedTech.includes(tech) ? "bg-primary/10" : ""
                                    } cursor-pointer`}
                                    onClick={() => toggleTechSelection(tech)}
                                  >
                                    {tech}
                                  </Badge>
                                  {techNode && (
                                    <TrendSparkline node={techNode} width={30} height={15} className="ml-1" />
                                  )}
                                </div>
                              )
                            })}
                          </div>
                          <div className="pt-2">
                            <Button variant="link" size="sm" className="p-0 h-auto">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Read full tutorial
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <p className="text-xs text-muted-foreground">Data sourced from various technology news outlets and blogs</p>
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <Rss className="h-4 w-4" />
          <span>Subscribe to Updates</span>
        </Button>
      </CardFooter>
    </Card>
  )
}

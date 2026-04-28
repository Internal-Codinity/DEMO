"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Code2, MessageSquare, BookOpen, Award, TrendingUp, BarChart, Share2, RefreshCw } from "lucide-react"

export function ProfilePlatformCards() {
  // Mock platform data
  const platforms = [
    {
      id: "github",
      name: "GitHub",
      username: "devmaster",
      icon: <Github className="h-5 w-5" />,
      color: "bg-gray-800",
      textColor: "text-gray-800",
      borderColor: "border-gray-800",
      followers: 342,
      stats: [
        { label: "Repositories", value: 48 },
        { label: "Commits", value: 1247 },
        { label: "PRs", value: 156 },
        { label: "Stars", value: 892 },
      ],
      badges: [
        { label: "Arctic Code Vault", color: "bg-blue-100 text-blue-800" },
        { label: "Pro", color: "bg-purple-100 text-purple-800" },
      ],
      sparkline: [3, 5, 8, 12, 7, 10, 15, 18, 12, 14, 16, 20],
    },
    {
      id: "leetcode",
      name: "LeetCode",
      username: "devmaster",
      icon: <Code2 className="h-5 w-5" />,
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
      borderColor: "border-yellow-500",
      followers: 124,
      stats: [
        { label: "Problems Solved", value: 587 },
        { label: "Contest Rating", value: 1842 },
        { label: "Global Rank", value: "Top 5%" },
        { label: "Badges", value: 12 },
      ],
      badges: [{ label: "Knight", color: "bg-yellow-100 text-yellow-800" }],
      sparkline: [5, 8, 10, 12, 15, 18, 20, 22, 25, 28, 30, 35],
    },
    {
      id: "stackoverflow",
      name: "Stack Overflow",
      username: "devmaster",
      icon: <MessageSquare className="h-5 w-5" />,
      color: "bg-orange-500",
      textColor: "text-orange-700",
      borderColor: "border-orange-500",
      followers: 215,
      stats: [
        { label: "Reputation", value: 12453 },
        { label: "Answers", value: 156 },
        { label: "Questions", value: 42 },
        { label: "Reached", value: "~500K" },
      ],
      badges: [
        { label: "Gold", color: "bg-yellow-100 text-yellow-800", count: 3 },
        { label: "Silver", color: "bg-gray-100 text-gray-800", count: 12 },
      ],
      sparkline: [10, 15, 18, 20, 25, 30, 35, 40, 45, 50, 55, 60],
    },
    {
      id: "hashnode",
      name: "Hashnode",
      username: "devmaster",
      icon: <BookOpen className="h-5 w-5" />,
      color: "bg-blue-600",
      textColor: "text-blue-700",
      borderColor: "border-blue-600",
      followers: 578,
      stats: [
        { label: "Articles", value: 32 },
        { label: "Views", value: "45.2K" },
        { label: "Reactions", value: 1247 },
        { label: "Comments", value: 342 },
      ],
      badges: [{ label: "Featured", color: "bg-blue-100 text-blue-800" }],
      sparkline: [8, 12, 15, 20, 25, 30, 28, 35, 40, 45, 50, 55],
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      username: "devmaster",
      icon: <Award className="h-5 w-5" />,
      color: "bg-blue-700",
      textColor: "text-blue-700",
      borderColor: "border-blue-700",
      followers: 1247,
      stats: [
        { label: "Connections", value: "1.2K" },
        { label: "Posts", value: 87 },
        { label: "Endorsements", value: 156 },
        { label: "Profile Views", value: "2.5K" },
      ],
      badges: [{ label: "Premium", color: "bg-yellow-100 text-yellow-800" }],
      sparkline: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70],
    },
    {
      id: "producthunt",
      name: "Product Hunt",
      username: "devmaster",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-red-500",
      textColor: "text-red-700",
      borderColor: "border-red-500",
      followers: 342,
      stats: [
        { label: "Products", value: 8 },
        { label: "Upvotes", value: 1247 },
        { label: "Reviews", value: 156 },
        { label: "Collections", value: 12 },
      ],
      badges: [{ label: "Maker", color: "bg-red-100 text-red-800" }],
      sparkline: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
    },
  ]

  // Function to render sparkline
  const renderSparkline = (data, color) => {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min

    const points = data
      .map((value, index) => {
        const x = (index / (data.length - 1)) * 100
        const y = 100 - ((value - min) / range) * 100
        return `${x},${y}`
      })
      .join(" ")

    return (
      <svg className="w-full h-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-gray-100">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl font-bold">Platform Cards</CardTitle>
            <Button variant="outline" size="sm" className="gap-1">
              <RefreshCw className="h-4 w-4" /> Sync All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="coding">Coding</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {platforms.map((platform, index) => (
                  <motion.div
                    key={platform.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <Card
                      className={`border border-${platform.borderColor}/20 hover:border-${platform.borderColor}/50 transition-all duration-300 overflow-hidden group`}
                    >
                      <div className={`h-1 w-full ${platform.color}`}></div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`${platform.color} p-1.5 rounded-md text-white`}>{platform.icon}</div>
                            <div>
                              <h3 className="font-medium">{platform.name}</h3>
                              <p className="text-xs text-gray-500">@{platform.username}</p>
                            </div>
                          </div>
                          <div className="flex items-center text-xs">
                            <BarChart className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="text-gray-500">{platform.followers} followers</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {platform.stats.map((stat, i) => (
                            <div key={i} className="text-center p-1 bg-gray-50 rounded-md">
                              <p className={`text-sm font-semibold ${platform.textColor}`}>{stat.value}</p>
                              <p className="text-xs text-gray-500">{stat.label}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {platform.badges.map((badge, i) => (
                            <Badge key={i} variant="secondary" className={`text-xs ${badge.color}`}>
                              {badge.label} {badge.count && `(${badge.count})`}
                            </Badge>
                          ))}
                        </div>

                        <div className="sparkline-container">{renderSparkline(platform.sparkline, platform.color)}</div>

                        <div className="flex justify-between mt-2">
                          <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                            <Share2 className="h-3 w-3 mr-1" /> Share
                          </Button>
                          <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                            <RefreshCw className="h-3 w-3 mr-1" /> Sync
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="coding" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {platforms
                  .filter((p) => ["github", "leetcode", "stackoverflow"].includes(p.id))
                  .map((platform, index) => (
                    <motion.div
                      key={platform.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <Card
                        className={`border border-${platform.borderColor}/20 hover:border-${platform.borderColor}/50 transition-all duration-300 overflow-hidden`}
                      >
                        <div className={`h-1 w-full ${platform.color}`}></div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <div className={`${platform.color} p-1.5 rounded-md text-white`}>{platform.icon}</div>
                              <div>
                                <h3 className="font-medium">{platform.name}</h3>
                                <p className="text-xs text-gray-500">@{platform.username}</p>
                              </div>
                            </div>
                            <div className="flex items-center text-xs">
                              <BarChart className="h-3 w-3 mr-1 text-gray-400" />
                              <span className="text-gray-500">{platform.followers} followers</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mb-3">
                            {platform.stats.map((stat, i) => (
                              <div key={i} className="text-center p-1 bg-gray-50 rounded-md">
                                <p className={`text-sm font-semibold ${platform.textColor}`}>{stat.value}</p>
                                <p className="text-xs text-gray-500">{stat.label}</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {platform.badges.map((badge, i) => (
                              <Badge key={i} variant="secondary" className={`text-xs ${badge.color}`}>
                                {badge.label} {badge.count && `(${badge.count})`}
                              </Badge>
                            ))}
                          </div>

                          <div className="sparkline-container">
                            {renderSparkline(platform.sparkline, platform.color)}
                          </div>

                          <div className="flex justify-between mt-2">
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              View
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <Share2 className="h-3 w-3 mr-1" /> Share
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <RefreshCw className="h-3 w-3 mr-1" /> Sync
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="social" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {platforms
                  .filter((p) => ["linkedin", "producthunt"].includes(p.id))
                  .map((platform, index) => (
                    <motion.div
                      key={platform.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <Card
                        className={`border border-${platform.borderColor}/20 hover:border-${platform.borderColor}/50 transition-all duration-300 overflow-hidden`}
                      >
                        <div className={`h-1 w-full ${platform.color}`}></div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <div className={`${platform.color} p-1.5 rounded-md text-white`}>{platform.icon}</div>
                              <div>
                                <h3 className="font-medium">{platform.name}</h3>
                                <p className="text-xs text-gray-500">@{platform.username}</p>
                              </div>
                            </div>
                            <div className="flex items-center text-xs">
                              <BarChart className="h-3 w-3 mr-1 text-gray-400" />
                              <span className="text-gray-500">{platform.followers} followers</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mb-3">
                            {platform.stats.map((stat, i) => (
                              <div key={i} className="text-center p-1 bg-gray-50 rounded-md">
                                <p className={`text-sm font-semibold ${platform.textColor}`}>{stat.value}</p>
                                <p className="text-xs text-gray-500">{stat.label}</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {platform.badges.map((badge, i) => (
                              <Badge key={i} variant="secondary" className={`text-xs ${badge.color}`}>
                                {badge.label} {badge.count && `(${badge.count})`}
                              </Badge>
                            ))}
                          </div>

                          <div className="sparkline-container">
                            {renderSparkline(platform.sparkline, platform.color)}
                          </div>

                          <div className="flex justify-between mt-2">
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              View
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <Share2 className="h-3 w-3 mr-1" /> Share
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <RefreshCw className="h-3 w-3 mr-1" /> Sync
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="content" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {platforms
                  .filter((p) => ["hashnode"].includes(p.id))
                  .map((platform, index) => (
                    <motion.div
                      key={platform.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <Card
                        className={`border border-${platform.borderColor}/20 hover:border-${platform.borderColor}/50 transition-all duration-300 overflow-hidden`}
                      >
                        <div className={`h-1 w-full ${platform.color}`}></div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <div className={`${platform.color} p-1.5 rounded-md text-white`}>{platform.icon}</div>
                              <div>
                                <h3 className="font-medium">{platform.name}</h3>
                                <p className="text-xs text-gray-500">@{platform.username}</p>
                              </div>
                            </div>
                            <div className="flex items-center text-xs">
                              <BarChart className="h-3 w-3 mr-1 text-gray-400" />
                              <span className="text-gray-500">{platform.followers} followers</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mb-3">
                            {platform.stats.map((stat, i) => (
                              <div key={i} className="text-center p-1 bg-gray-50 rounded-md">
                                <p className={`text-sm font-semibold ${platform.textColor}`}>{stat.value}</p>
                                <p className="text-xs text-gray-500">{stat.label}</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {platform.badges.map((badge, i) => (
                              <Badge key={i} variant="secondary" className={`text-xs ${badge.color}`}>
                                {badge.label} {badge.count && `(${badge.count})`}
                              </Badge>
                            ))}
                          </div>

                          <div className="sparkline-container">
                            {renderSparkline(platform.sparkline, platform.color)}
                          </div>

                          <div className="flex justify-between mt-2">
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              View
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <Share2 className="h-3 w-3 mr-1" /> Share
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs px-2 py-1 h-auto">
                              <RefreshCw className="h-3 w-3 mr-1" /> Sync
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  )
}

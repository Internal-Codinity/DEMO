"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Github, Code, BookOpen, Award, TrendingUp, Info } from "lucide-react"

export function ProfileHero() {
  const [showScoreBreakdown, setShowScoreBreakdown] = useState(false)

  // Mock data
  const developerScore = 92
  const developerRank = "Top 3% of full-stack developers globally"

  const techStack = [
    { name: "JavaScript", size: "text-2xl font-bold", count: 156 },
    { name: "React", size: "text-xl font-semibold", count: 89 },
    { name: "Python", size: "text-xl font-semibold", count: 78 },
    { name: "TypeScript", size: "text-lg font-medium", count: 67 },
    { name: "Next.js", size: "text-lg font-medium", count: 54 },
    { name: "Node.js", size: "text-base", count: 43 },
    { name: "GraphQL", size: "text-base", count: 32 },
    { name: "AWS", size: "text-base", count: 28 },
    { name: "Docker", size: "text-sm", count: 21 },
    { name: "Kubernetes", size: "text-sm", count: 18 },
    { name: "MongoDB", size: "text-sm", count: 15 },
    { name: "PostgreSQL", size: "text-sm", count: 12 },
  ]

  const activityTimeline = [
    {
      platform: "LeetCode",
      icon: <Code className="h-4 w-4" />,
      color: "bg-yellow-500",
      action: "Solved Medium Problem: 'Valid Sudoku'",
      time: "2 hours ago",
    },
    {
      platform: "GitHub",
      icon: <Github className="h-4 w-4" />,
      color: "bg-gray-800",
      action: "Pushed 5 commits to 'next-portfolio'",
      time: "Yesterday",
    },
    {
      platform: "Hashnode",
      icon: <BookOpen className="h-4 w-4" />,
      color: "bg-blue-600",
      action: "Published blog: 'React Server Components'",
      time: "2 days ago",
    },
    {
      platform: "Stack Overflow",
      icon: <Award className="h-4 w-4" />,
      color: "bg-orange-500",
      action: "Answered 2 questions on React hooks",
      time: "3 days ago",
    },
    {
      platform: "ProductHunt",
      icon: <TrendingUp className="h-4 w-4" />,
      color: "bg-red-500",
      action: "Launched 'DevSync' product",
      time: "1 week ago",
    },
  ]

  const scoreBreakdown = [
    { platform: "GitHub", score: 28, color: "bg-gray-800" },
    { platform: "LeetCode", score: 22, color: "bg-yellow-500" },
    { platform: "Blogs", score: 18, color: "bg-blue-600" },
    { platform: "Stack Overflow", score: 14, color: "bg-orange-500" },
    { platform: "Product Launches", score: 10, color: "bg-red-500" },
  ]

  return (
    <div className="hero-panel">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Unified Developer Score / Rank */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="col-span-1"
        >
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-blue-50 shadow-md hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <h3 className="text-lg font-medium text-gray-700 mb-2">Developer Score</h3>

                <div className="relative">
                  <div className="score-ring w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600 p-1">
                    <div className="bg-white rounded-full w-full h-full flex items-center justify-center">
                      <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-purple-600 to-blue-700">
                        {developerScore}
                      </span>
                    </div>
                  </div>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          className="absolute -right-2 -top-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
                          onClick={() => setShowScoreBreakdown(!showScoreBreakdown)}
                        >
                          <Info className="h-4 w-4 text-gray-500" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>View score breakdown</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <p className="text-sm text-gray-600 mt-3">{developerRank}</p>

                {showScoreBreakdown && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 w-full"
                  >
                    <h4 className="text-sm font-medium mb-2">Score Breakdown</h4>
                    <div className="space-y-2">
                      {scoreBreakdown.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full ${item.color} mr-2`}></div>
                            <span className="text-xs">{item.platform}</span>
                          </div>
                          <span className="text-xs font-medium">{item.score}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Dynamic Tech Stack Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="col-span-1"
        >
          <Card className="h-full border-0 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4 text-center">Tech Stack</h3>
              <div className="tech-cloud flex flex-wrap justify-center gap-2">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                  >
                    <Badge
                      variant="outline"
                      className={`${tech.size} py-1 px-3 rounded-full cursor-pointer hover:bg-blue-100 transition-colors duration-200 border-blue-200`}
                    >
                      {tech.name}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Cross-Platform Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-1"
        >
          <Card className="h-full border-0 bg-gradient-to-br from-cyan-50 to-green-50 shadow-md hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4 text-center">Recent Activity</h3>
              <ScrollArea className="h-[180px] w-full rounded-md">
                <div className="space-y-3 pr-4">
                  {activityTimeline.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                      className="flex items-start space-x-3 group"
                    >
                      <div
                        className={`${activity.color} p-1.5 rounded-full mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}
                      >
                        {activity.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <ScrollBar orientation="vertical" />
              </ScrollArea>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

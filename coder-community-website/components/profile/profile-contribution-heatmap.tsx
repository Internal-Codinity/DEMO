"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ProfileContributionHeatmap() {
  const [year, setYear] = useState("2025")

  // Generate mock data for the heatmap
  const generateHeatmapData = () => {
    const data = []
    const now = new Date()
    const currentYear = Number.parseInt(year)

    // Create 53 weeks (columns)
    for (let week = 0; week < 53; week++) {
      // Create 7 days (rows)
      for (let day = 0; day < 7; day++) {
        const date = new Date(currentYear, 0, week * 7 + day + 1)
        if (date > now) continue

        // Random contribution count (more likely to be 0-2, occasionally higher)
        const rand = Math.random()
        let count = 0

        if (rand > 0.6) count = Math.floor(Math.random() * 3) + 1
        if (rand > 0.85) count = Math.floor(Math.random() * 5) + 3
        if (rand > 0.95) count = Math.floor(Math.random() * 10) + 8

        data.push({
          date: date.toISOString().split("T")[0],
          count,
          week,
          day,
        })
      }
    }

    return data
  }

  const heatmapData = generateHeatmapData()

  // Get color based on contribution count
  const getColor = (count) => {
    if (count === 0) return "bg-gray-100"
    if (count <= 2) return "bg-green-100"
    if (count <= 5) return "bg-green-300"
    if (count <= 10) return "bg-green-500"
    return "bg-green-700"
  }

  // Get platform color
  const getPlatformColor = (platform) => {
    switch (platform) {
      case "GitHub":
        return "bg-gray-800"
      case "LeetCode":
        return "bg-yellow-500"
      case "Blog":
        return "bg-blue-600"
      case "Stack Overflow":
        return "bg-orange-500"
      case "Product Hunt":
        return "bg-red-500"
      default:
        return "bg-purple-500"
    }
  }

  // Mock contribution breakdown
  const contributionBreakdown = [
    { platform: "GitHub", count: 1247 },
    { platform: "LeetCode", count: 587 },
    { platform: "Blog", count: 42 },
    { platform: "Stack Overflow", count: 156 },
    { platform: "Product Hunt", count: 8 },
  ]

  // Days of the week for labels
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  // Months for labels
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-gray-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xl font-bold">Contribution Heatmap</CardTitle>
          <Select value={year} onValueChange={setYear}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Platforms</TabsTrigger>
              <TabsTrigger value="github">GitHub</TabsTrigger>
              <TabsTrigger value="leetcode">LeetCode</TabsTrigger>
              <TabsTrigger value="blog">Blog</TabsTrigger>
              <TabsTrigger value="stackoverflow">Stack Overflow</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="flex flex-col">
                {/* Month labels */}
                <div className="flex text-xs text-gray-500 ml-10">
                  {months.map((month, i) => (
                    <div key={i} className="flex-1 text-center">
                      {month}
                    </div>
                  ))}
                </div>

                {/* Heatmap grid */}
                <div className="flex">
                  {/* Day labels */}
                  <div className="flex flex-col mr-2 text-xs text-gray-500 justify-around h-[120px]">
                    {days.map((day, i) => (
                      <div key={i} className="h-[14px] flex items-center">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Heatmap cells */}
                  <div className="flex-1 overflow-x-auto">
                    <div className="flex h-[120px]">
                      {Array.from({ length: 53 }).map((_, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col">
                          {Array.from({ length: 7 }).map((_, dayIndex) => {
                            const cell = heatmapData.find((d) => d.week === weekIndex && d.day === dayIndex)
                            return (
                              <div
                                key={dayIndex}
                                className={`w-[14px] h-[14px] m-[2px] rounded-sm ${cell ? getColor(cell.count) : "bg-gray-100"} hover:scale-150 transition-transform duration-200 cursor-pointer`}
                                title={cell ? `${cell.date}: ${cell.count} contributions` : "No contributions"}
                              />
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex justify-end items-center mt-4 text-xs text-gray-600">
                  <span className="mr-2">Less</span>
                  <div className="w-[14px] h-[14px] bg-gray-100 rounded-sm mx-[2px]"></div>
                  <div className="w-[14px] h-[14px] bg-green-100 rounded-sm mx-[2px]"></div>
                  <div className="w-[14px] h-[14px] bg-green-300 rounded-sm mx-[2px]"></div>
                  <div className="w-[14px] h-[14px] bg-green-500 rounded-sm mx-[2px]"></div>
                  <div className="w-[14px] h-[14px] bg-green-700 rounded-sm mx-[2px]"></div>
                  <span className="ml-2">More</span>
                </div>

                {/* Contribution breakdown */}
                <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
                  {contributionBreakdown.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className="flex items-center space-x-2"
                    >
                      <div className={`w-3 h-3 rounded-full ${getPlatformColor(item.platform)}`}></div>
                      <div>
                        <p className="text-sm font-medium">{item.platform}</p>
                        <p className="text-xs text-gray-500">{item.count.toLocaleString()} contributions</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="github" className="mt-0">
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                GitHub contributions heatmap would be displayed here
              </div>
            </TabsContent>

            <TabsContent value="leetcode" className="mt-0">
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                LeetCode contributions heatmap would be displayed here
              </div>
            </TabsContent>

            <TabsContent value="blog" className="mt-0">
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                Blog contributions heatmap would be displayed here
              </div>
            </TabsContent>

            <TabsContent value="stackoverflow" className="mt-0">
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                Stack Overflow contributions heatmap would be displayed here
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  )
}

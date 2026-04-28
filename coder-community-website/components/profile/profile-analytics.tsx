"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ProfileAnalytics() {
  const [timeRange, setTimeRange] = useState("6m")

  // Mock data for skills vs platform matrix
  const skillsMatrix = [
    { skill: "JavaScript", github: true, leetcode: false, stackoverflow: true, hashnode: true },
    { skill: "React", github: true, leetcode: false, stackoverflow: true, hashnode: true },
    { skill: "Python", github: true, leetcode: true, stackoverflow: true, hashnode: false },
    { skill: "TypeScript", github: true, leetcode: false, stackoverflow: false, hashnode: true },
    { skill: "Node.js", github: true, leetcode: false, stackoverflow: true, hashnode: true },
    { skill: "GraphQL", github: true, leetcode: false, stackoverflow: false, hashnode: true },
    { skill: "AWS", github: true, leetcode: false, stackoverflow: true, hashnode: false },
    { skill: "Docker", github: true, leetcode: false, stackoverflow: false, hashnode: false },
    { skill: "Algorithms", github: false, leetcode: true, stackoverflow: true, hashnode: false },
    { skill: "System Design", github: false, leetcode: true, stackoverflow: true, hashnode: true },
  ]

  // Mock data for activity pie chart
  const activityPieData = [
    { platform: "GitHub", percentage: 30, color: "#333" },
    { platform: "LeetCode", percentage: 25, color: "#FFA116" },
    { platform: "Stack Overflow", percentage: 15, color: "#F48024" },
    { platform: "Hashnode", percentage: 10, color: "#2962FF" },
    { platform: "LinkedIn", percentage: 10, color: "#0A66C2" },
    { platform: "Product Hunt", percentage: 5, color: "#DA552F" },
    { platform: "Other", percentage: 5, color: "#6E6E6E" },
  ]

  // Mock data for growth trend line chart
  const growthTrendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "GitHub",
        data: [50, 60, 65, 70, 75, 90, 100, 110, 120, 130, 140, 150],
        color: "#333",
      },
      {
        label: "LeetCode",
        data: [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
        color: "#FFA116",
      },
      {
        label: "Stack Overflow",
        data: [10, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38],
        color: "#F48024",
      },
      {
        label: "Hashnode",
        data: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
        color: "#2962FF",
      },
    ],
  }

  // Function to render pie chart
  const renderPieChart = () => {
    let cumulativePercentage = 0

    return (
      <div className="relative w-64 h-64 mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {activityPieData.map((segment, index) => {
            const startAngle = cumulativePercentage * 3.6 // 3.6 degrees per percentage point
            cumulativePercentage += segment.percentage
            const endAngle = cumulativePercentage * 3.6

            // Convert angles to radians and calculate path
            const startRad = ((startAngle - 90) * Math.PI) / 180
            const endRad = ((endAngle - 90) * Math.PI) / 180

            const x1 = 50 + 40 * Math.cos(startRad)
            const y1 = 50 + 40 * Math.sin(startRad)
            const x2 = 50 + 40 * Math.cos(endRad)
            const y2 = 50 + 40 * Math.sin(endRad)

            const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0

            const pathData = [`M 50 50`, `L ${x1} ${y1}`, `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`, `Z`].join(" ")

            return (
              <path
                key={index}
                d={pathData}
                fill={segment.color}
                stroke="white"
                strokeWidth="1"
                className="hover:opacity-80 transition-opacity cursor-pointer"
              >
                <title>
                  {segment.platform}: {segment.percentage}%
                </title>
              </path>
            )
          })}
          <circle cx="50" cy="50" r="25" fill="white" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold">{activityPieData[0].percentage}%</div>
            <div className="text-sm text-gray-500">{activityPieData[0].platform}</div>
          </div>
        </div>
      </div>
    )
  }

  // Function to render line chart
  const renderLineChart = () => {
    const maxValue = Math.max(...growthTrendData.datasets.flatMap((dataset) => dataset.data))
    const chartHeight = 200
    const chartWidth = 600
    const padding = 40

    return (
      <div className="w-full overflow-x-auto">
        <svg width={chartWidth} height={chartHeight + padding} className="mx-auto">
          {/* X and Y axes */}
          <line
            x1={padding}
            y1={chartHeight}
            x2={chartWidth - padding}
            y2={chartHeight}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <line x1={padding} y1={padding} x2={padding} y2={chartHeight} stroke="#e2e8f0" strokeWidth="1" />

          {/* X-axis labels */}
          {growthTrendData.labels.map((label, index) => {
            const x = padding + (index * (chartWidth - 2 * padding)) / (growthTrendData.labels.length - 1)
            return (
              <text key={index} x={x} y={chartHeight + 20} textAnchor="middle" fontSize="10" fill="#64748b">
                {label}
              </text>
            )
          })}

          {/* Y-axis labels */}
          {[0, maxValue / 2, maxValue].map((value, index) => {
            const y = chartHeight - (value / maxValue) * (chartHeight - padding) - padding / 2
            return (
              <text key={index} x={padding - 10} y={y + 5} textAnchor="end" fontSize="10" fill="#64748b">
                {Math.round(value)}
              </text>
            )
          })}

          {/* Dataset lines */}
          {growthTrendData.datasets.map((dataset, datasetIndex) => {
            const points = dataset.data
              .map((value, index) => {
                const x = padding + (index * (chartWidth - 2 * padding)) / (dataset.data.length - 1)
                const y = chartHeight - (value / maxValue) * (chartHeight - padding) - padding / 2
                return `${x},${y}`
              })
              .join(" ")

            return (
              <g key={datasetIndex}>
                <polyline
                  points={points}
                  fill="none"
                  stroke={dataset.color}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {dataset.data.map((value, index) => {
                  const x = padding + (index * (chartWidth - 2 * padding)) / (dataset.data.length - 1)
                  const y = chartHeight - (value / maxValue) * (chartHeight - padding) - padding / 2

                  return (
                    <circle
                      key={index}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="white"
                      stroke={dataset.color}
                      strokeWidth="2"
                      className="hover:r-6 transition-all duration-200"
                    >
                      <title>
                        {dataset.label}: {value}
                      </title>
                    </circle>
                  )
                })}
              </g>
            )
          })}

          {/* Legend */}
          <g transform={`translate(${padding}, ${chartHeight + 30})`}>
            {growthTrendData.datasets.map((dataset, index) => (
              <g key={index} transform={`translate(${index * 100}, 0)`}>
                <line x1="0" y1="0" x2="15" y2="0" stroke={dataset.color} strokeWidth="2" />
                <text x="20" y="5" fontSize="10" fill="#64748b">
                  {dataset.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-50 to-gray-100">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl font-bold">Analytics & Charts</CardTitle>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1m">1 Month</SelectItem>
                <SelectItem value="3m">3 Months</SelectItem>
                <SelectItem value="6m">6 Months</SelectItem>
                <SelectItem value="1y">1 Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="skills">
            <TabsList className="mb-4">
              <TabsTrigger value="skills">Skills Matrix</TabsTrigger>
              <TabsTrigger value="activity">Activity Distribution</TabsTrigger>
              <TabsTrigger value="growth">Growth Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="skills" className="mt-0">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left p-2 bg-gray-100 border">Skill</th>
                      <th className="text-center p-2 bg-gray-100 border">GitHub</th>
                      <th className="text-center p-2 bg-gray-100 border">LeetCode</th>
                      <th className="text-center p-2 bg-gray-100 border">Stack Overflow</th>
                      <th className="text-center p-2 bg-gray-100 border">Hashnode</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skillsMatrix.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="p-2 border font-medium">{row.skill}</td>
                        <td className="text-center p-2 border">
                          {row.github ? (
                            <span className="inline-block w-4 h-4 bg-green-500 rounded-full"></span>
                          ) : (
                            <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span>
                          )}
                        </td>
                        <td className="text-center p-2 border">
                          {row.leetcode ? (
                            <span className="inline-block w-4 h-4 bg-green-500 rounded-full"></span>
                          ) : (
                            <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span>
                          )}
                        </td>
                        <td className="text-center p-2 border">
                          {row.stackoverflow ? (
                            <span className="inline-block w-4 h-4 bg-green-500 rounded-full"></span>
                          ) : (
                            <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span>
                          )}
                        </td>
                        <td className="text-center p-2 border">
                          {row.hashnode ? (
                            <span className="inline-block w-4 h-4 bg-green-500 rounded-full"></span>
                          ) : (
                            <span className="inline-block w-4 h-4 bg-gray-200 rounded-full"></span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 text-sm text-gray-500 text-center">
                This matrix shows where each skill is being showcased across platforms
              </div>
            </TabsContent>

            <TabsContent value="activity" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>{renderPieChart()}</div>

                <div className="flex flex-col justify-center">
                  <h3 className="text-lg font-medium mb-4">Platform Activity Distribution</h3>

                  <div className="space-y-3">
                    {activityPieData.map((segment, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: segment.color }}></div>
                          <span>{segment.platform}</span>
                        </div>
                        <span className="font-medium">{segment.percentage}%</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 text-sm text-gray-500">
                    This chart shows how your development time is distributed across different platforms
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="growth" className="mt-0">
              <div>
                {renderLineChart()}

                <div className="mt-6 text-sm text-gray-500 text-center">
                  This chart shows your activity growth trends across platforms over time
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  )
}

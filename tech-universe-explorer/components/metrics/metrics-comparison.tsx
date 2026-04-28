"use client"

import { useState } from "react"
import { BarChart } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendSparkline } from "@/components/advanced-visualizations/trend-sparkline"
import type { Node } from "@/lib/types"

interface MetricsComparisonProps {
  nodes: Node[]
}

export function MetricsComparison({ nodes }: MetricsComparisonProps) {
  const [selectedMetric, setSelectedMetric] = useState<string>("salary")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  // Define available metrics
  const metrics = [
    {
      id: "salary",
      label: "Average Salary",
      unit: "$",
      accessor: (node: Node) => node.attributes?.avg_salary_usd || 0,
    },
    {
      id: "demand",
      label: "Job Demand",
      unit: "",
      accessor: (node: Node) => node.attributes?.job_demand_index || 0,
    },
    {
      id: "trend",
      label: "Trend Score",
      unit: "",
      accessor: (node: Node) => node.attributes?.trend_score || 0,
    },
    {
      id: "learning",
      label: "Learning Curve",
      unit: "",
      accessor: (node: Node) => node.attributes?.learning_curve || 0,
    },
    {
      id: "maturity",
      label: "Maturity Index",
      unit: "",
      accessor: (node: Node) => node.attributes?.maturity_index || 0,
    },
    {
      id: "community",
      label: "Community Size",
      unit: "",
      accessor: (node: Node) => node.attributes?.community_size || 0,
    },
    {
      id: "stars",
      label: "GitHub Stars",
      unit: "",
      accessor: (node: Node) => node.attributes?.github_stars || 0,
    },
  ]

  // Get available categories
  const categories = ["all", ...Array.from(new Set(nodes.map((node) => node.type)))]

  // Filter and sort nodes
  const filteredNodes = nodes
    .filter((node) => {
      // Filter by category
      if (selectedCategory !== "all" && node.type !== selectedCategory) {
        return false
      }

      // Ensure the node has the selected metric
      const metric = metrics.find((m) => m.id === selectedMetric)
      if (!metric) return false

      return metric.accessor(node) > 0
    })
    .sort((a, b) => {
      const metric = metrics.find((m) => m.id === selectedMetric)
      if (!metric) return 0

      const valueA = metric.accessor(a)
      const valueB = metric.accessor(b)

      return sortOrder === "asc" ? valueA - valueB : valueB - valueA
    })
    .slice(0, 15) // Limit to top 15 for readability

  // Get selected metric details
  const selectedMetricObj = metrics.find((m) => m.id === selectedMetric)

  // Prepare chart data
  const chartData = {
    labels: filteredNodes.map((node) => node.label),
    datasets: [
      {
        label: selectedMetricObj?.label || "",
        data: filteredNodes.map((node) => {
          const value = selectedMetricObj?.accessor(node) || 0
          return value
        }),
        backgroundColor: filteredNodes.map((node) => {
          // Color based on node type
          switch (node.type) {
            case "language":
              return "rgba(6, 182, 212, 0.7)" // cyan
            case "framework":
              return "rgba(99, 102, 241, 0.7)" // indigo
            case "tool":
              return "rgba(14, 165, 233, 0.7)" // sky
            case "tech":
              return "rgba(59, 130, 246, 0.7)" // blue
            default:
              return "rgba(139, 92, 246, 0.7)" // violet
          }
        }),
        borderColor: filteredNodes.map((node) => {
          // Darker border based on node type
          switch (node.type) {
            case "language":
              return "rgb(8, 145, 178)" // darker cyan
            case "framework":
              return "rgb(79, 70, 229)" // darker indigo
            case "tool":
              return "rgb(2, 132, 199)" // darker sky
            case "tech":
              return "rgb(37, 99, 235)" // darker blue
            default:
              return "rgb(124, 58, 237)" // darker violet
          }
        }),
        borderWidth: 1,
      },
    ],
  }

  // Format value based on metric
  const formatValue = (value: number) => {
    if (selectedMetricObj?.id === "salary") {
      return `$${value.toLocaleString()}`
    } else if (selectedMetricObj?.id === "stars") {
      return value.toLocaleString()
    } else {
      return value.toFixed(1)
    }
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Technology Metrics Comparison</CardTitle>
          <div className="flex gap-2">
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select metric" />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.id} value={metric.id}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as "asc" | "desc")}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Sort order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Highest First</SelectItem>
                <SelectItem value="asc">Lowest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <CardDescription>
          Compare {selectedMetricObj?.label.toLowerCase()} across different technologies
          {selectedCategory !== "all" ? ` in the ${selectedCategory} category` : ""}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chart" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="chart">Chart View</TabsTrigger>
            <TabsTrigger value="table">Table View</TabsTrigger>
          </TabsList>

          <TabsContent value="chart" className="w-full">
            <div className="h-[400px] w-full">
              <BarChart
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  indexAxis: "y",
                  scales: {
                    x: {
                      beginAtZero: true,
                      grid: {
                        color: "rgba(148, 163, 184, 0.1)",
                      },
                      ticks: {
                        color: "#94a3b8",
                        callback: (value) => {
                          if (selectedMetricObj?.id === "salary") {
                            return `$${Number(value).toLocaleString()}`
                          } else if (selectedMetricObj?.id === "stars" && Number(value) >= 1000) {
                            return `${(Number(value) / 1000).toFixed(0)}k`
                          }
                          return value
                        },
                      },
                    },
                    y: {
                      grid: {
                        display: false,
                      },
                      ticks: {
                        color: "#94a3b8",
                      },
                    },
                  },
                  plugins: {
                    legend: {
                      display: false,
                    },
                    tooltip: {
                      callbacks: {
                        label: (context) => {
                          let label = context.dataset.label || ""
                          if (label) {
                            label += ": "
                          }
                          if (context.parsed.x !== null) {
                            if (selectedMetricObj?.id === "salary") {
                              label += `$${context.parsed.x.toLocaleString()}`
                            } else if (selectedMetricObj?.id === "stars") {
                              label += context.parsed.x.toLocaleString()
                            } else {
                              label += context.parsed.x.toFixed(1)
                            }
                          }
                          return label
                        },
                      },
                    },
                  },
                }}
              />
            </div>
          </TabsContent>

          <TabsContent value="table">
            <div className="rounded-md border">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="p-2 text-left font-medium">Rank</th>
                    <th className="p-2 text-left font-medium">Technology</th>
                    <th className="p-2 text-left font-medium">Type</th>
                    <th className="p-2 text-left font-medium">{selectedMetricObj?.label}</th>
                    <th className="p-2 text-left font-medium">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNodes.map((node, index) => (
                    <tr key={node.id} className="border-b">
                      <td className="p-2 text-center">{index + 1}</td>
                      <td className="p-2">
                        <div className="font-medium">{node.label}</div>
                        {node.description && (
                          <div className="text-xs text-muted-foreground">
                            {node.description.substring(0, 60)}
                            {node.description.length > 60 ? "..." : ""}
                          </div>
                        )}
                      </td>
                      <td className="p-2">
                        <Badge
                          variant="outline"
                          className={`
                            ${node.type === "language" ? "border-cyan-500 text-cyan-500" : ""}
                            ${node.type === "framework" ? "border-indigo-500 text-indigo-500" : ""}
                            ${node.type === "tool" ? "border-sky-500 text-sky-500" : ""}
                            ${node.type === "tech" ? "border-blue-500 text-blue-500" : ""}
                            ${
                              !["language", "framework", "tool", "tech"].includes(node.type)
                                ? "border-violet-500 text-violet-500"
                                : ""
                            }
                          `}
                        >
                          {node.type}
                        </Badge>
                      </td>
                      <td className="p-2 font-mono">{formatValue(selectedMetricObj?.accessor(node) || 0)}</td>
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <TrendSparkline node={node} width={60} height={20} />
                          <span
                            className={`text-xs ${
                              (node.attributes?.trend_score || 50) > 60
                                ? "text-green-500"
                                : (node.attributes?.trend_score || 50) < 40
                                  ? "text-red-500"
                                  : "text-yellow-500"
                            }`}
                          >
                            {node.attributes?.trend_score || 50}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

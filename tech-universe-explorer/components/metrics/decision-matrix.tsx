"use client"

import { useState } from "react"
import { ScatterChart } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { TrendSparkline } from "@/components/advanced-visualizations/trend-sparkline"
import type { Node } from "@/lib/types"
import * as d3 from "d3"

interface DecisionMatrixProps {
  nodes: Node[]
}

export function DecisionMatrix({ nodes }: DecisionMatrixProps) {
  const [xMetric, setXMetric] = useState<string>("demand")
  const [yMetric, setYMetric] = useState<string>("salary")
  const [sizeMetric, setSizeMetric] = useState<string>("trend")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [minThreshold, setMinThreshold] = useState<number>(0)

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

  // Get selected metric details
  const xMetricObj = metrics.find((m) => m.id === xMetric)
  const yMetricObj = metrics.find((m) => m.id === yMetric)
  const sizeMetricObj = metrics.find((m) => m.id === sizeMetric)

  // Filter nodes
  const filteredNodes = nodes
    .filter((node) => {
      // Filter by category
      if (selectedCategory !== "all" && node.type !== selectedCategory) {
        return false
      }

      // Ensure the node has all selected metrics
      if (!xMetricObj || !yMetricObj || !sizeMetricObj) return false

      const xValue = xMetricObj.accessor(node)
      const yValue = yMetricObj.accessor(node)
      const sizeValue = sizeMetricObj.accessor(node)

      return xValue > 0 && yValue > 0 && sizeValue >= minThreshold
    })
    .slice(0, 30) // Limit to 30 nodes for readability

  // Prepare chart data
  const chartData = {
    datasets: [
      {
        label: "Technologies",
        data: filteredNodes.map((node) => ({
          x: xMetricObj?.accessor(node) || 0,
          y: yMetricObj?.accessor(node) || 0,
          r: ((sizeMetricObj?.accessor(node) || 0) / 100) * 15 + 5, // Scale radius
          node: node,
        })),
        backgroundColor: filteredNodes.map((node) => {
          // Color based on node type with transparency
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
  const formatValue = (value: number, metricId: string) => {
    if (metricId === "salary") {
      return `$${value.toLocaleString()}`
    } else if (metricId === "stars") {
      return value.toLocaleString()
    } else {
      return value.toFixed(1)
    }
  }

  // Calculate quadrant descriptions
  const quadrantDescriptions = {
    q1: `High ${yMetricObj?.label} / High ${xMetricObj?.label}`,
    q2: `High ${yMetricObj?.label} / Low ${xMetricObj?.label}`,
    q3: `Low ${yMetricObj?.label} / Low ${xMetricObj?.label}`,
    q4: `Low ${yMetricObj?.label} / High ${xMetricObj?.label}`,
  }

  // Calculate quadrant recommendations
  const quadrantRecommendations = {
    q1: "Prime choices - high value technologies",
    q2: "Specialized niches - high value but limited demand",
    q3: "Declining technologies - consider alternatives",
    q4: "Entry-level technologies - high demand but lower compensation",
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Technology Decision Matrix</CardTitle>
          <div className="flex gap-2">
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
          </div>
        </div>
        <CardDescription>Compare technologies across multiple dimensions to make informed decisions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid grid-cols-3 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-muted-foreground">X-Axis</label>
            <Select value={xMetric} onValueChange={setXMetric}>
              <SelectTrigger>
                <SelectValue placeholder="Select X metric" />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.id} value={metric.id}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-muted-foreground">Y-Axis</label>
            <Select value={yMetric} onValueChange={setYMetric}>
              <SelectTrigger>
                <SelectValue placeholder="Select Y metric" />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.id} value={metric.id}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-muted-foreground">Bubble Size</label>
            <Select value={sizeMetric} onValueChange={setSizeMetric}>
              <SelectTrigger>
                <SelectValue placeholder="Select size metric" />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.id} value={metric.id}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-muted-foreground">
            Minimum {sizeMetricObj?.label} Threshold: {minThreshold}
          </label>
          <Slider
            value={[minThreshold]}
            min={0}
            max={100}
            step={5}
            onValueChange={(value) => setMinThreshold(value[0])}
          />
        </div>

        <Tabs defaultValue="chart" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="chart">Chart View</TabsTrigger>
            <TabsTrigger value="table">Table View</TabsTrigger>
            <TabsTrigger value="quadrants">Quadrant Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="chart" className="w-full">
            <div className="h-[500px] w-full">
              <ScatterChart
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    x: {
                      beginAtZero: true,
                      grid: {
                        color: "rgba(148, 163, 184, 0.1)",
                      },
                      title: {
                        display: true,
                        text: xMetricObj?.label || "",
                        color: "#94a3b8",
                      },
                      ticks: {
                        color: "#94a3b8",
                        callback: (value) => {
                          if (xMetric === "salary") {
                            return `$${Number(value).toLocaleString()}`
                          } else if (xMetric === "stars" && Number(value) >= 1000) {
                            return `${(Number(value) / 1000).toFixed(0)}k`
                          }
                          return value
                        },
                      },
                    },
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: "rgba(148, 163, 184, 0.1)",
                      },
                      title: {
                        display: true,
                        text: yMetricObj?.label || "",
                        color: "#94a3b8",
                      },
                      ticks: {
                        color: "#94a3b8",
                        callback: (value) => {
                          if (yMetric === "salary") {
                            return `$${Number(value).toLocaleString()}`
                          } else if (yMetric === "stars" && Number(value) >= 1000) {
                            return `${(Number(value) / 1000).toFixed(0)}k`
                          }
                          return value
                        },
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
                          const dataPoint = context.raw as any
                          const node = dataPoint.node as Node

                          return [
                            `${node.label} (${node.type})`,
                            `${xMetricObj?.label}: ${formatValue(dataPoint.x, xMetric)}`,
                            `${yMetricObj?.label}: ${formatValue(dataPoint.y, yMetric)}`,
                            `${sizeMetricObj?.label}: ${formatValue(sizeMetricObj?.accessor(node) || 0, sizeMetric)}`,
                          ]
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
                    <th className="p-2 text-left font-medium">Technology</th>
                    <th className="p-2 text-left font-medium">Type</th>
                    <th className="p-2 text-left font-medium">{xMetricObj?.label}</th>
                    <th className="p-2 text-left font-medium">{yMetricObj?.label}</th>
                    <th className="p-2 text-left font-medium">{sizeMetricObj?.label}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNodes.map((node) => (
                    <tr key={node.id} className="border-b">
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
                      <td className="p-2 font-mono">{formatValue(xMetricObj?.accessor(node) || 0, xMetric)}</td>
                      <td className="p-2 font-mono">{formatValue(yMetricObj?.accessor(node) || 0, yMetric)}</td>
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono">
                            {formatValue(sizeMetricObj?.accessor(node) || 0, sizeMetric)}
                          </span>
                          {sizeMetric === "trend" && <TrendSparkline node={node} width={60} height={20} />}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="quadrants">
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-green-500/20 bg-green-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-green-500">Quadrant 1</CardTitle>
                  <CardDescription>{quadrantDescriptions.q1}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-sm text-muted-foreground">{quadrantRecommendations.q1}</p>
                  <div className="space-y-1">
                    {filteredNodes
                      .filter((node) => {
                        const xValue = xMetricObj?.accessor(node) || 0
                        const yValue = yMetricObj?.accessor(node) || 0
                        const xMid = d3.median(filteredNodes, (d) => xMetricObj?.accessor(d) || 0) || 0
                        const yMid = d3.median(filteredNodes, (d) => yMetricObj?.accessor(d) || 0) || 0
                        return xValue >= xMid && yValue >= yMid
                      })
                      .slice(0, 5)
                      .map((node) => (
                        <div key={node.id} className="flex items-center justify-between rounded-md p-1 hover:bg-muted">
                          <span>{node.label}</span>
                          <Badge variant="outline" className="text-xs">
                            {node.type}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-blue-500">Quadrant 2</CardTitle>
                  <CardDescription>{quadrantDescriptions.q2}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-sm text-muted-foreground">{quadrantRecommendations.q2}</p>
                  <div className="space-y-1">
                    {filteredNodes
                      .filter((node) => {
                        const xValue = xMetricObj?.accessor(node) || 0
                        const yValue = yMetricObj?.accessor(node) || 0
                        const xMid = d3.median(filteredNodes, (d) => xMetricObj?.accessor(d) || 0) || 0
                        const yMid = d3.median(filteredNodes, (d) => yMetricObj?.accessor(d) || 0) || 0
                        return xValue < xMid && yValue >= yMid
                      })
                      .slice(0, 5)
                      .map((node) => (
                        <div key={node.id} className="flex items-center justify-between rounded-md p-1 hover:bg-muted">
                          <span>{node.label}</span>
                          <Badge variant="outline" className="text-xs">
                            {node.type}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-red-500/20 bg-red-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-red-500">Quadrant 3</CardTitle>
                  <CardDescription>{quadrantDescriptions.q3}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-sm text-muted-foreground">{quadrantRecommendations.q3}</p>
                  <div className="space-y-1">
                    {filteredNodes
                      .filter((node) => {
                        const xValue = xMetricObj?.accessor(node) || 0
                        const yValue = yMetricObj?.accessor(node) || 0
                        const xMid = d3.median(filteredNodes, (d) => xMetricObj?.accessor(d) || 0) || 0
                        const yMid = d3.median(filteredNodes, (d) => yMetricObj?.accessor(d) || 0) || 0
                        return xValue < xMid && yValue < yMid
                      })
                      .slice(0, 5)
                      .map((node) => (
                        <div key={node.id} className="flex items-center justify-between rounded-md p-1 hover:bg-muted">
                          <span>{node.label}</span>
                          <Badge variant="outline" className="text-xs">
                            {node.type}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-amber-500/20 bg-amber-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-amber-500">Quadrant 4</CardTitle>
                  <CardDescription>{quadrantDescriptions.q4}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-2 text-sm text-muted-foreground">{quadrantRecommendations.q4}</p>
                  <div className="space-y-1">
                    {filteredNodes
                      .filter((node) => {
                        const xValue = xMetricObj?.accessor(node) || 0
                        const yValue = yMetricObj?.accessor(node) || 0
                        const xMid = d3.median(filteredNodes, (d) => xMetricObj?.accessor(d) || 0) || 0
                        const yMid = d3.median(filteredNodes, (d) => yMetricObj?.accessor(d) || 0) || 0
                        return xValue >= xMid && yValue < yMid
                      })
                      .slice(0, 5)
                      .map((node) => (
                        <div key={node.id} className="flex items-center justify-between rounded-md p-1 hover:bg-muted">
                          <span>{node.label}</span>
                          <Badge variant="outline" className="text-xs">
                            {node.type}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

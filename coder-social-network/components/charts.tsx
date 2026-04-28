"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
} from "recharts"
import { TrendingUp, TrendingDown, BarChart3, PieChartIcon, Activity, Zap } from "lucide-react"

const monthlyData = [
  { month: "Jan", users: 1200, revenue: 4800, bits: 340 },
  { month: "Feb", users: 1900, revenue: 7200, bits: 520 },
  { month: "Mar", users: 2400, revenue: 9600, bits: 680 },
  { month: "Apr", users: 2100, revenue: 8400, bits: 590 },
  { month: "May", users: 2800, revenue: 11200, bits: 780 },
  { month: "Jun", users: 3200, revenue: 12800, bits: 890 },
]

const categoryData = [
  { name: "Frontend", value: 35, color: "#8884d8" },
  { name: "Backend", value: 25, color: "#82ca9d" },
  { name: "DevOps", value: 20, color: "#ffc658" },
  { name: "Mobile", value: 15, color: "#ff7300" },
  { name: "Other", value: 5, color: "#00ff88" },
]

const performanceData = [
  { time: "00:00", cpu: 45, memory: 62, network: 23 },
  { time: "04:00", cpu: 52, memory: 58, network: 31 },
  { time: "08:00", cpu: 78, memory: 71, network: 45 },
  { time: "12:00", cpu: 85, memory: 79, network: 52 },
  { time: "16:00", cpu: 72, memory: 68, network: 38 },
  { time: "20:00", cpu: 58, memory: 61, network: 29 },
]

const skillsData = [
  { skill: "React", level: 90, color: "#61dafb" },
  { skill: "TypeScript", level: 85, color: "#3178c6" },
  { skill: "Node.js", level: 80, color: "#339933" },
  { skill: "Python", level: 75, color: "#3776ab" },
  { skill: "Docker", level: 70, color: "#2496ed" },
]

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#00ff88"]

export function Charts() {
  const [timeRange, setTimeRange] = useState("6m")
  const [activeChart, setActiveChart] = useState("overview")

  const calculateTrend = (data: any[], key: string) => {
    if (data.length < 2) return 0
    const latest = data[data.length - 1][key]
    const previous = data[data.length - 2][key]
    return ((latest - previous) / previous) * 100
  }

  const usersTrend = calculateTrend(monthlyData, "users")
  const revenueTrend = calculateTrend(monthlyData, "revenue")
  const bitsTrend = calculateTrend(monthlyData, "bits")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Analytics Dashboard</h3>
          <p className="text-sm text-muted-foreground">Interactive charts with sample data</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 Month</SelectItem>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Total Users",
            value: "3,200",
            trend: usersTrend,
            icon: TrendingUp,
            color: "text-blue-600",
          },
          {
            title: "Revenue",
            value: "$12,800",
            trend: revenueTrend,
            icon: TrendingUp,
            color: "text-green-600",
          },
          {
            title: "Code Bits",
            value: "890",
            trend: bitsTrend,
            icon: TrendingUp,
            color: "text-purple-600",
          },
        ].map((metric, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
                <div className={`rounded-full p-2 ${metric.color} bg-muted`}>
                  <metric.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {metric.trend > 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
                <span className={`text-sm ${metric.trend > 0 ? "text-green-600" : "text-red-600"}`}>
                  {Math.abs(metric.trend).toFixed(1)}%
                </span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Tabs */}
      <Tabs value={activeChart} onValueChange={setActiveChart} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="categories" className="gap-2">
            <PieChartIcon className="h-4 w-4" />
            Categories
          </TabsTrigger>
          <TabsTrigger value="performance" className="gap-2">
            <Activity className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="skills" className="gap-2">
            <Zap className="h-4 w-4" />
            Skills
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Line Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">User Growth</CardTitle>
                <CardDescription>Monthly active users over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} dot={{ fill: "#8884d8" }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Revenue & Bits</CardTitle>
                <CardDescription>Monthly revenue and code bits created</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" fill="#82ca9d" name="Revenue ($)" />
                    <Bar yAxisId="right" dataKey="bits" fill="#ffc658" name="Code Bits" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Code Categories</CardTitle>
                <CardDescription>Distribution of code bits by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Category Breakdown</CardTitle>
                <CardDescription>Detailed statistics by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{category.value}%</Badge>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((category.value / 100) * 890)} bits
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">System Performance</CardTitle>
              <CardDescription>Real-time system metrics over 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    stackId="1"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.6}
                    name="CPU %"
                  />
                  <Area
                    type="monotone"
                    dataKey="memory"
                    stackId="2"
                    stroke="#82ca9d"
                    fill="#82ca9d"
                    fillOpacity={0.6}
                    name="Memory %"
                  />
                  <Area
                    type="monotone"
                    dataKey="network"
                    stackId="3"
                    stroke="#ffc658"
                    fill="#ffc658"
                    fillOpacity={0.6}
                    name="Network %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Radial Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Skill Levels</CardTitle>
                <CardDescription>Your proficiency in different technologies</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={skillsData}>
                    <RadialBar
                      minAngle={15}
                      label={{ position: "insideStart", fill: "#fff" }}
                      background
                      clockWise
                      dataKey="level"
                    />
                    <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
                    <Tooltip />
                  </RadialBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Skills List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Skill Progress</CardTitle>
                <CardDescription>Track your learning progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {skillsData.map((skill) => (
                    <div key={skill.skill} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{skill.skill}</span>
                        <Badge variant="outline">{skill.level}%</Badge>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${skill.level}%`,
                            backgroundColor: skill.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

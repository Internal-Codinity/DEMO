"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ArrowUpRight, Users, Briefcase, BarChartIcon, TrendingUp, Code } from "lucide-react"

const talentMetrics = [
  { name: "React", value: 120, color: "#0ea5e9" },
  { name: "Node.js", value: 80, color: "#10b981" },
  { name: "Python", value: 70, color: "#f59e0b" },
  { name: "TypeScript", value: 50, color: "#3b82f6" },
  { name: "Go", value: 30, color: "#8b5cf6" },
]

const hiringData = [
  { name: "Jan", applications: 120, interviews: 45, hires: 12 },
  { name: "Feb", applications: 150, interviews: 60, hires: 18 },
  { name: "Mar", applications: 180, interviews: 70, hires: 22 },
  { name: "Apr", applications: 200, interviews: 85, hires: 28 },
  { name: "May", applications: 220, interviews: 90, hires: 30 },
]

const brandData = [
  { name: "ReactIndia", impressions: 12500, engagement: 2500 },
  { name: "AI Builders", impressions: 8700, engagement: 1800 },
  { name: "DevOps Guild", impressions: 6500, engagement: 1200 },
  { name: "Web3 Forum", impressions: 5200, engagement: 950 },
  { name: "Cloud Native", impressions: 4800, engagement: 850 },
]

const communityGrowth = [
  { name: "Jan", members: 5200 },
  { name: "Feb", members: 5800 },
  { name: "Mar", members: 6700 },
  { name: "Apr", members: 7900 },
  { name: "May", members: 9200 },
]

const challengeData = [
  { name: "Frontend", completion: 78, submissions: 245 },
  { name: "Backend", completion: 65, submissions: 180 },
  { name: "DevOps", completion: 82, submissions: 120 },
  { name: "Mobile", completion: 70, submissions: 150 },
  { name: "AI/ML", completion: 60, submissions: 90 },
]

const trendingTechs = [
  { name: "React", growth: 15 },
  { name: "Next.js", growth: 28 },
  { name: "TypeScript", growth: 22 },
  { name: "Rust", growth: 35 },
  { name: "AI/ML", growth: 42 },
]

export function EnterpriseOverview() {
  const [period, setPeriod] = useState("month")

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card className="col-span-full">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Enterprise Overview</CardTitle>
              <CardDescription>Key metrics across your developer ecosystem</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className={period === "week" ? "bg-primary text-primary-foreground" : ""}
                onClick={() => setPeriod("week")}
              >
                Week
              </Button>
              <Button
                variant="outline"
                size="sm"
                className={period === "month" ? "bg-primary text-primary-foreground" : ""}
                onClick={() => setPeriod("month")}
              >
                Month
              </Button>
              <Button
                variant="outline"
                size="sm"
                className={period === "quarter" ? "bg-primary text-primary-foreground" : ""}
                onClick={() => setPeriod("quarter")}
              >
                Quarter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Talent Pool</p>
                <div className="flex items-center">
                  <h4 className="text-2xl font-bold">12,543</h4>
                  <Badge variant="outline" className="ml-2 bg-emerald-50 text-emerald-700 border-emerald-200">
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                    2.5%
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Hiring Conversion</p>
                <div className="flex items-center">
                  <h4 className="text-2xl font-bold">18.4%</h4>
                  <Badge variant="outline" className="ml-2 bg-emerald-50 text-emerald-700 border-emerald-200">
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                    3.2%
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <BarChartIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Brand Engagement</p>
                <div className="flex items-center">
                  <h4 className="text-2xl font-bold">87.2%</h4>
                  <Badge variant="outline" className="ml-2 bg-emerald-50 text-emerald-700 border-emerald-200">
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                    5.2%
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Developer Talent</CardTitle>
          <CardDescription>Top technologies by developer activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={talentMetrics}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {talentMetrics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} developers`, name]}
                  contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1">
            {talentMetrics.map((tech) => (
              <div key={tech.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full mr-2" style={{ backgroundColor: tech.color }} />
                  <span>{tech.name}</span>
                </div>
                <span className="font-medium">{tech.value} developers</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hiring Funnel</CardTitle>
          <CardDescription>Application to hire conversion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ChartContainer
              config={{
                applications: {
                  label: "Applications",
                  color: "hsl(var(--chart-1))",
                },
                interviews: {
                  label: "Interviews",
                  color: "hsl(var(--chart-2))",
                },
                hires: {
                  label: "Hires",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[240px]"
            >
              <BarChart data={hiringData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="applications" fill="var(--color-applications)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interviews" fill="var(--color-interviews)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hires" fill="var(--color-hires)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-muted p-2">
              <p className="text-xs font-medium text-muted-foreground">Applications</p>
              <p className="text-lg font-bold">870</p>
            </div>
            <div className="rounded-md bg-muted p-2">
              <p className="text-xs font-medium text-muted-foreground">Interviews</p>
              <p className="text-lg font-bold">350</p>
            </div>
            <div className="rounded-md bg-muted p-2">
              <p className="text-xs font-medium text-muted-foreground">Hires</p>
              <p className="text-lg font-bold">110</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Brand Awareness</CardTitle>
          <CardDescription>Community impressions and engagement</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={brandData} layout="vertical">
                <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3" />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={100} />
                <Tooltip
                  formatter={(value, name) => [value, name === "impressions" ? "Impressions" : "Engagement"]}
                  contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
                />
                <Bar dataKey="impressions" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="engagement" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#3b82f6]" />
              <span className="text-sm">Impressions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#10b981]" />
              <span className="text-sm">Engagement</span>
            </div>
            <div className="text-sm font-medium">
              <span className="text-muted-foreground">Avg. CTR:</span> 18.2%
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-1 md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Rising Developers</CardTitle>
          <CardDescription>Emerging talent with high potential</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 rounded-lg border p-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={`/placeholder.svg?height=48&width=48&text=${i}`} />
                  <AvatarFallback>D{i}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Developer {i}</h4>
                    <Badge variant="secondary" className="text-xs">
                      Rising Star
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Full Stack Developer</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">
                      React
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Node.js
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      TypeScript
                    </Badge>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Code className="h-3 w-3" />
                      <span>24 Projects</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3" />
                      <span>+156% Activity</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Community Growth</CardTitle>
          <CardDescription>Developer community expansion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={communityGrowth}>
                <defs>
                  <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(value) => [`${value} members`, "Community Size"]}
                  contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
                />
                <Area type="monotone" dataKey="members" stroke="#3b82f6" fillOpacity={1} fill="url(#colorMembers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-md bg-muted p-3">
              <p className="text-xs font-medium text-muted-foreground">Total Members</p>
              <p className="text-lg font-bold">9,200</p>
            </div>
            <div className="rounded-md bg-muted p-3">
              <p className="text-xs font-medium text-muted-foreground">Growth Rate</p>
              <p className="text-lg font-bold">+16.5%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Challenge Performance</CardTitle>
          <CardDescription>Coding challenge completion rates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={challengeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip
                  formatter={(value, name) => [
                    name === "completion" ? `${value}%` : value,
                    name === "completion" ? "Completion Rate" : "Submissions",
                  ]}
                  contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
                />
                <Line type="monotone" dataKey="completion" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm">
              <span className="text-muted-foreground">Avg. Completion:</span> <span className="font-medium">71%</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Total Submissions:</span> <span className="font-medium">785</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tech Trends</CardTitle>
          <CardDescription>Fastest growing technologies</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendingTechs} layout="vertical">
                <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3" />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={80} />
                <Tooltip
                  formatter={(value) => [`${value}% growth`, "Monthly Growth"]}
                  contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
                />
                <Bar dataKey="growth" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Emerging Framework:</span>
              <span className="font-medium">Next.js</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Highest Demand:</span>
              <span className="font-medium">AI/ML Engineers</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

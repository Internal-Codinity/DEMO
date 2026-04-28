"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockPullRequests } from "@/mock-data/pull-requests"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

export function PullRequestsStats() {
  // PR status distribution
  const statusData = [
    { name: "Open", value: mockPullRequests.filter((pr) => pr.status === "Open").length, color: "#22c55e" },
    { name: "Merged", value: mockPullRequests.filter((pr) => pr.status === "Merged").length, color: "#8b5cf6" },
    { name: "Closed", value: mockPullRequests.filter((pr) => pr.status === "Closed").length, color: "#ef4444" },
  ]

  // PR by repository
  const repositoryData = Array.from(
    mockPullRequests.reduce((acc, pr) => {
      acc.set(pr.repository, (acc.get(pr.repository) || 0) + 1)
      return acc
    }, new Map<string, number>()),
  ).map(([name, value]) => ({ name, value }))

  // PR timeline (simplified for demo)
  const timelineData = [
    { date: "Jan", created: 5, merged: 3, closed: 1 },
    { date: "Feb", created: 7, merged: 4, closed: 2 },
    { date: "Mar", created: 10, merged: 8, closed: 1 },
    { date: "Apr", created: 8, merged: 6, closed: 3 },
    { date: "May", created: 12, merged: 9, closed: 2 },
  ]

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Pull Request Status</CardTitle>
            <CardDescription>Distribution of PR statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Pull Requests by Repository</CardTitle>
            <CardDescription>Number of PRs per repository</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={repositoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="card-hover-effect">
        <CardHeader>
          <CardTitle>Pull Request Timeline</CardTitle>
          <CardDescription>PR activity over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="merged" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="closed" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Average Time to Merge</CardTitle>
            <CardDescription>Time between opening and merging PRs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="text-5xl font-bold text-primary">2.4</div>
              <div className="text-sm text-muted-foreground mt-2">days</div>
              <div className="text-sm text-green-500 mt-4">↓ 12% from last month</div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Review Completion Rate</CardTitle>
            <CardDescription>Percentage of PRs reviewed within 24h</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="text-5xl font-bold text-primary">78%</div>
              <div className="text-sm text-muted-foreground mt-2">reviewed in 24h</div>
              <div className="text-sm text-green-500 mt-4">↑ 5% from last month</div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Merge Success Rate</CardTitle>
            <CardDescription>Percentage of opened PRs that get merged</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="text-5xl font-bold text-primary">92%</div>
              <div className="text-sm text-muted-foreground mt-2">merge success</div>
              <div className="text-sm text-green-500 mt-4">↑ 3% from last month</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

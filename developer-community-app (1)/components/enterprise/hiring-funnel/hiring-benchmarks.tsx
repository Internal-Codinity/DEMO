"use client"

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

const benchmarkData = [
  {
    name: "Application Rate",
    yours: 6.9,
    industry: 5.2,
    top: 8.5,
  },
  {
    name: "Screening Pass",
    yours: 50.0,
    industry: 45.0,
    top: 60.0,
  },
  {
    name: "Code Test Pass",
    yours: 20.0,
    industry: 35.0,
    top: 45.0,
  },
  {
    name: "Interview Pass",
    yours: 50.0,
    industry: 40.0,
    top: 55.0,
  },
  {
    name: "Offer Acceptance",
    yours: 80.0,
    industry: 70.0,
    top: 85.0,
  },
  {
    name: "Time to Hire (days)",
    yours: 45,
    industry: 35,
    top: 25,
  },
]

export function HiringBenchmarks() {
  const [role, setRole] = useState("react")
  const [region, setRegion] = useState("india")

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Role</label>
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger>
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="react">React Developer</SelectItem>
              <SelectItem value="node">Node.js Developer</SelectItem>
              <SelectItem value="fullstack">Full Stack Developer</SelectItem>
              <SelectItem value="mobile">Mobile Developer</SelectItem>
              <SelectItem value="devops">DevOps Engineer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Region</label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger>
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="india">India</SelectItem>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="europe">Europe</SelectItem>
              <SelectItem value="asia">Asia Pacific</SelectItem>
              <SelectItem value="latam">Latin America</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={benchmarkData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              formatter={(value) => [`${value}${typeof value === "number" && value > 10 ? "" : "%"}`, ""]}
              contentStyle={{ borderRadius: "6px", border: "1px solid #e2e8f0" }}
            />
            <Legend />
            <Bar name="Your Company" dataKey="yours" fill="#3b82f6" />
            <Bar name="Industry Average" dataKey="industry" fill="#94a3b8" />
            <Bar name="Top Performers" dataKey="top" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Overall Conversion</div>
          <div className="text-2xl font-bold mt-1">3.2%</div>
          <div className="flex items-center text-xs mt-1">
            <span className="text-muted-foreground">Industry: 2.5%</span>
            <span className="mx-2">•</span>
            <span className="text-emerald-600">+0.7% better</span>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Cost per Hire</div>
          <div className="text-2xl font-bold mt-1">$4,250</div>
          <div className="flex items-center text-xs mt-1">
            <span className="text-muted-foreground">Industry: $5,100</span>
            <span className="mx-2">•</span>
            <span className="text-emerald-600">16.7% lower</span>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Time to Hire</div>
          <div className="text-2xl font-bold mt-1">45 days</div>
          <div className="flex items-center text-xs mt-1">
            <span className="text-muted-foreground">Industry: 35 days</span>
            <span className="mx-2">•</span>
            <span className="text-amber-600">10 days longer</span>
          </div>
        </Card>
      </div>
    </div>
  )
}

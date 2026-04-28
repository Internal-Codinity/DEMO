"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export function BrandReachMap() {
  const [period, setPeriod] = useState("30")

  const communities = [
    {
      id: 1,
      name: "ReactIndia",
      size: 12500,
      impressions: 45000,
      engagement: 12500,
      ctr: 27.8,
      growth: 15,
    },
    {
      id: 2,
      name: "AI Builders Guild",
      size: 8700,
      impressions: 32000,
      engagement: 8500,
      ctr: 26.6,
      growth: 28,
    },
    {
      id: 3,
      name: "Hack@IIIT",
      size: 5200,
      impressions: 18000,
      engagement: 4800,
      ctr: 26.7,
      growth: 12,
    },
    {
      id: 4,
      name: "DevOps United",
      size: 7500,
      impressions: 25000,
      engagement: 6200,
      ctr: 24.8,
      growth: 8,
    },
    {
      id: 5,
      name: "Web3 Forum",
      size: 4800,
      impressions: 15000,
      engagement: 3600,
      ctr: 24.0,
      growth: 22,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Time Period</label>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger>
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="180">Last 6 months</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 flex items-end">
          <Button variant="outline" className="w-full">
            Apply Filters
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background p-6">
        <div className="h-[400px] w-full relative">
          {/* Interactive map visualization */}
          <div className="absolute inset-0">
            <div className="relative h-full w-full bg-slate-100 rounded-md overflow-hidden">
              {/* Background map */}
              <div className="absolute inset-0 opacity-10 bg-[url('/placeholder.svg?height=400&width=800&text=Map')]"></div>

              {/* Community nodes */}
              {communities.map((community, index) => {
                // Calculate position based on index
                const x = 100 + ((index * 150) % 600)
                const y = 100 + ((index * 80) % 200)

                // Calculate size based on community size
                const size = 30 + community.size / 1000

                return (
                  <div
                    key={community.id}
                    className="absolute cursor-pointer transition-transform hover:scale-110"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      width: `${size}px`,
                      height: `${size}px`,
                    }}
                  >
                    <div
                      className="rounded-full bg-primary text-white flex items-center justify-center font-medium shadow-lg relative"
                      style={{
                        width: "100%",
                        height: "100%",
                        opacity: 0.7 + (community.engagement / 20000) * 0.3,
                      }}
                    >
                      <span className="text-xs">{community.name}</span>

                      {/* Connection lines */}
                      {index > 0 && (
                        <svg
                          className="absolute top-1/2 left-1/2 -z-10"
                          style={{
                            width: `${Math.abs(x - (100 + (((index - 1) * 150) % 600)))}px`,
                            height: `${Math.abs(y - (100 + (((index - 1) * 80) % 200)))}px`,
                            transform: `translate(-50%, -50%) rotate(${Math.atan2(
                              y - (100 + (((index - 1) * 80) % 200)),
                              x - (100 + (((index - 1) * 150) % 600)),
                            )}rad)`,
                            transformOrigin: "top left",
                          }}
                        >
                          <line
                            x1="0"
                            y1="0"
                            x2="100%"
                            y2="0"
                            stroke="rgba(59, 130, 246, 0.3)"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md bg-background/80 p-2 backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-primary opacity-50"></div>
            <span className="text-xs">Low Engagement</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-primary opacity-80"></div>
            <span className="text-xs">High Engagement</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Total Impressions</div>
          <div className="text-2xl font-bold mt-1">135K</div>
          <div className="text-xs text-muted-foreground mt-1">+12% from last period</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Total Engagement</div>
          <div className="text-2xl font-bold mt-1">35.6K</div>
          <div className="text-xs text-muted-foreground mt-1">+18% from last period</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Average CTR</div>
          <div className="text-2xl font-bold mt-1">26.4%</div>
          <div className="text-xs text-muted-foreground mt-1">+2.1% from last period</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Communities Reached</div>
          <div className="text-2xl font-bold mt-1">12</div>
          <div className="text-xs text-muted-foreground mt-1">+3 from last period</div>
        </Card>
      </div>
    </div>
  )
}

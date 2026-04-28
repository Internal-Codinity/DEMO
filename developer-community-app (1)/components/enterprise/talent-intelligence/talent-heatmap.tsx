"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function TalentHeatmap() {
  const [technology, setTechnology] = useState("all")
  const [region, setRegion] = useState("all")

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Technology</label>
          <Select value={technology} onValueChange={setTechnology}>
            <SelectTrigger>
              <SelectValue placeholder="Select technology" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technologies</SelectItem>
              <SelectItem value="web3">Web3</SelectItem>
              <SelectItem value="ai">AI/ML</SelectItem>
              <SelectItem value="devops">DevOps</SelectItem>
              <SelectItem value="frontend">Frontend</SelectItem>
              <SelectItem value="backend">Backend</SelectItem>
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

      <div className="relative overflow-hidden rounded-lg border bg-background p-2">
        <div className="h-[400px] w-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-5 grid-rows-5 gap-2 p-4 w-full h-full">
              {Array.from({ length: 25 }).map((_, i) => {
                // Generate a heat value between 0 and 1
                const heat = Math.random()
                const intensity = Math.floor(heat * 100)

                // Generate a color based on the heat value (green to red gradient)
                const r = Math.floor(heat * 255)
                const g = Math.floor((1 - heat) * 255)
                const b = 100

                return (
                  <div
                    key={i}
                    className="rounded-md flex items-center justify-center text-xs font-medium text-white shadow-sm"
                    style={{
                      backgroundColor: `rgb(${r}, ${g}, ${b})`,
                      opacity: 0.7 + heat * 0.3,
                    }}
                  >
                    <div className="p-2 text-center">
                      <div className="font-bold">{intensity}</div>
                      <div className="text-[10px] opacity-80">
                        {i % 5 === 0
                          ? "React"
                          : i % 5 === 1
                            ? "Node.js"
                            : i % 5 === 2
                              ? "Python"
                              : i % 5 === 3
                                ? "Go"
                                : "Rust"}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md bg-background/80 p-2 backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: "rgb(0, 255, 100)" }}></div>
            <span className="text-xs">Low</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: "rgb(128, 128, 100)" }}></div>
            <span className="text-xs">Medium</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: "rgb(255, 0, 100)" }}></div>
            <span className="text-xs">High</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Total Active Developers</div>
          <div className="text-2xl font-bold mt-1">12,543</div>
          <div className="text-xs text-muted-foreground mt-1">+2.5% from last month</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Most Active Region</div>
          <div className="text-2xl font-bold mt-1">India</div>
          <div className="text-xs text-muted-foreground mt-1">3,245 active developers</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Top Technology</div>
          <div className="text-2xl font-bold mt-1">React</div>
          <div className="text-xs text-muted-foreground mt-1">4,120 developers</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Fastest Growing</div>
          <div className="text-2xl font-bold mt-1">AI/ML</div>
          <div className="text-xs text-muted-foreground mt-1">+42% growth this quarter</div>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getUserStats } from "@/lib/data-utils"
import { BarChart, Bar, XAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export function ProfileStats() {
  const stats = getUserStats()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Developer Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="contributions">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="contributions">Contributions</TabsTrigger>
            <TabsTrigger value="platforms">Platforms</TabsTrigger>
          </TabsList>

          <TabsContent value="contributions" className="space-y-4">
            <div className="h-[200px]">
              <ChartContainer
                config={{
                  contributions: {
                    label: "Contributions",
                    color: "hsl(var(--accent-purple))",
                  },
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.contributionData}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="contributions" fill="hsl(var(--accent-purple))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted">Total Contributions</p>
                <p className="text-2xl font-bold">{stats.totalContributions}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted">Streak</p>
                <p className="text-2xl font-bold">{stats.currentStreak} days</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="platforms">
            <div className="space-y-4">
              {stats.platforms.map((platform) => (
                <div key={platform.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center">{platform.icon}</div>
                    <span>{platform.name}</span>
                  </div>
                  <div className="text-sm font-medium">{platform.value}</div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

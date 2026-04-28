"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export function EnterpriseAnalytics() {
  return (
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
      className="h-[300px]"
    >
      <BarChart
        accessibilityLayer
        data={[
          { month: "Jan", applications: 120, interviews: 45, hires: 12 },
          { month: "Feb", applications: 150, interviews: 60, hires: 18 },
          { month: "Mar", applications: 180, interviews: 70, hires: 22 },
          { month: "Apr", applications: 200, interviews: 85, hires: 28 },
          { month: "May", applications: 220, interviews: 90, hires: 30 },
        ]}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="applications" fill="var(--color-applications)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="interviews" fill="var(--color-interviews)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="hires" fill="var(--color-hires)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}

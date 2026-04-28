"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Info } from "lucide-react"

export function HiringFunnelCanvas() {
  const [role, setRole] = useState("react")
  const [period, setPeriod] = useState("90")

  const funnelData = {
    views: 12500,
    applications: 870,
    screened: 435,
    codeTest: 348,
    interview1: 174,
    interview2: 87,
    offered: 35,
    accepted: 28,
  }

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
          <label className="text-sm font-medium">Time Period</label>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger>
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="180">Last 6 months</SelectItem>
              <SelectItem value="365">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background p-6">
        <div className="flex flex-col items-center">
          <div className="w-full max-w-4xl">
            <div className="flex flex-col items-center">
              {/* Funnel visualization */}
              <div className="w-full flex flex-col items-center space-y-4">
                <FunnelStep
                  label="Job Views"
                  count={funnelData.views}
                  width="100%"
                  dropRate={0}
                  color="bg-blue-500/20"
                  borderColor="border-blue-500"
                />
                <FunnelStep
                  label="Applications"
                  count={funnelData.applications}
                  width="80%"
                  dropRate={93}
                  color="bg-blue-500/30"
                  borderColor="border-blue-500"
                />
                <FunnelStep
                  label="Screened"
                  count={funnelData.screened}
                  width="65%"
                  dropRate={50}
                  color="bg-blue-500/40"
                  borderColor="border-blue-500"
                />
                <FunnelStep
                  label="Code Test Completed"
                  count={funnelData.codeTest}
                  width="50%"
                  dropRate={20}
                  color="bg-blue-500/50"
                  borderColor="border-blue-500"
                  isDropPoint={true}
                />
                <FunnelStep
                  label="First Interview"
                  count={funnelData.interview1}
                  width="40%"
                  dropRate={50}
                  color="bg-blue-500/60"
                  borderColor="border-blue-500"
                  isDropPoint={true}
                />
                <FunnelStep
                  label="Second Interview"
                  count={funnelData.interview2}
                  width="30%"
                  dropRate={50}
                  color="bg-blue-500/70"
                  borderColor="border-blue-500"
                />
                <FunnelStep
                  label="Offer Extended"
                  count={funnelData.offered}
                  width="20%"
                  dropRate={60}
                  color="bg-blue-500/80"
                  borderColor="border-blue-500"
                  isDropPoint={true}
                />
                <FunnelStep
                  label="Offer Accepted"
                  count={funnelData.accepted}
                  width="15%"
                  dropRate={20}
                  color="bg-blue-500/90"
                  borderColor="border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Application Rate</div>
          <div className="text-2xl font-bold mt-1">6.9%</div>
          <div className="text-xs text-muted-foreground mt-1">Views to applications</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Screening Rate</div>
          <div className="text-2xl font-bold mt-1">50.0%</div>
          <div className="text-xs text-muted-foreground mt-1">Applications to screening</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Interview Rate</div>
          <div className="text-2xl font-bold mt-1">20.0%</div>
          <div className="text-xs text-muted-foreground mt-1">Applications to interview</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-medium text-muted-foreground">Offer Acceptance</div>
          <div className="text-2xl font-bold mt-1">80.0%</div>
          <div className="text-xs text-muted-foreground mt-1">Offers to acceptances</div>
        </Card>
      </div>
    </div>
  )
}

function FunnelStep({
  label,
  count,
  width,
  dropRate,
  color,
  borderColor,
  isDropPoint = false,
}: {
  label: string
  count: number
  width: string
  dropRate: number
  color: string
  borderColor: string
  isDropPoint?: boolean
}) {
  return (
    <div className="w-full flex flex-col items-center">
      <div
        className={`h-16 ${color} rounded-md border-2 ${borderColor} flex items-center justify-center relative`}
        style={{ width }}
      >
        <div className="text-center">
          <div className="font-bold">{count.toLocaleString()}</div>
          <div className="text-sm">{label}</div>
        </div>
        {dropRate > 0 && (
          <div className="absolute -right-24 top-1/2 transform -translate-y-1/2 flex items-center">
            <Badge
              variant="outline"
              className={`${isDropPoint ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-muted"}`}
            >
              {isDropPoint && <Info className="mr-1 h-3 w-3" />}
              {dropRate}% drop
            </Badge>
          </div>
        )}
      </div>
      {dropRate > 0 && <div className="h-4 w-0.5 bg-muted-foreground/20" />}
    </div>
  )
}

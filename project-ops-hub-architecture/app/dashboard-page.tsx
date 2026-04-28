"use client"

import Link from "next/link"
import { ArrowRight, Code2, FileCode2, Layers, Rocket, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Overview } from "@/components/dashboard/overview"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { ProjectStats } from "@/components/dashboard/project-stats"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ProjectsOverview } from "@/components/dashboard/projects-overview"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight heading-gradient">Dashboard</h1>
          <div className="flex items-center gap-2">
            <Button
              asChild
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
            >
              <Link href="/projects/new">
                New Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="card-hover-effect animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <FileCode2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
          </Card>
          <Card className="card-hover-effect animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
              <Layers className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34</div>
              <p className="text-xs text-muted-foreground">+8 since last week</p>
            </CardContent>
          </Card>
          <Card className="card-hover-effect animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Code Quality</CardTitle>
              <Code2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">+2% from last scan</p>
            </CardContent>
          </Card>
          <Card className="card-hover-effect animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Deployments</CardTitle>
              <Rocket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4 card-hover-effect animate-slide-in-up">
            <CardHeader>
              <CardTitle>Development Activity</CardTitle>
              <CardDescription>Your coding activity across all projects</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <Overview />
            </CardContent>
          </Card>
          <Card className="col-span-3 card-hover-effect animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest actions across your projects</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentActivity />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-3 card-hover-effect animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>Project Stats</CardTitle>
              <CardDescription>Status of your active projects</CardDescription>
            </CardHeader>
            <CardContent>
              <ProjectStats />
            </CardContent>
          </Card>
          <Card className="col-span-4 card-hover-effect animate-slide-in-up" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>One-click operations for common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <QuickActions />
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => document.dispatchEvent(new CustomEvent("open-all-operations"))}
              >
                <Zap className="mr-2 h-4 w-4" />
                View All Operations
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-4">
          <h2 className="text-2xl font-bold tracking-tight mb-4 heading-gradient">Projects Overview</h2>
          <ProjectsOverview />
        </div>
      </main>
    </div>
  )
}

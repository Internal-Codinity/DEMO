"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Trophy, Medal, Award, Star, Filter, ArrowUpDown } from "lucide-react"

export default function LeaderboardPreview() {
  const [timeframe, setTimeframe] = useState("weekly")
  const [category, setCategory] = useState("contributions")

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarProvider defaultOpen={true}>
        <Sidebar className="border-r" variant="sidebar" collapsible="icon">
          <SidebarHeader className="border-b px-4 py-2">
            <h2 className="text-lg font-semibold">Leaderboard</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Categories</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={category === "contributions"}
                      onClick={() => setCategory("contributions")}
                      tooltip="Contributions"
                    >
                      <Trophy className="h-4 w-4 mr-2" />
                      <span>Contributions</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={category === "streak"}
                      onClick={() => setCategory("streak")}
                      tooltip="Streak"
                    >
                      <Medal className="h-4 w-4 mr-2" />
                      <span>Streak</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={category === "reputation"}
                      onClick={() => setCategory("reputation")}
                      tooltip="Reputation"
                    >
                      <Star className="h-4 w-4 mr-2" />
                      <span>Reputation</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={category === "badges"}
                      onClick={() => setCategory("badges")}
                      tooltip="Badges"
                    >
                      <Award className="h-4 w-4 mr-2" />
                      <span>Badges</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Community Leaderboard</h1>
            <div className="flex items-center gap-4">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="alltime">All Time</SelectItem>
                </SelectContent>
              </Select>
              <button className="flex items-center gap-2 px-3 py-2 rounded-md border hover:bg-accent">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-md border hover:bg-accent">
                <ArrowUpDown className="h-4 w-4" />
                <span>Sort</span>
              </button>
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="frontend">Frontend</TabsTrigger>
              <TabsTrigger value="backend">Backend</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="devops">DevOps</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Top Contributors</CardTitle>
                  <CardDescription>
                    {timeframe === "weekly"
                      ? "This week's"
                      : timeframe === "monthly"
                        ? "This month's"
                        : timeframe === "daily"
                          ? "Today's"
                          : "All time"}{" "}
                    top community contributors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Top 3 with special styling */}
                    <div className="flex justify-center gap-8 py-6">
                      {/* 2nd Place */}
                      <div className="flex flex-col items-center">
                        <div className="relative">
                          <Avatar className="h-20 w-20 border-2 border-silver">
                            <AvatarImage src="/placeholder.svg?height=80&width=80" />
                            <AvatarFallback>JD</AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-silver text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                            2
                          </div>
                        </div>
                        <h3 className="mt-4 font-semibold">Jane Doe</h3>
                        <p className="text-muted-foreground text-sm">950 points</p>
                        <Badge variant="outline" className="mt-1">
                          Silver
                        </Badge>
                      </div>

                      {/* 1st Place */}
                      <div className="flex flex-col items-center -mt-4">
                        <div className="relative">
                          <Avatar className="h-24 w-24 border-2 border-amber-400">
                            <AvatarImage src="/placeholder.svg?height=96&width=96" />
                            <AvatarFallback>JS</AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-400 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                            1
                          </div>
                        </div>
                        <h3 className="mt-4 font-semibold">John Smith</h3>
                        <p className="text-muted-foreground text-sm">1250 points</p>
                        <Badge variant="outline" className="mt-1">
                          Gold
                        </Badge>
                      </div>

                      {/* 3rd Place */}
                      <div className="flex flex-col items-center">
                        <div className="relative">
                          <Avatar className="h-20 w-20 border-2 border-amber-700">
                            <AvatarImage src="/placeholder.svg?height=80&width=80" />
                            <AvatarFallback>RJ</AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                            3
                          </div>
                        </div>
                        <h3 className="mt-4 font-semibold">Robert Johnson</h3>
                        <p className="text-muted-foreground text-sm">820 points</p>
                        <Badge variant="outline" className="mt-1">
                          Bronze
                        </Badge>
                      </div>
                    </div>

                    {/* Rest of the leaderboard */}
                    <div className="space-y-2">
                      {Array.from({ length: 7 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted">
                          <div className="flex items-center gap-3">
                            <div className="w-6 text-center font-medium text-muted-foreground">{i + 4}</div>
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${i + 4}`} />
                              <AvatarFallback>U{i + 4}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">User {i + 4}</p>
                              <p className="text-sm text-muted-foreground">@user{i + 4}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <p className="font-medium">{800 - i * 70} points</p>
                            {i === 0 && <Badge variant="outline">Rising Star</Badge>}
                            {i === 2 && <Badge variant="outline">Consistent</Badge>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="frontend" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Frontend Specialists</CardTitle>
                  <CardDescription>Top contributors in frontend development</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Frontend leaderboard content would go here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="backend" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Backend Specialists</CardTitle>
                  <CardDescription>Top contributors in backend development</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Backend leaderboard content would go here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="design" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Design Specialists</CardTitle>
                  <CardDescription>Top contributors in design</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Design leaderboard content would go here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="devops" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>DevOps Specialists</CardTitle>
                  <CardDescription>Top contributors in DevOps</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>DevOps leaderboard content would go here</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </SidebarProvider>
    </div>
  )
}

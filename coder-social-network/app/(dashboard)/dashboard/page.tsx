import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Code,
  Users,
  Rocket,
  Trophy,
  BarChart3,
  Calendar,
  Clock,
  BookOpen,
  MessageSquare,
  Bell,
  Settings,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Dashboard | DevBits",
  description: "Your personal dashboard on DevBits",
}

export default function DashboardPage() {
  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Welcome back, Alex!</h1>
          <p className="text-muted-foreground">Here's what's happening with your coding journey</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
            <Badge className="ml-1">3</Badge>
          </Button>
          <Button variant="outline" size="sm" className="gap-1">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Bits Created", value: "42", icon: Code, color: "text-purple-500" },
          { label: "Streak", value: "7 days", icon: Rocket, color: "text-pink-500" },
          { label: "Followers", value: "156", icon: Users, color: "text-blue-500" },
          { label: "Total Likes", value: "1,247", icon: Trophy, color: "text-amber-500" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`rounded-full p-2 bg-muted ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Activity Feed */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your latest bits and interactions</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  {
                    title: "Completed Advanced React Course",
                    time: "2 hours ago",
                    type: "Course",
                    likes: 24,
                    comments: 5,
                  },
                  {
                    title: "Solved LeetCode Hard: Median of Two Sorted Arrays",
                    time: "Yesterday",
                    type: "LeetCode",
                    likes: 42,
                    comments: 8,
                  },
                  {
                    title: "Fixed Memory Leak in React App",
                    time: "2 days ago",
                    type: "Bug",
                    likes: 37,
                    comments: 6,
                  },
                ].map((activity, i) => (
                  <div key={i} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{activity.title}</h3>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                      </div>
                      <Badge variant="outline">{activity.type}</Badge>
                    </div>
                    <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                      <span>{activity.likes} likes</span>
                      <span>{activity.comments} comments</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="gap-1 ml-auto" asChild>
                <Link href="/bits">
                  <span>View All Activity</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Progress Charts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-muted-foreground" />
                Your Progress
              </CardTitle>
              <CardDescription>Track your coding journey over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-muted/30 rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">Progress chart visualization will be displayed here</p>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Tabs defaultValue="week" className="w-full">
                <div className="flex justify-between items-center">
                  <TabsList>
                    <TabsTrigger value="week">Week</TabsTrigger>
                    <TabsTrigger value="month">Month</TabsTrigger>
                    <TabsTrigger value="year">Year</TabsTrigger>
                  </TabsList>
                  <Button variant="ghost" size="sm" className="gap-1" asChild>
                    <Link href="/stats">
                      <span>Detailed Stats</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Tabs>
            </CardFooter>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Upcoming Events */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  {
                    title: "JavaScript Meetup",
                    date: "May 18, 2025",
                    time: "6:00 PM",
                  },
                  {
                    title: "React Conference",
                    date: "June 5-7, 2025",
                    time: "All day",
                  },
                  {
                    title: "Code Review Session",
                    date: "May 22, 2025",
                    time: "3:00 PM",
                  },
                ].map((event, i) => (
                  <div key={i} className="p-4 hover:bg-muted/50 transition-colors">
                    <h3 className="font-medium">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {event.date} • {event.time}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="gap-1 w-full" asChild>
                <Link href="/events">
                  <span>View All Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Learning Recommendations */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-muted-foreground" />
                Recommended Learning
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  {
                    title: "Advanced TypeScript Patterns",
                    type: "Course",
                    duration: "4 hours",
                  },
                  {
                    title: "Microservices Architecture",
                    type: "Article",
                    duration: "15 min read",
                  },
                  {
                    title: "React Performance Optimization",
                    type: "Tutorial",
                    duration: "30 min",
                  },
                ].map((item, i) => (
                  <div key={i} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">{item.title}</h3>
                      <Badge variant="secondary">{item.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.duration}</p>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="gap-1 w-full" asChild>
                <Link href="/learn">
                  <span>View All Recommendations</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Community Updates */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-muted-foreground" />
                Community Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  {
                    user: "Sarah Chen",
                    action: "mentioned you in a comment",
                    time: "1 hour ago",
                  },
                  {
                    user: "David Kim",
                    action: "started following you",
                    time: "3 hours ago",
                  },
                  {
                    user: "React Group",
                    action: "has a new discussion",
                    time: "Yesterday",
                  },
                ].map((update, i) => (
                  <div key={i} className="p-4 hover:bg-muted/50 transition-colors">
                    <h3 className="font-medium">
                      <span className="font-bold">{update.user}</span> {update.action}
                    </h3>
                    <p className="text-sm text-muted-foreground">{update.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="gap-1 w-full" asChild>
                <Link href="/community">
                  <span>View All Updates</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

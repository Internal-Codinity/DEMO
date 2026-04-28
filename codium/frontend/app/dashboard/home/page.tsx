"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { ChatOpsButton } from "@/components/chat-ops-button"
import Link from "next/link"
import {
  ArrowRight,
  Code,
  Users,
  Trophy,
  BarChart3,
  Clock,
  Calendar,
  Zap,
  TrendingUp,
  BookOpen,
  MessageSquare,
  Heart,
  Share2,
  Bookmark,
  CheckCircle2,
  Flame,
  Award,
} from "lucide-react"

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  // Simulate loading delay for smoother animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text animate-gradient">
              Welcome back, Alex!
            </h1>
            <p className="text-muted-foreground">Here's what's happening with your coding journey</p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Bits Created", value: "42", icon: Code, color: "text-purple-500", change: "+3 this week" },
            { label: "Streak", value: "7 days", icon: Flame, color: "text-pink-500", change: "Personal best: 14" },
            { label: "Followers", value: "156", icon: Users, color: "text-blue-500", change: "+12 this month" },
            { label: "Total Likes", value: "1,247", icon: Heart, color: "text-amber-500", change: "+89 this month" },
          ].map((stat, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                {loading ? (
                  <>
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`rounded-full p-3 bg-muted ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feed Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Personalized Feed */}
          <section>
            <Tabs defaultValue="foryou">
              <div className="flex justify-between items-center mb-4">
                <TabsList>
                  <TabsTrigger value="foryou">For You</TabsTrigger>
                  <TabsTrigger value="following">Following</TabsTrigger>
                  <TabsTrigger value="trending">Trending</TabsTrigger>
                </TabsList>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/explore">
                    Explore More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <TabsContent value="foryou" className="space-y-4">
                {loading
                  ? Array.from({ length: 3 }).map((_, i) => (
                      <Card key={i}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <div className="flex-1 space-y-2">
                              <div className="flex justify-between">
                                <Skeleton className="h-5 w-32" />
                                <Skeleton className="h-5 w-20" />
                              </div>
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-20 w-full" />
                              <div className="flex gap-4">
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-4 w-16" />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  : [
                      {
                        author: "Sarah Chen",
                        avatar: "/placeholder.svg?height=40&width=40",
                        time: "2 hours ago",
                        content:
                          "Just solved a tricky algorithm problem using dynamic programming! #coding #algorithms",
                        code: `function fibonacci(n) {
  const fib = [0, 1];
  for (let i = 2; i <= n; i++) {
    fib[i] = fib[i-1] + fib[i-2];
  }
  return fib[n];
}`,
                        likes: 42,
                        comments: 7,
                        shares: 3,
                        tag: "Algorithms",
                      },
                      {
                        author: "David Kim",
                        avatar: "/placeholder.svg?height=40&width=40",
                        time: "5 hours ago",
                        content: "Check out my new React hook for handling form validation with zero dependencies!",
                        code: `function useFormValidation(initialState, validate) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isSubmitting) {
      const noErrors = Object.keys(errors).length === 0;
      if (noErrors) {
        // Submit form
        setIsSubmitting(false);
      } else {
        setIsSubmitting(false);
      }
    }
  }, [errors, isSubmitting]);

  function handleChange(event) {
    setValues({
      ...values,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErrors(validate(values));
    setIsSubmitting(true);
  }

  return {
    handleChange,
    handleSubmit,
    values,
    errors,
    isSubmitting
  };
}`,
                        likes: 78,
                        comments: 12,
                        shares: 5,
                        tag: "React",
                      },
                      {
                        author: "Emily Taylor",
                        avatar: "/placeholder.svg?height=40&width=40",
                        time: "Yesterday",
                        content:
                          "I've been exploring Rust for systems programming and I'm really impressed with the safety features and performance. Here's a simple example:",
                        code: `fn main() {
    // Define a vector of integers
    let numbers = vec![1, 2, 3, 4, 5];
    
    // Use iterator methods to transform the data
    let sum: i32 = numbers
        .iter()
        .filter(|&n| n % 2 == 0)  // Only even numbers
        .map(|&n| n * n)          // Square each number
        .sum();                   // Sum them up
    
    println!("Sum of squares of even numbers: {}", sum);
}`,
                        likes: 56,
                        comments: 9,
                        shares: 2,
                        tag: "Rust",
                      },
                    ].map((post, i) => (
                      <Card key={i} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <Avatar>
                              <AvatarImage src={post.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-medium">{post.author}</p>
                                  <p className="text-sm text-muted-foreground">{post.time}</p>
                                </div>
                                <Badge>{post.tag}</Badge>
                              </div>
                              <p className="mt-2">{post.content}</p>
                              <div className="mt-4 p-4 bg-muted rounded-md overflow-x-auto">
                                <pre className="text-sm">
                                  <code>{post.code}</code>
                                </pre>
                              </div>
                              <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
                                <Button variant="ghost" size="sm" className="gap-1">
                                  <Heart className="h-4 w-4" />
                                  <span>{post.likes}</span>
                                </Button>
                                <Button variant="ghost" size="sm" className="gap-1">
                                  <MessageSquare className="h-4 w-4" />
                                  <span>{post.comments}</span>
                                </Button>
                                <Button variant="ghost" size="sm" className="gap-1">
                                  <Share2 className="h-4 w-4" />
                                  <span>{post.shares}</span>
                                </Button>
                                <Button variant="ghost" size="sm" className="ml-auto">
                                  <Bookmark className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
              </TabsContent>

              <TabsContent value="following">
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">Follow more developers to see their content here.</p>
                    <Button className="mt-4" asChild>
                      <Link href="/explore/users">Discover Developers</Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trending">
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">
                      Trending content from the DevBits community will appear here.
                    </p>
                    <Button className="mt-4" asChild>
                      <Link href="/explore/trending">See What's Trending</Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>

          {/* Recent Activity Timeline */}
          <section>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your latest bits and interactions</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-4 space-y-6">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-full" />
                          <div className="flex gap-2">
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative pl-6 py-6 ml-6 border-l border-muted">
                    {[
                      {
                        title: "Completed Advanced React Course",
                        time: "2 hours ago",
                        type: "Course",
                        likes: 24,
                        comments: 5,
                        icon: BookOpen,
                        color: "bg-green-500",
                      },
                      {
                        title: "Solved LeetCode Hard: Median of Two Sorted Arrays",
                        time: "Yesterday",
                        type: "LeetCode",
                        likes: 42,
                        comments: 8,
                        icon: Trophy,
                        color: "bg-amber-500",
                      },
                      {
                        title: "Fixed Memory Leak in React App",
                        time: "2 days ago",
                        type: "Bug",
                        likes: 37,
                        comments: 6,
                        icon: CheckCircle2,
                        color: "bg-blue-500",
                      },
                      {
                        title: "Earned AWS Certified Developer Associate",
                        time: "3 days ago",
                        type: "Certification",
                        likes: 65,
                        comments: 12,
                        icon: Award,
                        color: "bg-orange-500",
                      },
                      {
                        title: "Started Learning TypeScript",
                        time: "1 week ago",
                        type: "Learning",
                        likes: 28,
                        comments: 4,
                        icon: Code,
                        color: "bg-purple-500",
                      },
                    ].map((activity, i) => (
                      <div key={i} className="mb-8 last:mb-0 relative">
                        <div
                          className={`absolute -left-10 w-8 h-8 rounded-full ${activity.color} flex items-center justify-center text-white`}
                        >
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="hover:bg-muted/50 p-4 rounded-lg transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium">{activity.title}</h3>
                              <p className="text-sm text-muted-foreground">{activity.time}</p>
                            </div>
                            <Badge variant="outline">{activity.type}</Badge>
                          </div>
                          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" /> {activity.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" /> {activity.comments}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter className="p-4 border-t">
                <Button variant="ghost" size="sm" className="ml-auto" asChild>
                  <Link href="/profile/activity">
                    View All Activity <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </section>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          {/* Progress Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-muted-foreground" />
                Your Progress
              </CardTitle>
              <CardDescription>This week's coding activity</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-[200px] w-full" />
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <Skeleton className="w-full h-10" />
                        <Skeleton className="h-4 w-4 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="h-[200px] rounded-md flex items-end justify-between gap-1 mb-4">
                    {[65, 40, 85, 30, 55, 90, 75].map((value, i) => (
                      <div key={i} className="relative group h-full flex items-end flex-1">
                        <div
                          className="w-full bg-primary/20 rounded-t-sm hover:bg-primary/30 transition-colors relative overflow-hidden"
                          style={{ height: `${value}%` }}
                        >
                          <div
                            className="absolute bottom-0 left-0 right-0 bg-primary transition-all duration-500"
                            style={{ height: `${value}%` }}
                          ></div>
                        </div>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {value}%
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                      <div key={i} className="text-xs text-muted-foreground">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weekly Goal (4 hours)</span>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">1 hour left to reach your weekly goal</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Events and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex gap-3">
                      <Skeleton className="h-12 w-12 rounded-md" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    {
                      title: "React Meetup",
                      date: "Tomorrow, 6:00 PM",
                      type: "Community",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      title: "Project Deadline",
                      date: "Friday, 11:59 PM",
                      type: "Work",
                      color: "bg-red-100 text-red-700",
                    },
                    {
                      title: "TypeScript Workshop",
                      date: "Next Tuesday, 5:00 PM",
                      type: "Learning",
                      color: "bg-purple-100 text-purple-700",
                    },
                  ].map((event, i) => (
                    <div key={i} className="flex gap-3">
                      <div
                        className={`h-12 w-12 rounded-md ${event.color} flex items-center justify-center font-medium`}
                      >
                        {event.date.split(",")[0].slice(0, 3)}
                      </div>
                      <div>
                        <h4 className="font-medium">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.date}</p>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" size="sm" className="w-full">
                <Calendar className="h-4 w-4 mr-2" />
                View Calendar
              </Button>
            </CardFooter>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                Trending Topics
              </CardTitle>
              <CardDescription>Popular in your network</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Skeleton className="h-5 w-5" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {[
                    { name: "React Server Components", count: 1245 },
                    { name: "TypeScript 5.0", count: 982 },
                    { name: "Web Assembly", count: 879 },
                    { name: "CSS Container Queries", count: 654 },
                    { name: "AI Code Generation", count: 521 },
                  ].map((topic, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-muted-foreground font-medium">{i + 1}</span>
                      <span className="flex-1">{topic.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {topic.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="ghost" size="sm" className="w-full" asChild>
                <Link href="/explore/trending">
                  See More Trends <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Daily Challenge */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-muted-foreground" />
                Daily Challenge
              </CardTitle>
              <CardDescription>Keep your skills sharp</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ) : (
                <div className="space-y-3">
                  <h3 className="font-medium">Two Sum Problem</h3>
                  <p className="text-sm text-muted-foreground">
                    Given an array of integers, return indices of the two numbers such that they add up to a specific
                    target.
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Badge>Easy</Badge>
                    <span className="text-muted-foreground">Solved by 78% of users</span>
                  </div>
                  <Button className="w-full">Solve Challenge</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ChatOps Button */}
      <ChatOpsButton />
    </div>
  )
}

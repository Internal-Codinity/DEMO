"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Award, Zap, ShieldCheck, Target, Users, Code, Star, Medal, Crown } from "lucide-react"
import Link from "next/link"

// Types
interface User {
  id: string
  name: string
  username: string
  avatar: string
  points: number
  rank: number
  previousRank: number
  badges: BadgeType[]
  level: number
  memberSince: string
  streak: number
  contributions: number
  bio?: string
}

interface BadgeType {
  id: string
  name: string
  description: string
  icon: any
  level: "bronze" | "silver" | "gold" | "platinum"
}

// Mock data
const topUsers: User[] = [
  {
    id: "1",
    name: "Alice Chen",
    username: "alichen",
    avatar: "/placeholder.svg?height=100&width=100",
    points: 9750,
    rank: 1,
    previousRank: 1,
    level: 42,
    badges: [
      { id: "1", name: "Code Master", description: "Contributed to 100+ solutions", icon: Trophy, level: "gold" },
      { id: "2", name: "Streak Champion", description: "Maintained a 30-day streak", icon: Zap, level: "platinum" },
      { id: "3", name: "Problem Solver", description: "Solved 500+ problems", icon: Target, level: "platinum" },
    ],
    memberSince: "2020-05-15",
    streak: 85,
    contributions: 342,
    bio: "Full-stack developer with a passion for algorithms and optimization.",
  },
  {
    id: "2",
    name: "Bob Smith",
    username: "bobsmith",
    avatar: "/placeholder.svg?height=100&width=100",
    points: 8920,
    rank: 2,
    previousRank: 3,
    level: 38,
    badges: [
      { id: "4", name: "Top Contributor", description: "Top 5 contributor for 3 months", icon: Award, level: "gold" },
      {
        id: "5",
        name: "Solution Guru",
        description: "Provided 50+ accepted solutions",
        icon: ShieldCheck,
        level: "silver",
      },
    ],
    memberSince: "2021-01-23",
    streak: 42,
    contributions: 215,
    bio: "Backend developer specializing in system architecture and performance tuning.",
  },
  {
    id: "3",
    name: "Charlie Davis",
    username: "charlied",
    avatar: "/placeholder.svg?height=100&width=100",
    points: 8430,
    rank: 3,
    previousRank: 2,
    level: 36,
    badges: [
      { id: "6", name: "Mentor", description: "Helped 100+ community members", icon: Users, level: "gold" },
      { id: "7", name: "Code Reviewer", description: "Reviewed 200+ code submissions", icon: Code, level: "silver" },
    ],
    memberSince: "2020-11-08",
    streak: 28,
    contributions: 189,
    bio: "Frontend specialist and mentor, passionate about clean code and best practices.",
  },
  {
    id: "4",
    name: "Diana Rodriguez",
    username: "dianarodriguez",
    avatar: "/placeholder.svg?height=100&width=100",
    points: 7850,
    rank: 4,
    previousRank: 5,
    level: 34,
    badges: [
      { id: "8", name: "Rising Star", description: "Fastest growing contributor", icon: Star, level: "gold" },
      { id: "9", name: "Team Player", description: "Collaborated on 50+ projects", icon: Users, level: "bronze" },
    ],
    memberSince: "2022-03-12",
    streak: 15,
    contributions: 156,
    bio: "DevOps engineer with expertise in cloud infrastructure and automation.",
  },
  {
    id: "5",
    name: "Ethan Wilson",
    username: "ethanwilson",
    avatar: "/placeholder.svg?height=100&width=100",
    points: 7320,
    rank: 5,
    previousRank: 4,
    level: 32,
    badges: [
      { id: "10", name: "Consistent", description: "Active for 6+ months", icon: Medal, level: "silver" },
      { id: "11", name: "Helper", description: "Answered 100+ questions", icon: ShieldCheck, level: "bronze" },
    ],
    memberSince: "2021-07-19",
    streak: 22,
    contributions: 134,
    bio: "Mobile app developer focused on React Native and cross-platform solutions.",
  },
]

const getBadgeColor = (level: string) => {
  switch (level) {
    case "bronze":
      return "bg-amber-700 text-white"
    case "silver":
      return "bg-gray-400 text-white"
    case "gold":
      return "bg-yellow-500 text-white"
    case "platinum":
      return "bg-purple-600 text-white"
    default:
      return "bg-gray-200 text-gray-800"
  }
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-5 w-5 text-yellow-500" />
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />
    case 3:
      return <Award className="h-5 w-5 text-amber-700" />
    default:
      return null
  }
}

export default function LeaderboardPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">Top contributors in our developer community</p>
        </div>
        <Link href="/components/leaderboard/preview">
          <Button>View Interactive Preview</Button>
        </Link>
      </div>

      {/* Top 3 Podium */}
      <Card>
        <CardHeader>
          <CardTitle>Top Contributors</CardTitle>
          <CardDescription>Our most active and helpful community members</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-end gap-8 py-8">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <Avatar className="h-20 w-20 border-4 border-gray-400">
                  <AvatarImage src={topUsers[1].avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {topUsers[1].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gray-400 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  2
                </div>
              </div>
              <h3 className="mt-4 font-semibold text-center">{topUsers[1].name}</h3>
              <p className="text-muted-foreground text-sm">@{topUsers[1].username}</p>
              <p className="text-lg font-bold text-gray-600">{topUsers[1].points.toLocaleString()} pts</p>
              <Badge variant="outline" className="mt-2">
                Level {topUsers[1].level}
              </Badge>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center -mt-8">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-yellow-500">
                  <AvatarImage src={topUsers[0].avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {topUsers[0].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <Crown className="absolute -top-6 left-1/2 -translate-x-1/2 h-8 w-8 text-yellow-500" />
              </div>
              <h3 className="mt-4 font-semibold text-center">{topUsers[0].name}</h3>
              <p className="text-muted-foreground text-sm">@{topUsers[0].username}</p>
              <p className="text-xl font-bold text-yellow-600">{topUsers[0].points.toLocaleString()} pts</p>
              <Badge variant="outline" className="mt-2">
                Level {topUsers[0].level}
              </Badge>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <Avatar className="h-20 w-20 border-4 border-amber-700">
                  <AvatarImage src={topUsers[2].avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {topUsers[2].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  3
                </div>
              </div>
              <h3 className="mt-4 font-semibold text-center">{topUsers[2].name}</h3>
              <p className="text-muted-foreground text-sm">@{topUsers[2].username}</p>
              <p className="text-lg font-bold text-amber-700">{topUsers[2].points.toLocaleString()} pts</p>
              <Badge variant="outline" className="mt-2">
                Level {topUsers[2].level}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Full Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>Full Rankings</CardTitle>
          <CardDescription>Complete leaderboard with detailed user information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topUsers.map((user, index) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-12">
                    <span className="font-bold text-lg">{user.rank}</span>
                    {getRankIcon(user.rank)}
                  </div>
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{user.name}</h3>
                      <Badge variant="outline">Level {user.level}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">@{user.username}</p>
                    {user.bio && <p className="text-sm text-muted-foreground mt-1 max-w-md">{user.bio}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-bold text-lg">{user.points.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">points</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{user.streak}</p>
                    <p className="text-sm text-muted-foreground">day streak</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{user.contributions}</p>
                    <p className="text-sm text-muted-foreground">contributions</p>
                  </div>
                  <div className="flex gap-1">
                    {user.badges.slice(0, 3).map((badge) => {
                      const IconComponent = badge.icon
                      return (
                        <div
                          key={badge.id}
                          className={`p-1 rounded-full ${getBadgeColor(badge.level)}`}
                          title={`${badge.name}: ${badge.description}`}
                        >
                          <IconComponent className="h-4 w-4" />
                        </div>
                      )
                    })}
                    {user.badges.length > 3 && (
                      <div className="p-1 rounded-full bg-gray-200 text-gray-600">
                        <span className="text-xs font-bold">+{user.badges.length - 3}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Component Information */}
      <Card>
        <CardHeader>
          <CardTitle>Leaderboard Component</CardTitle>
          <CardDescription>A comprehensive ranking system for community engagement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Podium-style top 3 display</li>
                <li>• Detailed user rankings</li>
                <li>• Badge and achievement system</li>
                <li>• Streak tracking</li>
                <li>• Contribution metrics</li>
                <li>• Level progression</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Use Cases</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Community engagement</li>
                <li>• Gamification</li>
                <li>• User motivation</li>
                <li>• Recognition system</li>
                <li>• Competition tracking</li>
                <li>• Progress visualization</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

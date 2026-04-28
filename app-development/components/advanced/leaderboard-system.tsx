"use client"

import { useState } from "react"
import { Trophy, Medal, Crown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LeaderboardEntry {
  rank: number
  user: {
    name: string
    avatar: string
    title: string
  }
  score: number
  change: number
}

export default function LeaderboardSystem() {
  const [globalLeaderboard] = useState<LeaderboardEntry[]>([
    {
      rank: 1,
      user: { name: "Alex Chen", avatar: "/placeholder.svg?height=40&width=40", title: "Code Master" },
      score: 15420,
      change: 2,
    },
    {
      rank: 2,
      user: { name: "Sarah Kim", avatar: "/placeholder.svg?height=40&width=40", title: "Algorithm Ninja" },
      score: 14890,
      change: -1,
    },
    {
      rank: 3,
      user: { name: "Mike Johnson", avatar: "/placeholder.svg?height=40&width=40", title: "React Wizard" },
      score: 14250,
      change: 1,
    },
  ])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />
      default:
        return <span className="font-bold text-gray-600">#{rank}</span>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-600" />
          Leaderboards
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="global" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="global">Global</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="friends">Friends</TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="space-y-3">
            {globalLeaderboard.map((entry) => (
              <div key={entry.rank} className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="flex items-center justify-center w-8">{getRankIcon(entry.rank)}</div>

                <Avatar>
                  <AvatarImage src={entry.user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{entry.user.name[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h3 className="font-medium">{entry.user.name}</h3>
                  <p className="text-sm text-gray-600">{entry.user.title}</p>
                </div>

                <div className="text-right">
                  <p className="font-bold">{entry.score.toLocaleString()}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <TrendingUp className={`h-3 w-3 ${entry.change > 0 ? "text-green-500" : "text-red-500"}`} />
                    <span className={entry.change > 0 ? "text-green-500" : "text-red-500"}>
                      {entry.change > 0 ? "+" : ""}
                      {entry.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="weekly">
            <div className="text-center py-8 text-gray-500">Weekly leaderboard resets every Monday</div>
          </TabsContent>

          <TabsContent value="friends">
            <div className="text-center py-8 text-gray-500">Connect with friends to see their progress</div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Trophy, Star, Target, Zap, Gift, Crown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface UserStats {
  level: number
  xp: number
  xpToNext: number
  streak: number
  coins: number
  title: string
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
  unlocked: boolean
  progress: number
  maxProgress: number
}

export default function GamifiedLearningSystem() {
  const [userStats, setUserStats] = useState<UserStats>({
    level: 12,
    xp: 2450,
    xpToNext: 3000,
    streak: 7,
    coins: 1250,
    title: "Code Warrior",
  })

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "1",
      name: "First Steps",
      description: "Complete your first lesson",
      icon: "🎯",
      rarity: "common",
      unlocked: true,
      progress: 1,
      maxProgress: 1,
    },
    {
      id: "2",
      name: "Streak Master",
      description: "Maintain a 7-day learning streak",
      icon: "🔥",
      rarity: "rare",
      unlocked: true,
      progress: 7,
      maxProgress: 7,
    },
    {
      id: "3",
      name: "Code Ninja",
      description: "Solve 100 coding challenges",
      icon: "🥷",
      rarity: "epic",
      unlocked: false,
      progress: 67,
      maxProgress: 100,
    },
    {
      id: "4",
      name: "Legendary Coder",
      description: "Reach level 50",
      icon: "👑",
      rarity: "legendary",
      unlocked: false,
      progress: 12,
      maxProgress: 50,
    },
  ])

  const [dailyQuests] = useState([
    { id: "1", title: "Complete 3 lessons", progress: 2, max: 3, reward: 50 },
    { id: "2", title: "Solve 5 coding problems", progress: 3, max: 5, reward: 75 },
    { id: "3", title: "Help 2 community members", progress: 0, max: 2, reward: 100 },
  ])

  const getRarityColor = (rarity: Achievement["rarity"]) => {
    switch (rarity) {
      case "common":
        return "text-gray-600 border-gray-300"
      case "rare":
        return "text-blue-600 border-blue-300"
      case "epic":
        return "text-purple-600 border-purple-300"
      case "legendary":
        return "text-yellow-600 border-yellow-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* User Stats Overview */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">Level {userStats.level}</h2>
              <p className="text-blue-100">{userStats.title}</p>
            </div>
            <Crown className="h-8 w-8 text-yellow-300" />
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>XP Progress</span>
                <span>
                  {userStats.xp} / {userStats.xpToNext}
                </span>
              </div>
              <Progress value={(userStats.xp / userStats.xpToNext) * 100} className="h-2 bg-blue-400" />
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center gap-1">
                  <Zap className="h-4 w-4 text-yellow-300" />
                  <span className="font-bold">{userStats.streak}</span>
                </div>
                <p className="text-xs text-blue-100">Day Streak</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1">
                  <Gift className="h-4 w-4 text-yellow-300" />
                  <span className="font-bold">{userStats.coins}</span>
                </div>
                <p className="text-xs text-blue-100">Coins</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1">
                  <Trophy className="h-4 w-4 text-yellow-300" />
                  <span className="font-bold">{achievements.filter((a) => a.unlocked).length}</span>
                </div>
                <p className="text-xs text-blue-100">Achievements</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Quests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-6 w-6 text-green-600" />
            Daily Quests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {dailyQuests.map((quest) => (
              <div key={quest.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium">{quest.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Progress value={(quest.progress / quest.max) * 100} className="h-2 flex-1" />
                    <span className="text-sm text-gray-600">
                      {quest.progress}/{quest.max}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge variant="outline">+{quest.reward} XP</Badge>
                  {quest.progress === quest.max && <Button size="sm">Claim</Button>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-600" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`border-2 ${getRarityColor(achievement.rarity)} ${
                  achievement.unlocked ? "bg-green-50" : "bg-gray-50"
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{achievement.name}</h3>
                        <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>

                      {!achievement.unlocked && (
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progress</span>
                            <span>
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                          <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-1" />
                        </div>
                      )}

                      {achievement.unlocked && (
                        <div className="flex items-center gap-1 text-green-600">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="text-sm font-medium">Unlocked!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Challenge */}
      <Card className="border-2 border-purple-300 bg-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Zap className="h-6 w-6" />
            Weekly Challenge: Algorithm Master
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-purple-600 mb-4">
            Solve 20 algorithm problems this week to earn the "Algorithm Master" badge and 500 bonus XP!
          </p>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>12/20</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <Button className="ml-4">Start Challenge</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

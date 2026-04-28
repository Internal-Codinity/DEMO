"use client"

import { useState } from "react"
import { Trophy, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function AchievementHunter() {
  const [achievements] = useState([
    {
      id: "1",
      name: "Code Warrior",
      description: "Write 1000 lines of code",
      icon: "⚔️",
      progress: 750,
      max: 1000,
      unlocked: false,
      rarity: "epic",
    },
    {
      id: "2",
      name: "Bug Slayer",
      description: "Fix 50 bugs",
      icon: "🐛",
      progress: 50,
      max: 50,
      unlocked: true,
      rarity: "rare",
    },
  ])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-600" />
          Achievement Hunter
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="border rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium">{achievement.name}</h3>
                    <Badge variant={achievement.rarity === "epic" ? "destructive" : "default"}>
                      {achievement.rarity}
                    </Badge>
                    {achievement.unlocked && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                  {!achievement.unlocked && (
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>
                          {achievement.progress}/{achievement.max}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.max) * 100} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

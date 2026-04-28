"use client"

import { useState } from "react"
import { Users, Heart, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SocialAchievements() {
  const [socialStats] = useState({
    helpedUsers: 25,
    receivedThanks: 18,
    sharedProjects: 12,
    mentorSessions: 8,
  })

  const achievements = [
    {
      name: "Helper",
      description: "Help 10 community members",
      progress: socialStats.helpedUsers,
      target: 10,
      icon: "🤝",
      unlocked: true,
    },
    {
      name: "Mentor",
      description: "Complete 5 mentoring sessions",
      progress: socialStats.mentorSessions,
      target: 5,
      icon: "👨‍🏫",
      unlocked: true,
    },
    {
      name: "Sharer",
      description: "Share 20 projects",
      progress: socialStats.sharedProjects,
      target: 20,
      icon: "📤",
      unlocked: false,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-6 w-6 text-blue-600" />
          Social Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="font-bold text-lg">{socialStats.helpedUsers}</span>
            </div>
            <p className="text-sm text-gray-600">People Helped</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <MessageCircle className="h-4 w-4 text-blue-500" />
              <span className="font-bold text-lg">{socialStats.receivedThanks}</span>
            </div>
            <p className="text-sm text-gray-600">Thanks Received</p>
          </div>
        </div>

        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <div key={index} className="border rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-medium">{achievement.name}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  <div className="text-xs text-gray-500 mt-1">
                    {achievement.progress}/{achievement.target}
                  </div>
                </div>
                {achievement.unlocked && <Badge variant="default">Unlocked</Badge>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

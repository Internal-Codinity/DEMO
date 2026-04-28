"use client"

import { useState } from "react"
import { Swords, Users, Clock, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function CodingBattlesArena() {
  const [activeBattles] = useState([
    {
      id: "1",
      title: "Algorithm Showdown",
      participants: 8,
      timeLeft: "5:23",
      difficulty: "Medium",
      prize: "500 XP",
    },
    {
      id: "2",
      title: "React Masters",
      participants: 12,
      timeLeft: "12:45",
      difficulty: "Hard",
      prize: "1000 XP",
    },
  ])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Swords className="h-6 w-6 text-red-600" />
          Coding Battles Arena
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeBattles.map((battle) => (
            <Card key={battle.id} className="border-2 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{battle.title}</h3>
                  <Badge variant="destructive">{battle.difficulty}</Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{battle.participants} fighters</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{battle.timeLeft}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    <span>{battle.prize}</span>
                  </div>
                </div>

                <Button className="w-full">Join Battle</Button>
              </CardContent>
            </Card>
          ))}

          <Button variant="outline" className="w-full">
            Create New Battle
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

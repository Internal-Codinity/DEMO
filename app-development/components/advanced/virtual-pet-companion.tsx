"use client"

import { useState } from "react"
import { Heart, Zap, Star, Gift } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface Pet {
  name: string
  type: string
  level: number
  happiness: number
  energy: number
  experience: number
  maxExperience: number
}

export default function VirtualPetCompanion() {
  const [pet, setPet] = useState<Pet>({
    name: "CodeBuddy",
    type: "🐱",
    level: 5,
    happiness: 85,
    energy: 70,
    experience: 450,
    maxExperience: 500,
  })

  const [lastFed, setLastFed] = useState<Date>(new Date())

  const feedPet = () => {
    setPet((prev) => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 15),
      energy: Math.min(100, prev.energy + 10),
    }))
    setLastFed(new Date())
  }

  const playWithPet = () => {
    setPet((prev) => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 20),
      energy: Math.max(0, prev.energy - 15),
      experience: prev.experience + 25,
    }))
  }

  const getPetMood = () => {
    if (pet.happiness > 80) return "😸 Happy"
    if (pet.happiness > 60) return "😊 Content"
    if (pet.happiness > 40) return "😐 Neutral"
    if (pet.happiness > 20) return "😔 Sad"
    return "😿 Very Sad"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-pink-600" />
          Virtual Pet Companion
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-6">
          <div className="text-6xl mb-2">{pet.type}</div>
          <h3 className="text-xl font-bold">{pet.name}</h3>
          <Badge variant="outline">Level {pet.level}</Badge>
          <p className="text-sm text-gray-600 mt-1">{getPetMood()}</p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4 text-red-500" />
                Happiness
              </span>
              <span>{pet.happiness}%</span>
            </div>
            <Progress value={pet.happiness} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-yellow-500" />
                Energy
              </span>
              <span>{pet.energy}%</span>
            </div>
            <Progress value={pet.energy} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 text-blue-500" />
                Experience
              </span>
              <span>
                {pet.experience}/{pet.maxExperience}
              </span>
            </div>
            <Progress value={(pet.experience / pet.maxExperience) * 100} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button onClick={feedPet} variant="outline">
              <Gift className="h-4 w-4 mr-2" />
              Feed
            </Button>
            <Button onClick={playWithPet} variant="outline">
              <Heart className="h-4 w-4 mr-2" />
              Play
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600">
            Your pet grows stronger as you learn! Complete lessons to earn treats.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

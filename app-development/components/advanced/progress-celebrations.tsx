"use client"

import { useState } from "react"
import { PartyPopperIcon as Party, Gift } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Celebration {
  id: string
  type: "level_up" | "achievement" | "streak" | "milestone"
  title: string
  description: string
  reward: string
  animation: string
}

export default function ProgressCelebrations() {
  const [activeCelebration, setActiveCelebration] = useState<Celebration | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)

  const mockCelebration: Celebration = {
    id: "1",
    type: "level_up",
    title: "Level Up!",
    description: "You've reached Level 13!",
    reward: "+500 XP Bonus",
    animation: "🎉",
  }

  const triggerCelebration = () => {
    setActiveCelebration(mockCelebration)
    setShowConfetti(true)
    setTimeout(() => {
      setShowConfetti(false)
    }, 3000)
  }

  const dismissCelebration = () => {
    setActiveCelebration(null)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Party className="h-6 w-6 text-purple-600" />
            Progress Celebrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={triggerCelebration}>Trigger Sample Celebration</Button>
        </CardContent>
      </Card>

      {activeCelebration && (
        <Card className="border-4 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 relative overflow-hidden">
          {showConfetti && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="animate-bounce text-4xl absolute top-2 left-4">🎉</div>
              <div className="animate-bounce text-4xl absolute top-4 right-8 animation-delay-200">🎊</div>
              <div className="animate-bounce text-4xl absolute bottom-4 left-8 animation-delay-400">✨</div>
              <div className="animate-bounce text-4xl absolute bottom-2 right-4 animation-delay-600">🌟</div>
            </div>
          )}

          <CardContent className="p-6 text-center relative z-10">
            <div className="text-6xl mb-4">{activeCelebration.animation}</div>
            <h2 className="text-2xl font-bold text-yellow-700 mb-2">{activeCelebration.title}</h2>
            <p className="text-lg text-yellow-600 mb-4">{activeCelebration.description}</p>
            <div className="bg-white rounded-lg p-3 mb-4 inline-block">
              <div className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-purple-600" />
                <span className="font-medium">{activeCelebration.reward}</span>
              </div>
            </div>
            <Button onClick={dismissCelebration} className="bg-yellow-600 hover:bg-yellow-700">
              Awesome! Continue Learning
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Code, Rocket, Sparkles, Brain, Coffee } from "lucide-react"
import { cn } from "@/lib/utils"

const welcomeMessages = [
  {
    title: "Welcome to DevBits!",
    message: "Share your coding journey, connect with developers, and showcase your skills.",
    icon: Code,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Ready to code?",
    message: "Track your progress, share your achievements, and grow your developer portfolio.",
    icon: Rocket,
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Hello, Developer!",
    message: "Document your coding wins, connect with peers, and build your reputation.",
    icon: Sparkles,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Coding is a journey",
    message: "Share your learnings, challenges, and victories with the developer community.",
    icon: Brain,
    gradient: "from-green-500 to-emerald-400",
  },
  {
    title: "Let's build together",
    message: "Join thousands of developers documenting their progress and sharing knowledge.",
    icon: Coffee,
    gradient: "from-rose-500 to-red-500",
  },
]

export function WelcomeMessage() {
  const [visible, setVisible] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)
  const [animation, setAnimation] = useState<"in" | "out" | null>("in")

  // Get a random welcome message on initial load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * welcomeMessages.length)
    setMessageIndex(randomIndex)
  }, [])

  // Handle dismissing the welcome message
  const dismissMessage = () => {
    setAnimation("out")
    setTimeout(() => {
      setVisible(false)
      // Store in localStorage so it doesn't show again in this session
      localStorage.setItem("welcomeMessageDismissed", "true")
    }, 500)
  }

  // Check if the message was previously dismissed
  useEffect(() => {
    const isDismissed = localStorage.getItem("welcomeMessageDismissed") === "true"
    if (isDismissed) {
      setVisible(false)
    }
  }, [])

  // If the message is not visible, don't render anything
  if (!visible) return null

  const currentMessage = welcomeMessages[messageIndex]
  const Icon = currentMessage.icon

  return (
    <div
      className={cn(
        "container mx-auto px-4 py-4 transition-all duration-500",
        animation === "in" ? "animate-slide-down opacity-100" : "animate-slide-up opacity-0",
      )}
    >
      <Card className={cn("overflow-hidden border-0 shadow-lg", `bg-gradient-to-r ${currentMessage.gradient}`)}>
        <CardContent className="p-4 text-white relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 text-white hover:bg-white/20"
            onClick={dismissMessage}
          >
            <X className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold">{currentMessage.title}</h3>
              <p className="text-sm text-white/90">{currentMessage.message}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Zap, X, Users, Trophy } from "lucide-react"

export function MotivationBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentMessage, setCurrentMessage] = useState(0)

  const messages = [
    {
      title: "You're making great progress!",
      description: "You're just 2 days away from completing the React Fundamentals module.",
      icon: Zap,
    },
    {
      title: "Join the community!",
      description: "120 other developers are learning GraphQL this week. Join the discussion!",
      icon: Users,
    },
    {
      title: "Keep your streak going!",
      description: "You've been coding for 12 days in a row. Keep it up!",
      icon: Trophy,
    },
  ]

  useEffect(() => {
    // Show banner after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const dismissBanner = () => {
    setIsVisible(false)
    // Show next message after 60 seconds
    setTimeout(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length)
      setIsVisible(true)
    }, 60000)
  }

  if (!isVisible) return null

  const message = messages[currentMessage]

  return (
    <div className="container my-4">
      <Alert className="bg-primary/5 border-primary/20">
        <message.icon className="h-4 w-4 text-primary" />
        <AlertTitle>{message.title}</AlertTitle>
        <AlertDescription className="flex items-center justify-between">
          <span>{message.description}</span>
          <Button variant="ghost" size="icon" onClick={dismissBanner} className="h-6 w-6">
            <X className="h-4 w-4" />
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  )
}

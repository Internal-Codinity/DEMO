"use client"

import { useState } from "react"
import { Users, MessageCircle, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AIStudyBuddy() {
  const [studySession, setStudySession] = useState(false)

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600" />
            AI Study Buddy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Avatar>
              <AvatarImage src="/placeholder.svg?height=40&width=40" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">Study Companion</h3>
              <p className="text-sm text-gray-600">Ready to help you learn!</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button onClick={() => setStudySession(true)}>
              <MessageCircle className="h-4 w-4 mr-2" />
              Start Session
            </Button>
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Study
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

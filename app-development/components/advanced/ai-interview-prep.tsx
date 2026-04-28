"use client"

import { useState } from "react"
import { Briefcase, Play, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AIInterviewPrep() {
  const [currentQuestion, setCurrentQuestion] = useState("")
  const [isRecording, setIsRecording] = useState(false)

  const questions = [
    "Explain the difference between let, const, and var",
    "What is closure in JavaScript?",
    "How does React's virtual DOM work?",
  ]

  const startInterview = () => {
    setCurrentQuestion(questions[0])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-purple-600" />
          AI Interview Prep
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentQuestion ? (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded">
              <h3 className="font-medium mb-2">Question:</h3>
              <p>{currentQuestion}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setIsRecording(!isRecording)} variant={isRecording ? "destructive" : "default"}>
                {isRecording ? "Stop Recording" : "Start Recording"}
              </Button>
              <Button variant="outline">
                <CheckCircle className="h-4 w-4 mr-2" />
                Next Question
              </Button>
            </div>
          </div>
        ) : (
          <Button onClick={startInterview}>
            <Play className="h-4 w-4 mr-2" />
            Start Mock Interview
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Brain, Star, Target, Award, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface MentorPersonality {
  id: string
  name: string
  avatar: string
  style: string
  description: string
  specialties: string[]
}

interface LearningGoal {
  id: string
  title: string
  description: string
  progress: number
  difficulty: "beginner" | "intermediate" | "advanced"
  estimatedTime: string
  skills: string[]
}

export default function AICodeMentor() {
  const [selectedMentor, setSelectedMentor] = useState<string>("alex")
  const [currentGoals, setCurrentGoals] = useState<LearningGoal[]>([])
  const [mentorResponse, setMentorResponse] = useState<string>("")
  const [isThinking, setIsThinking] = useState(false)

  const mentors: MentorPersonality[] = [
    {
      id: "alex",
      name: "Alex the Encourager",
      avatar: "/placeholder.svg?height=40&width=40",
      style: "Supportive & Patient",
      description: "Perfect for beginners who need confidence building",
      specialties: ["JavaScript", "React", "Web Development"],
    },
    {
      id: "sarah",
      name: "Sarah the Challenger",
      avatar: "/placeholder.svg?height=40&width=40",
      style: "Direct & Demanding",
      description: "Pushes you to excel with tough love approach",
      specialties: ["Algorithms", "System Design", "Performance"],
    },
    {
      id: "mike",
      name: "Mike the Creative",
      avatar: "/placeholder.svg?height=40&width=40",
      style: "Innovative & Fun",
      description: "Makes learning enjoyable with creative projects",
      specialties: ["UI/UX", "Creative Coding", "Game Development"],
    },
  ]

  const goals: LearningGoal[] = [
    {
      id: "1",
      title: "Master React Hooks",
      description: "Learn useState, useEffect, and custom hooks",
      progress: 65,
      difficulty: "intermediate",
      estimatedTime: "2 weeks",
      skills: ["React", "JavaScript", "State Management"],
    },
    {
      id: "2",
      title: "Build a Full-Stack App",
      description: "Create a complete application with backend",
      progress: 30,
      difficulty: "advanced",
      estimatedTime: "6 weeks",
      skills: ["Node.js", "Database", "API Design"],
    },
    {
      id: "3",
      title: "Algorithm Mastery",
      description: "Solve 100 coding problems",
      progress: 45,
      difficulty: "intermediate",
      estimatedTime: "4 weeks",
      skills: ["Data Structures", "Algorithms", "Problem Solving"],
    },
  ]

  useEffect(() => {
    setCurrentGoals(goals)
  }, [])

  const askMentor = async (question: string) => {
    setIsThinking(true)

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mentor = mentors.find((m) => m.id === selectedMentor)
    const responses = {
      alex: "I believe in you! 🌟 This is a great question. Let me break it down step by step...",
      sarah: "Good question, but you should already know this. Let's dive deep into the fundamentals...",
      mike: "Awesome! Let's make this fun with a creative approach. Imagine we're building a game...",
    }

    setMentorResponse(responses[selectedMentor as keyof typeof responses])
    setIsThinking(false)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            AI Code Mentor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="mentors" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mentors">Choose Mentor</TabsTrigger>
              <TabsTrigger value="goals">Learning Goals</TabsTrigger>
              <TabsTrigger value="chat">Chat Session</TabsTrigger>
            </TabsList>

            <TabsContent value="mentors" className="space-y-4">
              <div className="grid gap-4">
                {mentors.map((mentor) => (
                  <Card
                    key={mentor.id}
                    className={`cursor-pointer transition-all ${
                      selectedMentor === mentor.id ? "border-purple-500 bg-purple-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setSelectedMentor(mentor.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={mentor.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold">{mentor.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{mentor.style}</p>
                          <p className="text-sm mb-3">{mentor.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {mentor.specialties.map((specialty) => (
                              <Badge key={specialty} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        {selectedMentor === mentor.id && <Star className="h-5 w-5 text-yellow-500 fill-current" />}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="goals" className="space-y-4">
              <div className="space-y-4">
                {currentGoals.map((goal) => (
                  <Card key={goal.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{goal.title}</h3>
                          <p className="text-sm text-gray-600">{goal.description}</p>
                        </div>
                        <Badge
                          variant={
                            goal.difficulty === "beginner"
                              ? "secondary"
                              : goal.difficulty === "intermediate"
                                ? "default"
                                : "destructive"
                          }
                        >
                          {goal.difficulty}
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span>{goal.progress}%</span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            <span>{goal.estimatedTime}</span>
                          </div>
                          <Button size="sm" onClick={() => askMentor(`Help me with ${goal.title}`)}>
                            Get Help
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {goal.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="chat" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={mentors.find((m) => m.id === selectedMentor)?.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{mentors.find((m) => m.id === selectedMentor)?.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{mentors.find((m) => m.id === selectedMentor)?.name}</h3>
                      <p className="text-sm text-gray-600">{mentors.find((m) => m.id === selectedMentor)?.style}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mentorResponse && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p>{mentorResponse}</p>
                    </div>
                  )}

                  {isThinking && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm">Your mentor is thinking...</span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={() => askMentor("How do I improve my coding skills?")}>
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Ask for Advice
                    </Button>
                    <Button variant="outline" onClick={() => askMentor("Review my latest code")}>
                      <Award className="h-4 w-4 mr-2" />
                      Code Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

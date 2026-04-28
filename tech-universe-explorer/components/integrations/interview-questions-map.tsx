"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Progress } from "@/components/ui/progress"
import { Search, Brain, Code, Users, Clock, CheckCircle, RotateCcw } from "lucide-react"
import type { Node } from "@/lib/types"

interface InterviewQuestionsMapProps {
  nodes: Node[]
}

interface Question {
  id: string
  question: string
  answer: string
  difficulty: "easy" | "medium" | "hard"
  category: "technical" | "behavioral" | "system-design" | "coding"
  technology: string
  company?: string
  frequency: number // 1-10 scale
  timeToAnswer: number // in minutes
  tags: string[]
  hints?: string[]
  followUp?: string[]
}

interface QuizSession {
  id: string
  questions: Question[]
  currentIndex: number
  answers: Record<string, { answer: string; correct: boolean; timeSpent: number }>
  startTime: number
  completed: boolean
}

export function InterviewQuestionsMap({ nodes }: InterviewQuestionsMapProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [questions, setQuestions] = useState<Question[]>([])
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTech, setSelectedTech] = useState<string>("")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [activeTab, setActiveTab] = useState("browse")
  const [quizSession, setQuizSession] = useState<QuizSession | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [userAnswer, setUserAnswer] = useState("")

  // Generate mock interview questions based on nodes
  useEffect(() => {
    if (!nodes || nodes.length === 0) return

    const techNodes = nodes.filter(
      (node) => node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool",
    )

    const companies = [
      "Google",
      "Meta",
      "Amazon",
      "Microsoft",
      "Apple",
      "Netflix",
      "Uber",
      "Airbnb",
      "Stripe",
      "Spotify",
    ]

    const generatedQuestions: Question[] = []

    techNodes.forEach((node) => {
      // Technical questions
      const technicalQuestions = [
        {
          question: `What are the key features of ${node.label}?`,
          answer: `${node.label} is known for its ${node.description?.split(" ").slice(0, 10).join(" ") || "powerful capabilities"}. Key features include performance optimization, developer experience, and robust ecosystem support.`,
          difficulty: "easy" as const,
          category: "technical" as const,
          frequency: 8,
          timeToAnswer: 3,
          tags: ["fundamentals", "features"],
          hints: [`Think about what makes ${node.label} unique`, "Consider its main use cases"],
        },
        {
          question: `How would you optimize performance in a ${node.label} application?`,
          answer: `Performance optimization in ${node.label} involves several strategies: code splitting, lazy loading, caching, minimizing bundle size, and using performance monitoring tools. Specific techniques depend on the application architecture.`,
          difficulty: "medium" as const,
          category: "technical" as const,
          frequency: 7,
          timeToAnswer: 5,
          tags: ["performance", "optimization"],
          hints: ["Consider both runtime and build-time optimizations", "Think about caching strategies"],
        },
        {
          question: `Explain the architecture patterns commonly used with ${node.label}`,
          answer: `Common architecture patterns include MVC, MVP, MVVM, Component-based architecture, and Microservices. The choice depends on application complexity, team size, and scalability requirements.`,
          difficulty: "hard" as const,
          category: "system-design" as const,
          frequency: 6,
          timeToAnswer: 8,
          tags: ["architecture", "patterns", "design"],
          hints: ["Think about separation of concerns", "Consider scalability requirements"],
        },
      ]

      // Coding questions
      const codingQuestions = [
        {
          question: `Write a function in ${node.label} that implements a common algorithm`,
          answer: `Here's an example implementation: [Code would be provided based on the specific technology and algorithm requested]`,
          difficulty: "medium" as const,
          category: "coding" as const,
          frequency: 9,
          timeToAnswer: 15,
          tags: ["algorithms", "implementation"],
          hints: ["Start with the basic algorithm", "Consider edge cases", "Think about time complexity"],
        },
        {
          question: `How would you implement error handling in ${node.label}?`,
          answer: `Error handling involves try-catch blocks, proper error propagation, logging, and user-friendly error messages. Best practices include failing fast, providing meaningful error messages, and implementing proper recovery mechanisms.`,
          difficulty: "medium" as const,
          category: "coding" as const,
          frequency: 7,
          timeToAnswer: 10,
          tags: ["error-handling", "best-practices"],
          hints: ["Think about different types of errors", "Consider user experience"],
        },
      ]

      // Behavioral questions related to the technology
      const behavioralQuestions = [
        {
          question: `Tell me about a challenging project you worked on using ${node.label}`,
          answer: `This is a behavioral question where you should use the STAR method (Situation, Task, Action, Result) to describe a specific project, the challenges faced, your approach to solving them, and the outcomes achieved.`,
          difficulty: "medium" as const,
          category: "behavioral" as const,
          frequency: 8,
          timeToAnswer: 5,
          tags: ["experience", "problem-solving"],
          hints: ["Use the STAR method", "Be specific about your contributions", "Mention measurable results"],
        },
        {
          question: `How do you stay updated with ${node.label} developments?`,
          answer: `Staying updated involves following official documentation, participating in community forums, attending conferences, reading technical blogs, contributing to open source projects, and experimenting with new features.`,
          difficulty: "easy" as const,
          category: "behavioral" as const,
          frequency: 6,
          timeToAnswer: 3,
          tags: ["learning", "community"],
          hints: ["Mention specific resources", "Show continuous learning mindset"],
        },
      ]

      // Add questions for this technology
      const allQuestions = [...technicalQuestions, ...codingQuestions, ...behavioralQuestions]

      allQuestions.forEach((q, index) => {
        generatedQuestions.push({
          id: `${node.id}-${index}`,
          ...q,
          technology: node.label,
          company: companies[Math.floor(Math.random() * companies.length)],
          followUp: [
            "Can you elaborate on that approach?",
            "What alternatives did you consider?",
            "How would you handle edge cases?",
          ],
        })
      })
    })

    // Add some general questions
    const generalQuestions: Question[] = [
      {
        id: "general-1",
        question: "Design a system that can handle millions of users",
        answer:
          "This requires considering load balancing, database sharding, caching layers, CDNs, microservices architecture, and monitoring. Key components include API gateways, message queues, and auto-scaling infrastructure.",
        difficulty: "hard",
        category: "system-design",
        technology: "System Design",
        frequency: 9,
        timeToAnswer: 20,
        tags: ["scalability", "architecture", "distributed-systems"],
        hints: [
          "Start with requirements gathering",
          "Consider scalability bottlenecks",
          "Think about data consistency",
        ],
      },
      {
        id: "general-2",
        question: "How do you approach debugging a production issue?",
        answer:
          "Systematic debugging involves reproducing the issue, checking logs, monitoring metrics, isolating the problem, implementing fixes, and preventing future occurrences through improved testing and monitoring.",
        difficulty: "medium",
        category: "technical",
        technology: "General",
        frequency: 8,
        timeToAnswer: 5,
        tags: ["debugging", "production", "troubleshooting"],
        hints: ["Think about systematic approaches", "Consider impact on users", "Mention monitoring tools"],
      },
    ]

    generatedQuestions.push(...generalQuestions)

    // Sort by frequency (most common first)
    generatedQuestions.sort((a, b) => b.frequency - a.frequency)

    setQuestions(generatedQuestions)
    setFilteredQuestions(generatedQuestions)
    setIsLoading(false)
  }, [nodes])

  // Filter questions based on search and filters
  useEffect(() => {
    if (questions.length === 0) return

    let filtered = [...questions]

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (q) =>
          q.question.toLowerCase().includes(query) ||
          q.technology.toLowerCase().includes(query) ||
          q.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    // Filter by technology
    if (selectedTech) {
      filtered = filtered.filter((q) => q.technology === selectedTech)
    }

    // Filter by difficulty
    if (selectedDifficulty) {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty)
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((q) => q.category === selectedCategory)
    }

    setFilteredQuestions(filtered)
  }, [questions, searchQuery, selectedTech, selectedDifficulty, selectedCategory])

  // Start a quiz session
  const startQuiz = (questionCount = 10) => {
    const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random())
    const selectedQuestions = shuffled.slice(0, Math.min(questionCount, filteredQuestions.length))

    const session: QuizSession = {
      id: `quiz-${Date.now()}`,
      questions: selectedQuestions,
      currentIndex: 0,
      answers: {},
      startTime: Date.now(),
      completed: false,
    }

    setQuizSession(session)
    setActiveTab("quiz")
    setShowAnswer(false)
    setUserAnswer("")
  }

  // Submit answer in quiz
  const submitAnswer = () => {
    if (!quizSession) return

    const currentQuestion = quizSession.questions[quizSession.currentIndex]
    const timeSpent = Math.round((Date.now() - quizSession.startTime) / 1000 / 60) // minutes

    // Simple answer evaluation (in real app, this would be more sophisticated)
    const correct =
      userAnswer.toLowerCase().includes(currentQuestion.technology.toLowerCase()) || userAnswer.length > 20 // Basic heuristic

    const updatedSession = {
      ...quizSession,
      answers: {
        ...quizSession.answers,
        [currentQuestion.id]: {
          answer: userAnswer,
          correct,
          timeSpent,
        },
      },
    }

    setQuizSession(updatedSession)
    setShowAnswer(true)
  }

  // Next question in quiz
  const nextQuestion = () => {
    if (!quizSession) return

    if (quizSession.currentIndex < quizSession.questions.length - 1) {
      setQuizSession({
        ...quizSession,
        currentIndex: quizSession.currentIndex + 1,
      })
      setShowAnswer(false)
      setUserAnswer("")
    } else {
      // Quiz completed
      setQuizSession({
        ...quizSession,
        completed: true,
      })
    }
  }

  // Get unique technologies
  const technologies = Array.from(new Set(questions.map((q) => q.technology))).sort()

  // Get difficulty color
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-500 border-green-500"
      case "medium":
        return "text-yellow-500 border-yellow-500"
      case "hard":
        return "text-red-500 border-red-500"
      default:
        return "text-gray-500 border-gray-500"
    }
  }

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "technical":
        return <Brain className="h-4 w-4" />
      case "coding":
        return <Code className="h-4 w-4" />
      case "behavioral":
        return <Users className="h-4 w-4" />
      case "system-design":
        return <Brain className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Interview Questions Map</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search questions..."
                className="pl-8 w-[200px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        <CardDescription>Practice interview questions for different technologies and roles</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="browse" className="w-full" onValueChange={setActiveTab}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <TabsList>
              <TabsTrigger value="browse" className="flex items-center gap-1">
                <Search className="h-4 w-4" />
                <span>Browse</span>
              </TabsTrigger>
              <TabsTrigger value="quiz" className="flex items-center gap-1">
                <Brain className="h-4 w-4" />
                <span>Practice Quiz</span>
              </TabsTrigger>
              <TabsTrigger value="stats" className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                <span>Statistics</span>
              </TabsTrigger>
            </TabsList>

            {activeTab === "browse" && (
              <div className="flex flex-wrap gap-2">
                <Select value={selectedTech} onValueChange={setSelectedTech}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Technology" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Technologies</SelectItem>
                    {technologies.map((tech) => (
                      <SelectItem key={tech} value={tech}>
                        {tech}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="coding">Coding</SelectItem>
                    <SelectItem value="behavioral">Behavioral</SelectItem>
                    <SelectItem value="system-design">System Design</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={() => startQuiz(10)} className="flex items-center gap-1">
                  <Brain className="h-4 w-4" />
                  Start Quiz
                </Button>
              </div>
            )}
          </div>

          <TabsContent value="browse" className="mt-0">
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Card key={i} className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <div className="flex gap-2">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredQuestions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No questions match your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedTech("")
                    setSelectedDifficulty("")
                    setSelectedCategory("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <motion.div
                    key={question.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <h3 className="text-lg font-semibold flex-1 pr-4">{question.question}</h3>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge variant="outline" className={getDifficultyColor(question.difficulty)}>
                              {question.difficulty}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              {getCategoryIcon(question.category)}
                              {question.category}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Code className="h-4 w-4" />
                            {question.technology}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {question.timeToAnswer} min
                          </span>
                          {question.company && (
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {question.company}
                            </span>
                          )}
                          <span>Frequency: {question.frequency}/10</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {question.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <details className="group">
                          <summary className="cursor-pointer text-sm font-medium text-primary hover:underline">
                            View Answer & Hints
                          </summary>
                          <div className="mt-3 space-y-3 pl-4 border-l-2 border-primary/20">
                            <div>
                              <h4 className="font-medium text-sm mb-1">Answer:</h4>
                              <p className="text-sm text-muted-foreground">{question.answer}</p>
                            </div>
                            {question.hints && (
                              <div>
                                <h4 className="font-medium text-sm mb-1">Hints:</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {question.hints.map((hint, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                      <span className="text-primary">•</span>
                                      <span>{hint}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {question.followUp && (
                              <div>
                                <h4 className="font-medium text-sm mb-1">Follow-up Questions:</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {question.followUp.map((followUp, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                      <span className="text-primary">•</span>
                                      <span>{followUp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </details>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="quiz" className="mt-0">
            {!quizSession ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <Brain className="h-16 w-16 text-muted-foreground" />
                <h3 className="text-xl font-semibold">Ready to Practice?</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Test your knowledge with a curated set of interview questions. Choose your preferences and start
                  practicing!
                </p>
                <div className="flex gap-2">
                  <Button onClick={() => startQuiz(5)}>Quick Quiz (5 questions)</Button>
                  <Button onClick={() => startQuiz(10)} variant="outline">
                    Standard Quiz (10 questions)
                  </Button>
                  <Button onClick={() => startQuiz(20)} variant="outline">
                    Extended Quiz (20 questions)
                  </Button>
                </div>
              </div>
            ) : quizSession.completed ? (
              <div className="space-y-6">
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold">Quiz Completed!</h3>
                  <p className="text-muted-foreground">Great job! Here&apos;s how you performed:</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="text-center p-4">
                    <div className="text-2xl font-bold text-green-500">
                      {Object.values(quizSession.answers).filter((a) => a.correct).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Correct Answers</div>
                  </Card>
                  <Card className="text-center p-4">
                    <div className="text-2xl font-bold text-blue-500">{quizSession.questions.length}</div>
                    <div className="text-sm text-muted-foreground">Total Questions</div>
                  </Card>
                  <Card className="text-center p-4">
                    <div className="text-2xl font-bold text-purple-500">
                      {Math.round(
                        (Object.values(quizSession.answers).filter((a) => a.correct).length /
                          quizSession.questions.length) *
                          100,
                      )}
                      %
                    </div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </Card>
                </div>

                <div className="flex justify-center gap-2">
                  <Button onClick={() => startQuiz(10)}>
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Try Again
                  </Button>
                  <Button variant="outline" onClick={() => setQuizSession(null)}>
                    Back to Browse
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      Question {quizSession.currentIndex + 1} of {quizSession.questions.length}
                    </span>
                    <Progress
                      value={(quizSession.currentIndex / quizSession.questions.length) * 100}
                      className="w-32"
                    />
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setQuizSession(null)}>
                    Exit Quiz
                  </Button>
                </div>

                {(() => {
                  const currentQuestion = quizSession.questions[quizSession.currentIndex]
                  return (
                    <Card className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                          <Badge variant="outline" className={getDifficultyColor(currentQuestion.difficulty)}>
                            {currentQuestion.difficulty}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            {getCategoryIcon(currentQuestion.category)}
                            {currentQuestion.category}
                          </Badge>
                          <Badge variant="secondary">{currentQuestion.technology}</Badge>
                        </div>

                        <h3 className="text-xl font-semibold">{currentQuestion.question}</h3>

                        {!showAnswer ? (
                          <div className="space-y-4">
                            <textarea
                              className="w-full min-h-[120px] p-3 border rounded-md resize-none"
                              placeholder="Type your answer here..."
                              value={userAnswer}
                              onChange={(e) => setUserAnswer(e.target.value)}
                            ></textarea>
                            <div className="flex justify-between">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                Suggested time: {currentQuestion.timeToAnswer} minutes
                              </div>
                              <Button onClick={submitAnswer} disabled={!userAnswer.trim()}>
                                Submit Answer
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="p-4 bg-muted rounded-md">
                              <h4 className="font-medium mb-2">Your Answer:</h4>
                              <p className="text-sm">{userAnswer}</p>
                            </div>

                            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
                              <h4 className="font-medium mb-2 text-green-800">Sample Answer:</h4>
                              <p className="text-sm text-green-700">{currentQuestion.answer}</p>
                            </div>

                            {currentQuestion.hints && (
                              <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                                <h4 className="font-medium mb-2 text-blue-800">Hints:</h4>
                                <ul className="text-sm text-blue-700 space-y-1">
                                  {currentQuestion.hints.map((hint, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                      <span>•</span>
                                      <span>{hint}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="flex justify-end">
                              <Button onClick={nextQuestion}>
                                {quizSession.currentIndex < quizSession.questions.length - 1
                                  ? "Next Question"
                                  : "Finish Quiz"}
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  )
                })()}
              </div>
            )}
          </TabsContent>

          <TabsContent value="stats" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-blue-500">{questions.length}</div>
                <div className="text-sm text-muted-foreground">Total Questions</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-green-500">{technologies.length}</div>
                <div className="text-sm text-muted-foreground">Technologies Covered</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-purple-500">
                  {questions.filter((q) => q.difficulty === "hard").length}
                </div>
                <div className="text-sm text-muted-foreground">Hard Questions</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-amber-500">
                  {Math.round(questions.reduce((acc, q) => acc + q.frequency, 0) / questions.length)}
                </div>
                <div className="text-sm text-muted-foreground">Avg Frequency</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Questions by Technology</h3>
                <div className="space-y-2">
                  {technologies.slice(0, 10).map((tech) => {
                    const count = questions.filter((q) => q.technology === tech).length
                    const percentage = (count / questions.length) * 100
                    return (
                      <div key={tech} className="flex items-center justify-between">
                        <span className="text-sm">{tech}</span>
                        <div className="flex items-center gap-2">
                          <Progress value={percentage} className="w-20" />
                          <span className="text-xs text-muted-foreground w-8">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Questions by Difficulty</h3>
                <div className="space-y-2">
                  {["easy", "medium", "hard"].map((difficulty) => {
                    const count = questions.filter((q) => q.difficulty === difficulty).length
                    const percentage = (count / questions.length) * 100
                    return (
                      <div key={difficulty} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{difficulty}</span>
                        <div className="flex items-center gap-2">
                          <Progress value={percentage} className="w-20" />
                          <span className="text-xs text-muted-foreground w-8">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

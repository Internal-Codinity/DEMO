"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RotateCcw, Brain, Zap, CheckCircle } from "lucide-react"

interface Flashcard {
  id: string
  front: string
  back: string
  difficulty: "easy" | "medium" | "hard"
  nextReview: Date
  interval: number
  repetitions: number
  easeFactor: number
  sourceNoteId: string
  tags: string[]
  createdAt: Date
}

interface StudySession {
  id: string
  flashcards: Flashcard[]
  currentIndex: number
  correctAnswers: number
  totalAnswers: number
  startTime: Date
  endTime?: Date
}

export function NoteToFlashcardConversion() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([])
  const [studySession, setStudySession] = useState<StudySession | null>(null)
  const [currentCard, setCurrentCard] = useState<Flashcard | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    // Mock data
    setFlashcards([
      {
        id: "1",
        front: "What is the purpose of React Hooks?",
        back: "React Hooks allow you to use state and other React features without writing a class component. They enable functional components to have state and lifecycle methods.",
        difficulty: "medium",
        nextReview: new Date(),
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5,
        sourceNoteId: "note-1",
        tags: ["react", "hooks", "frontend"],
        createdAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        front: "Name three commonly used React Hooks",
        back: "useState (for state management), useEffect (for side effects), and useContext (for consuming context)",
        difficulty: "easy",
        nextReview: new Date(),
        interval: 2,
        repetitions: 1,
        easeFactor: 2.6,
        sourceNoteId: "note-1",
        tags: ["react", "hooks"],
        createdAt: new Date("2024-01-16"),
      },
      {
        id: "3",
        front: "What is the difference between useEffect and useLayoutEffect?",
        back: "useEffect runs asynchronously after the render is committed to the screen, while useLayoutEffect runs synchronously after all DOM mutations but before the browser paints.",
        difficulty: "hard",
        nextReview: new Date(),
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5,
        sourceNoteId: "note-1",
        tags: ["react", "hooks", "advanced"],
        createdAt: new Date("2024-01-17"),
      },
    ])
  }, [])

  const generateFlashcards = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newCards: Flashcard[] = [
      {
        id: Date.now().toString(),
        front: "What is the virtual DOM in React?",
        back: "The virtual DOM is a JavaScript representation of the actual DOM. React uses it to optimize rendering by comparing the virtual DOM with the previous version and only updating the parts that changed.",
        difficulty: "medium",
        nextReview: new Date(),
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5,
        sourceNoteId: "note-2",
        tags: ["react", "virtual-dom", "performance"],
        createdAt: new Date(),
      },
    ]

    setFlashcards((prev) => [...prev, ...newCards])
    setIsGenerating(false)
  }

  const startStudySession = () => {
    const dueCards = flashcards.filter((card) => card.nextReview <= new Date())
    if (dueCards.length === 0) return

    const session: StudySession = {
      id: Date.now().toString(),
      flashcards: dueCards,
      currentIndex: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      startTime: new Date(),
    }

    setStudySession(session)
    setCurrentCard(dueCards[0])
    setShowAnswer(false)
  }

  const answerCard = (quality: "again" | "hard" | "good" | "easy") => {
    if (!studySession || !currentCard) return

    const qualityMap = { again: 0, hard: 1, good: 3, easy: 5 }
    const q = qualityMap[quality]

    // Spaced repetition algorithm (simplified SM-2)
    let { interval, repetitions, easeFactor } = currentCard

    if (q >= 3) {
      if (repetitions === 0) {
        interval = 1
      } else if (repetitions === 1) {
        interval = 6
      } else {
        interval = Math.round(interval * easeFactor)
      }
      repetitions += 1
    } else {
      repetitions = 0
      interval = 1
    }

    easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    if (easeFactor < 1.3) easeFactor = 1.3

    const nextReview = new Date()
    nextReview.setDate(nextReview.getDate() + interval)

    // Update flashcard
    setFlashcards((prev) =>
      prev.map((card) =>
        card.id === currentCard.id ? { ...card, interval, repetitions, easeFactor, nextReview } : card,
      ),
    )

    // Update session
    const newSession = {
      ...studySession,
      currentIndex: studySession.currentIndex + 1,
      correctAnswers: studySession.correctAnswers + (q >= 3 ? 1 : 0),
      totalAnswers: studySession.totalAnswers + 1,
    }

    if (newSession.currentIndex >= studySession.flashcards.length) {
      // End session
      setStudySession({ ...newSession, endTime: new Date() })
      setCurrentCard(null)
    } else {
      // Next card
      setStudySession(newSession)
      setCurrentCard(studySession.flashcards[newSession.currentIndex])
      setShowAnswer(false)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "hard":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getDueCards = () => flashcards.filter((card) => card.nextReview <= new Date())

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5" />
            Note-to-Flashcard Conversion
          </CardTitle>
          <CardDescription>Automatic spaced repetition card generation from notes</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="study" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="study">Study</TabsTrigger>
              <TabsTrigger value="cards">All Cards</TabsTrigger>
              <TabsTrigger value="generate">Generate</TabsTrigger>
            </TabsList>

            <TabsContent value="study" className="space-y-6">
              {!studySession && (
                <Card className="p-6 text-center">
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-primary">{getDueCards().length}</div>
                    <div className="text-muted-foreground">Cards due for review</div>
                    <Button onClick={startStudySession} disabled={getDueCards().length === 0} className="w-full">
                      <Brain className="h-4 w-4 mr-2" />
                      Start Study Session
                    </Button>
                  </div>
                </Card>
              )}

              {studySession && !studySession.endTime && currentCard && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Card {studySession.currentIndex + 1} of {studySession.flashcards.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Accuracy:{" "}
                      {studySession.totalAnswers > 0
                        ? Math.round((studySession.correctAnswers / studySession.totalAnswers) * 100)
                        : 0}
                      %
                    </div>
                  </div>

                  <Card className="p-6">
                    <div className="text-center space-y-4">
                      <Badge variant="outline" className={getDifficultyColor(currentCard.difficulty)}>
                        {currentCard.difficulty}
                      </Badge>

                      <div className="text-lg font-medium">{currentCard.front}</div>

                      {showAnswer && (
                        <div className="border-t pt-4 mt-4">
                          <div className="text-muted-foreground mb-4">{currentCard.back}</div>

                          <div className="flex gap-2 justify-center">
                            <Button variant="destructive" size="sm" onClick={() => answerCard("again")}>
                              Again
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => answerCard("hard")}>
                              Hard
                            </Button>
                            <Button variant="secondary" size="sm" onClick={() => answerCard("good")}>
                              Good
                            </Button>
                            <Button variant="default" size="sm" onClick={() => answerCard("easy")}>
                              Easy
                            </Button>
                          </div>
                        </div>
                      )}

                      {!showAnswer && <Button onClick={() => setShowAnswer(true)}>Show Answer</Button>}
                    </div>
                  </Card>
                </div>
              )}

              {studySession && studySession.endTime && (
                <Card className="p-6 text-center">
                  <div className="space-y-4">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                    <h3 className="text-lg font-semibold">Session Complete!</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-2xl font-bold">{studySession.correctAnswers}</div>
                        <div className="text-sm text-muted-foreground">Correct</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{studySession.totalAnswers}</div>
                        <div className="text-sm text-muted-foreground">Total</div>
                      </div>
                    </div>
                    <Button onClick={() => setStudySession(null)}>New Session</Button>
                  </div>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="cards" className="space-y-4">
              <div className="grid gap-4">
                {flashcards.map((card) => (
                  <Card key={card.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2">{card.front}</h4>
                        <p className="text-sm text-muted-foreground">{card.back}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant="outline" className={getDifficultyColor(card.difficulty)}>
                          {card.difficulty}
                        </Badge>
                        <div className="text-xs text-muted-foreground">
                          Next: {card.nextReview.toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="generate" className="space-y-6">
              <Card className="p-6">
                <div className="text-center space-y-4">
                  <Zap className="h-12 w-12 text-primary mx-auto" />
                  <h3 className="text-lg font-semibold">Generate Flashcards from Notes</h3>
                  <p className="text-muted-foreground">
                    AI will analyze your notes and create flashcards automatically
                  </p>
                  <Button onClick={generateFlashcards} disabled={isGenerating} className="w-full">
                    {isGenerating ? "Generating..." : "Generate Flashcards"}
                  </Button>
                </div>
              </Card>

              <Card className="p-4">
                <h4 className="font-semibold mb-3">Generation Statistics</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{flashcards.length}</div>
                    <div className="text-sm text-muted-foreground">Total Cards</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{getDueCards().length}</div>
                    <div className="text-sm text-muted-foreground">Due Today</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {flashcards.filter((c) => c.repetitions > 0).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Learned</div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

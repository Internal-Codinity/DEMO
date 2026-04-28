"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react"

interface Question {
  id: string
  text: string
  options: {
    id: string
    text: string
  }[]
  correctOptionId: string
  explanation: string
}

interface QuizPlayerProps {
  questions: Question[]
  onSubmit?: (score: number, totalScore: number) => void
}

export function QuizPlayer({ questions = [], onSubmit }: QuizPlayerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  // For demo purposes, use placeholder questions if none provided
  const placeholderQuestions: Question[] = [
    {
      id: "q1",
      text: "Which of the following is NOT a type of SQL join?",
      options: [
        { id: "a", text: "INNER JOIN" },
        { id: "b", text: "LEFT JOIN" },
        { id: "c", text: "MIDDLE JOIN" },
        { id: "d", text: "FULL JOIN" },
      ],
      correctOptionId: "c",
      explanation:
        "MIDDLE JOIN is not a valid SQL join type. The standard join types are INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL JOIN.",
    },
    {
      id: "q2",
      text: "Which normalization form eliminates transitive dependencies?",
      options: [
        { id: "a", text: "First Normal Form (1NF)" },
        { id: "b", text: "Second Normal Form (2NF)" },
        { id: "c", text: "Third Normal Form (3NF)" },
        { id: "d", text: "Fourth Normal Form (4NF)" },
      ],
      correctOptionId: "c",
      explanation:
        "Third Normal Form (3NF) eliminates transitive dependencies, where a non-key attribute depends on another non-key attribute.",
    },
    {
      id: "q3",
      text: "Which SQL statement is used to create a new database?",
      options: [
        { id: "a", text: "CREATE DATABASE" },
        { id: "b", text: "NEW DATABASE" },
        { id: "c", text: "MAKE DATABASE" },
        { id: "d", text: "GENERATE DATABASE" },
      ],
      correctOptionId: "a",
      explanation: "CREATE DATABASE is the correct SQL statement used to create a new database.",
    },
  ]

  const questionsToUse = questions.length > 0 ? questions : placeholderQuestions
  const currentQuestion = questionsToUse[currentQuestionIndex]

  const handleOptionSelect = (optionId: string) => {
    setSelectedOptions({
      ...selectedOptions,
      [currentQuestion.id]: optionId,
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < questionsToUse.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      const score = calculateScore()
      setShowResults(true)
      setQuizSubmitted(true)

      if (onSubmit && !quizSubmitted) {
        onSubmit(score.score, score.total)
      }
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const calculateScore = () => {
    let correctAnswers = 0
    questionsToUse.forEach((question) => {
      if (selectedOptions[question.id] === question.correctOptionId) {
        correctAnswers++
      }
    })
    return {
      score: correctAnswers,
      total: questionsToUse.length,
      percentage: Math.round((correctAnswers / questionsToUse.length) * 100),
    }
  }

  const score = calculateScore()

  if (showResults) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-center">Quiz Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{score.percentage}%</div>
            <p className="text-muted-foreground">
              You got {score.score} out of {score.total} questions correct
            </p>
          </div>

          <Progress value={score.percentage} className="h-2" />

          <div className="space-y-4 mt-8">
            <h3 className="font-medium">Question Review</h3>
            {questionsToUse.map((question, index) => {
              const isCorrect = selectedOptions[question.id] === question.correctOptionId
              const selectedOption = question.options.find((opt) => opt.id === selectedOptions[question.id])

              return (
                <div key={question.id} className="border rounded-md p-4">
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium">
                        Question {index + 1}: {question.text}
                      </p>
                      <p className="text-sm mt-1">Your answer: {selectedOption?.text || "Not answered"}</p>
                      {!isCorrect && (
                        <p className="text-sm text-green-600 mt-1">
                          Correct answer: {question.options.find((opt) => opt.id === question.correctOptionId)?.text}
                        </p>
                      )}
                      <div className="mt-2 p-3 bg-muted/50 rounded-md text-sm">
                        <p className="font-medium flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          Explanation:
                        </p>
                        <p>{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            className="w-full"
            onClick={() => {
              setCurrentQuestionIndex(0)
              setShowResults(false)
              setQuizSubmitted(false)
              setSelectedOptions({})
            }}
          >
            Retake Quiz
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>
            Question {currentQuestionIndex + 1} of {questionsToUse.length}
          </CardTitle>
          <div className="text-sm text-muted-foreground">
            {Math.round(((currentQuestionIndex + 1) / questionsToUse.length) * 100)}% complete
          </div>
        </div>
        <Progress value={((currentQuestionIndex + 1) / questionsToUse.length) * 100} className="h-2" />
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <h2 className="text-xl font-medium">{currentQuestion.text}</h2>

          <RadioGroup value={selectedOptions[currentQuestion.id]} onValueChange={handleOptionSelect}>
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={`option-${option.id}`} />
                  <Label
                    htmlFor={`option-${option.id}`}
                    className="flex-1 p-3 rounded-md hover:bg-muted cursor-pointer"
                  >
                    {option.text}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
          Previous
        </Button>
        <Button onClick={handleNext} disabled={!selectedOptions[currentQuestion.id]}>
          {currentQuestionIndex < questionsToUse.length - 1 ? "Next" : "Submit Quiz"}
        </Button>
      </CardFooter>
    </Card>
  )
}

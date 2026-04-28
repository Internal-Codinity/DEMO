"use client"

import { useState } from "react"
import { Check, X, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface QuizQuestion {
  id: string
  question: string
  code?: string
  options: {
    id: string
    text: string
    isCorrect: boolean
  }[]
  explanation: string
}

interface CodeQuizProps {
  title: string
  questions: QuizQuestion[]
  onComplete?: (score: number, totalQuestions: number) => void
}

export default function CodeQuiz({ title, questions, onComplete }: CodeQuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isCompleted, setIsCompleted] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const handleOptionSelect = (optionId: string) => {
    if (!isAnswered) {
      setSelectedOption(optionId)
    }
  }

  const handleCheckAnswer = () => {
    if (!selectedOption) return

    setIsAnswered(true)
    const isCorrect = currentQuestion.options.find((option) => option.id === selectedOption)?.isCorrect

    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: selectedOption,
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedOption(null)
      setIsAnswered(false)
    } else {
      setIsCompleted(true)
      if (onComplete) {
        onComplete(score, questions.length)
      }
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
      setSelectedOption(answers[questions[currentQuestionIndex - 1].id] || null)
      setIsAnswered(true)
    }
  }

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedOption(null)
    setIsAnswered(false)
    setScore(0)
    setAnswers({})
    setIsCompleted(false)
  }

  if (isCompleted) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{title} - Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center justify-center py-6">
            <div className="text-4xl font-bold mb-2">
              {score} / {questions.length}
            </div>
            <p className="text-muted">
              You got {score} out of {questions.length} questions correct!
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Question Summary</h3>
            {questions.map((question, index) => {
              const selectedOptionId = answers[question.id]
              const selectedOption = question.options.find((option) => option.id === selectedOptionId)
              const isCorrect = selectedOption?.isCorrect

              return (
                <div key={question.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="font-medium">Question {index + 1}</div>
                    {isCorrect ? (
                      <div className="flex items-center text-green-500">
                        <Check className="h-4 w-4 mr-1" />
                        Correct
                      </div>
                    ) : (
                      <div className="flex items-center text-red-500">
                        <X className="h-4 w-4 mr-1" />
                        Incorrect
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-sm">{question.question}</p>
                </div>
              )
            })}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleRestartQuiz} className="w-full">
            Restart Quiz
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          <div className="text-sm text-muted">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-lg font-medium mb-2">{currentQuestion.question}</h3>
          {currentQuestion.code && (
            <pre className="bg-card p-4 rounded-lg overflow-x-auto mb-4">
              <code className="text-sm">{currentQuestion.code}</code>
            </pre>
          )}
        </div>

        <RadioGroup value={selectedOption || ""} className="space-y-3">
          {currentQuestion.options.map((option) => {
            const isCorrectOption = option.isCorrect
            const isSelectedOption = selectedOption === option.id

            return (
              <div
                key={option.id}
                className={`border border-border rounded-lg p-4 transition-colors ${
                  isAnswered && isSelectedOption
                    ? isCorrectOption
                      ? "border-green-500 bg-green-500/10"
                      : "border-red-500 bg-red-500/10"
                    : isAnswered && isCorrectOption
                      ? "border-green-500 bg-green-500/10"
                      : "hover:border-accent-purple"
                } ${!isAnswered ? "cursor-pointer" : ""}`}
                onClick={() => handleOptionSelect(option.id)}
              >
                <div className="flex items-start space-x-3">
                  <RadioGroupItem
                    value={option.id}
                    id={option.id}
                    disabled={isAnswered}
                    className={
                      isAnswered && isCorrectOption
                        ? "text-green-500 border-green-500"
                        : isAnswered && isSelectedOption && !isCorrectOption
                          ? "text-red-500 border-red-500"
                          : ""
                    }
                  />
                  <Label htmlFor={option.id} className={`flex-1 ${!isAnswered ? "cursor-pointer" : ""}`}>
                    {option.text}
                  </Label>
                  {isAnswered && isCorrectOption && <Check className="h-5 w-5 text-green-500" />}
                  {isAnswered && isSelectedOption && !isCorrectOption && <X className="h-5 w-5 text-red-500" />}
                </div>
              </div>
            )
          })}
        </RadioGroup>

        {isAnswered && (
          <Alert
            className={
              currentQuestion.options.find((option) => option.id === selectedOption)?.isCorrect
                ? "border-green-500 bg-green-500/10"
                : "border-red-500 bg-red-500/10"
            }
          >
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>{currentQuestion.explanation}</AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevQuestion}
          disabled={currentQuestionIndex === 0}
          className="flex items-center"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        <div className="flex space-x-2">
          {!isAnswered ? (
            <Button onClick={handleCheckAnswer} disabled={!selectedOption}>
              Check Answer
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="flex items-center">
              {currentQuestionIndex < questions.length - 1 ? (
                <>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </>
              ) : (
                "Finish Quiz"
              )}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}

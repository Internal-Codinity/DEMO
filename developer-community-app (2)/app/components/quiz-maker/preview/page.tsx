"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, ChevronRight, Clock, AlertCircle, CheckCircle2, Trophy } from "lucide-react"

export default function QuizMakerPreview() {
  const [currentStep, setCurrentStep] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(300) // 5 minutes in seconds

  const totalSteps = 5
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setQuizCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`
  }

  return (
    <div className="container mx-auto py-10 max-w-3xl">
      {!quizCompleted ? (
        <Card className="w-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>JavaScript Fundamentals Quiz</CardTitle>
                <CardDescription>Test your knowledge of JavaScript basics</CardDescription>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{formatTime(timeRemaining)}</span>
              </div>
            </div>
            <div className="mt-2">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between mt-1 text-sm text-muted-foreground">
                <span>
                  Question {currentStep + 1} of {totalSteps}
                </span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {currentStep === 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Which of the following is NOT a JavaScript data type?</h3>
                <RadioGroup defaultValue="option-1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-1" id="option-1" />
                    <Label htmlFor="option-1">Integer</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-2" id="option-2" />
                    <Label htmlFor="option-2">String</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-3" id="option-3" />
                    <Label htmlFor="option-3">Boolean</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-4" id="option-4" />
                    <Label htmlFor="option-4">Object</Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">
                  Which of the following methods can be used to add elements to the end of an array? (Select all that
                  apply)
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="check-1" />
                    <label
                      htmlFor="check-1"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      push()
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="check-2" />
                    <label
                      htmlFor="check-2"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      unshift()
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="check-3" />
                    <label
                      htmlFor="check-3"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      append()
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="check-4" />
                    <label
                      htmlFor="check-4"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      concat()
                    </label>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">What will be the output of the following code?</h3>
                <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                  <code>{`console.log(2 + "2");`}</code>
                </pre>
                <Input placeholder="Type your answer here" />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">True or False: JavaScript is a statically typed language.</h3>
                <RadioGroup defaultValue="true">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="true" />
                    <Label htmlFor="true">True</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="false" />
                    <Label htmlFor="false">False</Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">
                  Explain the difference between let, const, and var in JavaScript.
                </h3>
                <Textarea placeholder="Write your answer here (minimum 50 characters)" className="min-h-[150px]" />
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 0}>
              <ChevronLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            <Button onClick={handleNext}>
              {currentStep === totalSteps - 1 ? "Submit" : "Next"} <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card className="w-full">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 bg-primary/10 p-3 rounded-full w-16 h-16 flex items-center justify-center">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Quiz Completed!</CardTitle>
            <CardDescription>You've completed the JavaScript Fundamentals Quiz</CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">80%</div>
                <p className="text-muted-foreground">Your Score</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Performance Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold">4/5</div>
                    <p className="text-sm text-muted-foreground">Questions Correct</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold">3:45</div>
                    <p className="text-sm text-muted-foreground">Time Taken</p>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="summary">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                  <TabsTrigger value="answers">Your Answers</TabsTrigger>
                  <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
                </TabsList>

                <TabsContent value="summary" className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium">Strong Areas</p>
                      <p className="text-sm text-muted-foreground">Data Types, Array Methods</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="font-medium">Areas for Improvement</p>
                      <p className="text-sm text-muted-foreground">Variable Declarations</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="answers" className="pt-4">
                  <p>Your detailed answers would be shown here</p>
                </TabsContent>

                <TabsContent value="leaderboard" className="pt-4">
                  <p>Quiz leaderboard would be shown here</p>
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button variant="outline">Review Answers</Button>
            <Button>Share Results</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}

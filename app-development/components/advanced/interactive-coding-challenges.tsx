"use client"

import { useState, useEffect, useCallback } from "react"
import { Play, CheckCircle, XCircle, Clock, Trophy, PointerIcon as Hint, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

interface TestCase {
  id: string
  input: any
  expectedOutput: any
  description: string
  hidden?: boolean
}

interface Challenge {
  id: string
  title: string
  description: string
  difficulty: "easy" | "medium" | "hard"
  timeLimit: number // in seconds
  hints: string[]
  starterCode: string
  testCases: TestCase[]
  solution: string
  tags: string[]
}

interface ChallengeResult {
  passed: boolean
  testResults: { testId: string; passed: boolean; output: any; error?: string }[]
  executionTime: number
  score: number
}

export default function InteractiveCodingChallenges() {
  const [currentChallenge] = useState<Challenge>({
    id: "1",
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    difficulty: "easy",
    timeLimit: 300, // 5 minutes
    hints: [
      "Think about using a hash map to store numbers you've seen",
      "For each number, check if target - number exists in your hash map",
      "Don't forget to return the indices, not the values",
    ],
    starterCode: `function twoSum(nums, target) {
    // Your code here
    
}`,
    testCases: [
      {
        id: "1",
        input: { nums: [2, 7, 11, 15], target: 9 },
        expectedOutput: [0, 1],
        description: "Basic case: [2,7,11,15], target = 9",
      },
      {
        id: "2",
        input: { nums: [3, 2, 4], target: 6 },
        expectedOutput: [1, 2],
        description: "Different indices: [3,2,4], target = 6",
      },
      {
        id: "3",
        input: { nums: [3, 3], target: 6 },
        expectedOutput: [0, 1],
        description: "Same values: [3,3], target = 6",
      },
      {
        id: "4",
        input: { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9], target: 17 },
        expectedOutput: [7, 8],
        description: "Larger array",
        hidden: true,
      },
    ],
    solution: `function twoSum(nums, target) {
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        
        map.set(nums[i], i);
    }
    
    return [];
}`,
    tags: ["Array", "Hash Table", "Two Pointers"],
  })

  const [userCode, setUserCode] = useState(currentChallenge.starterCode)
  const [isRunning, setIsRunning] = useState(false)
  const [result, setResult] = useState<ChallengeResult | null>(null)
  const [timeLeft, setTimeLeft] = useState(currentChallenge.timeLimit)
  const [isTimerActive, setIsTimerActive] = useState(false)
  const [hintsUsed, setHintsUsed] = useState<number[]>([])
  const [showSolution, setShowSolution] = useState(false)

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsTimerActive(false)
      // Auto-submit when time runs out
      runCode()
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTimerActive, timeLeft])

  const startTimer = () => {
    setIsTimerActive(true)
  }

  const runCode = async () => {
    setIsRunning(true)

    // Simulate code execution
    await new Promise((resolve) => setTimeout(resolve, 1000))

    try {
      // In a real implementation, this would execute the code in a sandboxed environment
      const testResults = currentChallenge.testCases.map((testCase) => {
        try {
          // Mock execution - in reality, you'd run the user's code
          const mockResult = testCase.expectedOutput // Simulate correct answer for demo
          const passed = JSON.stringify(mockResult) === JSON.stringify(testCase.expectedOutput)

          return {
            testId: testCase.id,
            passed,
            output: mockResult,
          }
        } catch (error) {
          return {
            testId: testCase.id,
            passed: false,
            output: null,
            error: error instanceof Error ? error.message : "Unknown error",
          }
        }
      })

      const passedTests = testResults.filter((r) => r.passed).length
      const totalTests = testResults.length
      const passed = passedTests === totalTests

      // Calculate score based on various factors
      let score = (passedTests / totalTests) * 100
      if (passed) {
        // Bonus for completing within time limit
        const timeBonus = Math.max(0, (timeLeft / currentChallenge.timeLimit) * 20)
        // Penalty for using hints
        const hintPenalty = hintsUsed.length * 5
        score = Math.min(100, score + timeBonus - hintPenalty)
      }

      setResult({
        passed,
        testResults,
        executionTime: Math.random() * 100, // Mock execution time
        score: Math.round(score),
      })

      if (passed) {
        setIsTimerActive(false)
      }
    } catch (error) {
      console.error("Error running code:", error)
    }

    setIsRunning(false)
  }

  const useHint = useCallback(
    (hintIndex: number) => {
      if (!hintsUsed.includes(hintIndex)) {
        setHintsUsed([...hintsUsed, hintIndex])
      }
    },
    [hintsUsed, setHintsUsed],
  )

  const resetChallenge = () => {
    setUserCode(currentChallenge.starterCode)
    setResult(null)
    setTimeLeft(currentChallenge.timeLimit)
    setIsTimerActive(false)
    setHintsUsed([])
    setShowSolution(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getDifficultyColor = (difficulty: Challenge["difficulty"]) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
    }
  }

  const visibleTestCases = currentChallenge.testCases.filter((tc) => !tc.hidden)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Challenge Description */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                {currentChallenge.title}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={getDifficultyColor(currentChallenge.difficulty)}>{currentChallenge.difficulty}</Badge>
                <div className="flex items-center gap-1 text-sm">
                  <Clock className="h-4 w-4" />
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">{currentChallenge.description}</p>
            <div className="flex flex-wrap gap-2">
              {currentChallenge.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Test Cases */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Test Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {visibleTestCases.map((testCase, index) => (
                <div key={testCase.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="font-medium text-sm mb-2">Example {index + 1}:</div>
                  <div className="text-sm space-y-1">
                    <div>
                      <strong>Input:</strong> {JSON.stringify(testCase.input)}
                    </div>
                    <div>
                      <strong>Output:</strong> {JSON.stringify(testCase.expectedOutput)}
                    </div>
                    <div className="text-gray-600">{testCase.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hints */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Hint className="h-5 w-5" />
              Hints ({hintsUsed.length}/{currentChallenge.hints.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {currentChallenge.hints.map((hint, index) => (
                <div key={index}>
                  {hintsUsed.includes(index) ? (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-sm text-blue-800">{hint}</div>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => useHint(index)} className="w-full justify-start">
                      Show Hint {index + 1}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Code Editor and Results */}
      <div className="space-y-4">
        {/* Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {!isTimerActive && !result?.passed && (
                  <Button onClick={startTimer} variant="outline" size="sm">
                    Start Timer
                  </Button>
                )}
                <Button onClick={runCode} disabled={isRunning} className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  {isRunning ? "Running..." : "Run Code"}
                </Button>
                <Button onClick={resetChallenge} variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setShowSolution(!showSolution)}>
                  {showSolution ? "Hide" : "Show"} Solution
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Editor */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Code Editor</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="editor" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="editor">Your Code</TabsTrigger>
                <TabsTrigger value="solution" disabled={!showSolution}>
                  Solution
                </TabsTrigger>
              </TabsList>

              <TabsContent value="editor">
                <textarea
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  className="w-full h-64 p-4 font-mono text-sm border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Write your solution here..."
                />
              </TabsContent>

              <TabsContent value="solution">
                <div className="relative">
                  <pre className="w-full h-64 p-4 font-mono text-sm border rounded-lg bg-gray-50 overflow-auto">
                    <code>{currentChallenge.solution}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {result.passed ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Score:</span>
                  <div className="flex items-center gap-2">
                    <Progress value={result.score} className="w-20" />
                    <span className="font-bold">{result.score}/100</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-medium">Test Results:</div>
                  {result.testResults.map((testResult, index) => {
                    const testCase = currentChallenge.testCases.find((tc) => tc.id === testResult.testId)
                    if (!testCase || testCase.hidden) return null

                    return (
                      <div
                        key={testResult.testId}
                        className={`p-3 rounded-lg border ${
                          testResult.passed ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {testResult.passed ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                          <span className="font-medium">Test {index + 1}</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Input:</strong> {JSON.stringify(testCase.input)}
                          </div>
                          <div>
                            <strong>Expected:</strong> {JSON.stringify(testCase.expectedOutput)}
                          </div>
                          <div>
                            <strong>Got:</strong> {JSON.stringify(testResult.output)}
                          </div>
                          {testResult.error && (
                            <div className="text-red-600">
                              <strong>Error:</strong> {testResult.error}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="text-sm text-gray-600">Execution time: {result.executionTime.toFixed(2)}ms</div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

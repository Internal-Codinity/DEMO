"use client"

// Feature 12: Code Execution Environment
import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Play, Square, RotateCcw, CheckCircle, XCircle, Clock, Terminal, FileText, Settings } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"

// Monaco Editor would be imported here in a real implementation
// import Editor from '@monaco-editor/react'

interface TestCase {
  id: string
  input: string
  expectedOutput: string
  description: string
  isHidden?: boolean
  weight?: number
}

interface CodeChallenge {
  id: string
  title: string
  description: string
  difficulty: "easy" | "medium" | "hard"
  language: string
  starterCode: string
  testCases: TestCase[]
  timeLimit?: number
  memoryLimit?: number
  hints?: string[]
  solution?: string
}

interface ExecutionResult {
  success: boolean
  output: string
  error?: string
  executionTime: number
  memoryUsed: number
  testResults?: TestResult[]
}

interface TestResult {
  testCaseId: string
  passed: boolean
  input: string
  expectedOutput: string
  actualOutput: string
  executionTime: number
  error?: string
}

interface CodeExecutionEnvironmentProps {
  challenge: CodeChallenge
  onSubmit?: (code: string, results: ExecutionResult) => void
  allowHints?: boolean
}

export function CodeExecutionEnvironment({ challenge, onSubmit, allowHints = true }: CodeExecutionEnvironmentProps) {
  const [code, setCode] = useState(challenge.starterCode)
  const [isExecuting, setIsExecuting] = useState(false)
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null)
  const [selectedTab, setSelectedTab] = useState("code")
  const [showHints, setShowHints] = useState(false)
  const [usedHints, setUsedHints] = useState<number[]>([])
  const editorRef = useRef<any>(null)

  // Mock code execution - in reality, this would call a backend service
  const executeCode = async (codeToRun: string): Promise<ExecutionResult> => {
    setIsExecuting(true)

    // Simulate execution delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

    try {
      // Mock execution logic
      const testResults: TestResult[] = challenge.testCases.map((testCase) => {
        // Simulate test execution
        const passed = Math.random() > 0.3 // 70% pass rate for demo
        const actualOutput = passed ? testCase.expectedOutput : "Wrong output"

        return {
          testCaseId: testCase.id,
          passed,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput,
          executionTime: Math.random() * 100,
          error: !passed ? "Output mismatch" : undefined,
        }
      })

      const allPassed = testResults.every((result) => result.passed)
      const avgExecutionTime = testResults.reduce((sum, result) => sum + result.executionTime, 0) / testResults.length

      const result: ExecutionResult = {
        success: allPassed,
        output: allPassed ? "All tests passed!" : "Some tests failed",
        executionTime: avgExecutionTime,
        memoryUsed: Math.random() * 50 + 10, // MB
        testResults,
      }

      setExecutionResult(result)
      return result
    } catch (error) {
      const errorResult: ExecutionResult = {
        success: false,
        output: "",
        error: error instanceof Error ? error.message : "Unknown error",
        executionTime: 0,
        memoryUsed: 0,
      }

      setExecutionResult(errorResult)
      return errorResult
    } finally {
      setIsExecuting(false)
    }
  }

  const handleRunCode = () => {
    executeCode(code)
  }

  const handleSubmitCode = async () => {
    const result = await executeCode(code)
    onSubmit?.(code, result)
  }

  const handleReset = () => {
    setCode(challenge.starterCode)
    setExecutionResult(null)
    setUsedHints([])
  }

  const revealHint = (index: number) => {
    if (!usedHints.includes(index)) {
      setUsedHints([...usedHints, index])
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const passedTests = executionResult?.testResults?.filter((result) => result.passed).length || 0
  const totalTests = challenge.testCases.length

  return (
    <div className="h-[800px] flex flex-col space-y-4">
      {/* Challenge Header */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CardTitle>{challenge.title}</CardTitle>
              <Badge className={getDifficultyColor(challenge.difficulty)}>{challenge.difficulty}</Badge>
              <Badge variant="outline">{challenge.language}</Badge>
            </div>
            <div className="flex items-center gap-2">
              {challenge.timeLimit && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {challenge.timeLimit}s
                </Badge>
              )}
              {executionResult && (
                <Badge variant={executionResult.success ? "default" : "destructive"}>
                  {passedTests}/{totalTests} tests passed
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content */}
      <div className="flex-1">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Left Panel - Problem Description */}
          <ResizablePanel defaultSize={35} minSize={25}>
            <Card className="h-full">
              <CardContent className="p-0">
                <Tabs value={selectedTab} onValueChange={setSelectedTab} className="h-full">
                  <TabsList className="w-full justify-start rounded-none border-b">
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="examples">Examples</TabsTrigger>
                    {allowHints && challenge.hints && (
                      <TabsTrigger value="hints">
                        Hints ({usedHints.length}/{challenge.hints.length})
                      </TabsTrigger>
                    )}
                  </TabsList>

                  <TabsContent value="description" className="mt-0 h-[calc(100%-2.5rem)]">
                    <ScrollArea className="h-full p-4">
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold mb-2">Problem</h3>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{challenge.description}</p>
                        </div>

                        {challenge.timeLimit && (
                          <div>
                            <h3 className="font-semibold mb-2">Constraints</h3>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              <li>• Time limit: {challenge.timeLimit} seconds</li>
                              {challenge.memoryLimit && <li>• Memory limit: {challenge.memoryLimit} MB</li>}
                            </ul>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="examples" className="mt-0 h-[calc(100%-2.5rem)]">
                    <ScrollArea className="h-full p-4">
                      <div className="space-y-4">
                        {challenge.testCases
                          .filter((testCase) => !testCase.isHidden)
                          .map((testCase, index) => (
                            <div key={testCase.id} className="border rounded-md p-3">
                              <h4 className="font-medium mb-2">Example {index + 1}</h4>
                              <div className="space-y-2 text-sm">
                                <div>
                                  <span className="font-medium">Input:</span>
                                  <pre className="bg-muted p-2 rounded mt-1 text-xs">{testCase.input}</pre>
                                </div>
                                <div>
                                  <span className="font-medium">Output:</span>
                                  <pre className="bg-muted p-2 rounded mt-1 text-xs">{testCase.expectedOutput}</pre>
                                </div>
                                {testCase.description && (
                                  <div>
                                    <span className="font-medium">Explanation:</span>
                                    <p className="text-muted-foreground mt-1">{testCase.description}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  {allowHints && challenge.hints && (
                    <TabsContent value="hints" className="mt-0 h-[calc(100%-2.5rem)]">
                      <ScrollArea className="h-full p-4">
                        <div className="space-y-3">
                          {challenge.hints.map((hint, index) => (
                            <div key={index} className="border rounded-md p-3">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium">Hint {index + 1}</h4>
                                {!usedHints.includes(index) && (
                                  <Button variant="outline" size="sm" onClick={() => revealHint(index)}>
                                    Reveal
                                  </Button>
                                )}
                              </div>
                              {usedHints.includes(index) ? (
                                <p className="text-sm text-muted-foreground">{hint}</p>
                              ) : (
                                <p className="text-sm text-muted-foreground italic">Click "Reveal" to see this hint</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </TabsContent>
                  )}
                </Tabs>
              </CardContent>
            </Card>
          </ResizablePanel>

          <ResizableHandle />

          {/* Right Panel - Code Editor and Results */}
          <ResizablePanel defaultSize={65} minSize={50}>
            <ResizablePanelGroup direction="vertical">
              {/* Code Editor */}
              <ResizablePanel defaultSize={70} minSize={40}>
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4" />
                        <span className="text-sm font-medium">Code Editor</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={handleReset} disabled={isExecuting}>
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Reset
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleRunCode} disabled={isExecuting}>
                          {isExecuting ? <Square className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
                          {isExecuting ? "Running..." : "Run"}
                        </Button>
                        <Button size="sm" onClick={handleSubmitCode} disabled={isExecuting}>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Submit
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 h-[calc(100%-4rem)]">
                    {/* In a real implementation, this would be Monaco Editor */}
                    <Textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="h-full resize-none border-none focus-visible:ring-0 font-mono text-sm"
                      placeholder="Write your code here..."
                    />
                  </CardContent>
                </Card>
              </ResizablePanel>

              <ResizableHandle />

              {/* Results Panel */}
              <ResizablePanel defaultSize={30} minSize={20}>
                <Card className="h-full">
                  <CardContent className="p-0">
                    <Tabs defaultValue="output" className="h-full">
                      <TabsList className="w-full justify-start rounded-none border-b">
                        <TabsTrigger value="output">Output</TabsTrigger>
                        <TabsTrigger value="tests">Test Results</TabsTrigger>
                        <TabsTrigger value="stats">Statistics</TabsTrigger>
                      </TabsList>

                      <TabsContent value="output" className="mt-0 h-[calc(100%-2.5rem)]">
                        <ScrollArea className="h-full p-4">
                          {executionResult ? (
                            <div className="space-y-3">
                              {executionResult.error ? (
                                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                                  <div className="flex items-center gap-2 mb-2">
                                    <XCircle className="h-4 w-4 text-red-500" />
                                    <span className="font-medium text-red-700">Runtime Error</span>
                                  </div>
                                  <pre className="text-sm text-red-600 whitespace-pre-wrap">
                                    {executionResult.error}
                                  </pre>
                                </div>
                              ) : (
                                <div
                                  className={`border rounded-md p-3 ${
                                    executionResult.success
                                      ? "bg-green-50 border-green-200"
                                      : "bg-red-50 border-red-200"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    {executionResult.success ? (
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                      <XCircle className="h-4 w-4 text-red-500" />
                                    )}
                                    <span
                                      className={`font-medium ${
                                        executionResult.success ? "text-green-700" : "text-red-700"
                                      }`}
                                    >
                                      {executionResult.success ? "Success" : "Failed"}
                                    </span>
                                  </div>
                                  <pre className="text-sm whitespace-pre-wrap">{executionResult.output}</pre>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                              <div className="text-center">
                                <Terminal className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                <p>Run your code to see the output</p>
                              </div>
                            </div>
                          )}
                        </ScrollArea>
                      </TabsContent>

                      <TabsContent value="tests" className="mt-0 h-[calc(100%-2.5rem)]">
                        <ScrollArea className="h-full p-4">
                          {executionResult?.testResults ? (
                            <div className="space-y-3">
                              {executionResult.testResults.map((result, index) => (
                                <div
                                  key={result.testCaseId}
                                  className={`border rounded-md p-3 ${
                                    result.passed ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    {result.passed ? (
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                      <XCircle className="h-4 w-4 text-red-500" />
                                    )}
                                    <span className="font-medium">Test Case {index + 1}</span>
                                    <Badge variant="outline" className="text-xs">
                                      {result.executionTime.toFixed(2)}ms
                                    </Badge>
                                  </div>

                                  <div className="space-y-2 text-sm">
                                    <div>
                                      <span className="font-medium">Input:</span>
                                      <pre className="bg-white/50 p-2 rounded mt-1 text-xs">{result.input}</pre>
                                    </div>
                                    <div>
                                      <span className="font-medium">Expected:</span>
                                      <pre className="bg-white/50 p-2 rounded mt-1 text-xs">
                                        {result.expectedOutput}
                                      </pre>
                                    </div>
                                    <div>
                                      <span className="font-medium">Your Output:</span>
                                      <pre
                                        className={`p-2 rounded mt-1 text-xs ${
                                          result.passed ? "bg-white/50" : "bg-red-100 border border-red-200"
                                        }`}
                                      >
                                        {result.actualOutput}
                                      </pre>
                                    </div>
                                    {result.error && (
                                      <div>
                                        <span className="font-medium text-red-600">Error:</span>
                                        <pre className="bg-red-100 border border-red-200 p-2 rounded mt-1 text-xs">
                                          {result.error}
                                        </pre>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                              <div className="text-center">
                                <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                <p>Run your code to see test results</p>
                              </div>
                            </div>
                          )}
                        </ScrollArea>
                      </TabsContent>

                      <TabsContent value="stats" className="mt-0 h-[calc(100%-2.5rem)]">
                        <ScrollArea className="h-full p-4">
                          {executionResult ? (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="border rounded-md p-3">
                                  <div className="text-sm text-muted-foreground">Execution Time</div>
                                  <div className="text-lg font-medium">
                                    {executionResult.executionTime.toFixed(2)}ms
                                  </div>
                                </div>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm text-muted-foreground">Memory Used</div>
                                  <div className="text-lg font-medium">{executionResult.memoryUsed.toFixed(1)}MB</div>
                                </div>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm text-muted-foreground">Tests Passed</div>
                                  <div className="text-lg font-medium">
                                    {passedTests}/{totalTests}
                                  </div>
                                </div>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm text-muted-foreground">Success Rate</div>
                                  <div className="text-lg font-medium">
                                    {totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0}%
                                  </div>
                                </div>
                              </div>

                              {usedHints.length > 0 && (
                                <div className="border rounded-md p-3">
                                  <div className="text-sm text-muted-foreground mb-2">Hints Used</div>
                                  <div className="text-lg font-medium">
                                    {usedHints.length}/{challenge.hints?.length || 0}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1">
                                    Using hints may affect your score
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                              <div className="text-center">
                                <Settings className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                <p>Run your code to see execution statistics</p>
                              </div>
                            </div>
                          )}
                        </ScrollArea>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

// Mock challenge data for demonstration
const mockChallenge: CodeChallenge = {
  id: "two-sum",
  title: "Two Sum",
  description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
  difficulty: "easy",
  language: "javascript",
  starterCode: `function twoSum(nums, target) {
    // Write your solution here
    
}`,
  testCases: [
    {
      id: "test1",
      input: "[2,7,11,15], 9",
      expectedOutput: "[0,1]",
      description: "Because nums[0] + nums[1] == 9, we return [0, 1].",
    },
    {
      id: "test2",
      input: "[3,2,4], 6",
      expectedOutput: "[1,2]",
      description: "Because nums[1] + nums[2] == 6, we return [1, 2].",
    },
    {
      id: "test3",
      input: "[3,3], 6",
      expectedOutput: "[0,1]",
      description: "Because nums[0] + nums[1] == 6, we return [0, 1].",
    },
  ],
  timeLimit: 30,
  memoryLimit: 256,
  hints: [
    "Try using a hash map to store the values and their indices as you iterate through the array.",
    "For each element, check if (target - current element) exists in the hash map.",
    "If it exists, you've found your pair! Return the indices.",
  ],
}

export default function CodeExecutionDemo() {
  const handleSubmit = (code: string, results: ExecutionResult) => {
    console.log("Code submitted:", code)
    console.log("Results:", results)
    // Here you would typically send to backend for evaluation
  }

  return (
    <div className="container py-6">
      <CodeExecutionEnvironment challenge={mockChallenge} onSubmit={handleSubmit} allowHints={true} />
    </div>
  )
}

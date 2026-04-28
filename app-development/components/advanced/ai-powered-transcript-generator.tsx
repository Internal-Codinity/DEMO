"use client"

import { useState } from "react"
import { Play, Download, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface TranscriptSegment {
  id: string
  startTime: number
  endTime: number
  text: string
  speaker?: string
  confidence: number
  codeBlocks?: {
    language: string
    code: string
    startIndex: number
    endIndex: number
  }[]
  keywords: string[]
}

interface AITranscriptProps {
  videoUrl: string
  onSeekTo?: (time: number) => void
}

export default function AIPoweredTranscriptGenerator({ videoUrl, onSeekTo }: AITranscriptProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [transcript, setTranscript] = useState<TranscriptSegment[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null)
  const [showTimestamps, setShowTimestamps] = useState(true)
  const [showConfidence, setShowConfidence] = useState(false)

  // Mock transcript data
  const mockTranscript: TranscriptSegment[] = [
    {
      id: "1",
      startTime: 0,
      endTime: 15,
      text: "Welcome to this React tutorial. Today we'll be learning about useState and useEffect hooks.",
      speaker: "Instructor",
      confidence: 0.95,
      keywords: ["React", "useState", "useEffect", "hooks"],
    },
    {
      id: "2",
      startTime: 15,
      endTime: 45,
      text: "Let's start by creating a simple counter component. First, we'll import React and the useState hook.",
      speaker: "Instructor",
      confidence: 0.92,
      codeBlocks: [
        {
          language: "javascript",
          code: "import React, { useState } from 'react';",
          startIndex: 85,
          endIndex: 125,
        },
      ],
      keywords: ["counter", "component", "import", "useState"],
    },
    {
      id: "3",
      startTime: 45,
      endTime: 90,
      text: "Now we'll define our functional component and initialize the state. The useState hook returns an array with the current state value and a setter function.",
      speaker: "Instructor",
      confidence: 0.88,
      codeBlocks: [
        {
          language: "javascript",
          code: "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}",
          startIndex: 0,
          endIndex: 200,
        },
      ],
      keywords: ["functional component", "state", "useState", "setter function"],
    },
    {
      id: "4",
      startTime: 90,
      endTime: 120,
      text: "Notice how we're using destructuring to get the count value and setCount function from useState. This is a common pattern in React.",
      speaker: "Instructor",
      confidence: 0.94,
      keywords: ["destructuring", "useState", "pattern", "React"],
    },
  ]

  const generateTranscript = async () => {
    setIsGenerating(true)

    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setTranscript(mockTranscript)
    setIsGenerating(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const highlightCode = (text: string, codeBlocks?: TranscriptSegment["codeBlocks"]) => {
    if (!codeBlocks || codeBlocks.length === 0) return text

    let highlightedText = text
    codeBlocks.forEach((block) => {
      const codeText = text.substring(block.startIndex, block.endIndex)
      highlightedText = highlightedText.replace(
        codeText,
        `<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">${codeText}</code>`,
      )
    })

    return highlightedText
  }

  const filteredTranscript = transcript.filter(
    (segment) =>
      segment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      segment.keywords.some((keyword) => keyword.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const exportTranscript = () => {
    const transcriptText = transcript
      .map((segment) => `[${formatTime(segment.startTime)}] ${segment.text}`)
      .join("\n\n")

    const blob = new Blob([transcriptText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "transcript.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Show toast notification
    alert("Copied to clipboard!")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>AI Transcript Generator</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowTimestamps(!showTimestamps)}>
                {showTimestamps ? "Hide" : "Show"} Timestamps
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShowConfidence(!showConfidence)}>
                {showConfidence ? "Hide" : "Show"} Confidence
              </Button>
              {transcript.length > 0 && (
                <Button variant="outline" size="sm" onClick={exportTranscript}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button onClick={generateTranscript} disabled={isGenerating}>
              {isGenerating ? "Generating..." : "Generate Transcript"}
            </Button>
            {transcript.length > 0 && (
              <div className="flex-1">
                <Input
                  placeholder="Search transcript..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-md"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Transcript Content */}
      {transcript.length > 0 && (
        <Tabs defaultValue="transcript" className="w-full">
          <TabsList>
            <TabsTrigger value="transcript">Transcript</TabsTrigger>
            <TabsTrigger value="keywords">Keywords</TabsTrigger>
            <TabsTrigger value="code">Code Blocks</TabsTrigger>
          </TabsList>

          <TabsContent value="transcript" className="space-y-4">
            {filteredTranscript.map((segment) => (
              <Card
                key={segment.id}
                className={`cursor-pointer transition-all ${
                  selectedSegment === segment.id ? "border-blue-500 bg-blue-50" : "hover:shadow-md"
                }`}
                onClick={() => {
                  setSelectedSegment(segment.id)
                  onSeekTo?.(segment.startTime)
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {showTimestamps && (
                      <div className="flex flex-col items-center min-w-0">
                        <Badge variant="outline" className="text-xs">
                          {formatTime(segment.startTime)}
                        </Badge>
                        <div className="text-xs text-gray-500 mt-1">
                          {formatTime(segment.endTime - segment.startTime)}
                        </div>
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {segment.speaker && (
                          <Badge variant="secondary" className="text-xs">
                            {segment.speaker}
                          </Badge>
                        )}
                        {showConfidence && (
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              segment.confidence > 0.9
                                ? "border-green-500 text-green-700"
                                : segment.confidence > 0.8
                                  ? "border-yellow-500 text-yellow-700"
                                  : "border-red-500 text-red-700"
                            }`}
                          >
                            {Math.round(segment.confidence * 100)}%
                          </Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            copyToClipboard(segment.text)
                          }}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>

                      <p
                        className="text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: highlightCode(segment.text, segment.codeBlocks),
                        }}
                      />

                      {segment.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {segment.keywords.map((keyword, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {segment.codeBlocks && segment.codeBlocks.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {segment.codeBlocks.map((block, index) => (
                            <div key={index} className="bg-gray-900 text-gray-100 p-3 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <Badge variant="secondary">{block.language}</Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    copyToClipboard(block.code)
                                  }}
                                >
                                  <Copy className="h-3 w-3" />
                                </Button>
                              </div>
                              <pre className="text-sm overflow-x-auto">
                                <code>{block.code}</code>
                              </pre>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="keywords" className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {Array.from(new Set(transcript.flatMap((s) => s.keywords))).map((keyword) => {
                    const segments = transcript.filter((s) => s.keywords.includes(keyword))
                    return (
                      <div key={keyword} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{keyword}</h3>
                          <Badge variant="outline">{segments.length} mentions</Badge>
                        </div>
                        <div className="space-y-2">
                          {segments.map((segment) => (
                            <div
                              key={segment.id}
                              className="text-sm text-gray-600 cursor-pointer hover:text-gray-900"
                              onClick={() => onSeekTo?.(segment.startTime)}
                            >
                              <Badge variant="outline" className="mr-2 text-xs">
                                {formatTime(segment.startTime)}
                              </Badge>
                              {segment.text.substring(0, 100)}...
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="code" className="space-y-4">
            {transcript
              .filter((s) => s.codeBlocks && s.codeBlocks.length > 0)
              .map((segment) => (
                <Card key={segment.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{formatTime(segment.startTime)}</Badge>
                        <span className="text-sm text-gray-600">Code from transcript</span>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => onSeekTo?.(segment.startTime)}>
                        <Play className="h-3 w-3 mr-2" />
                        Go to Video
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {segment.codeBlocks?.map((block, index) => (
                      <div key={index} className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <Badge variant="secondary">{block.language}</Badge>
                          <Button variant="ghost" size="sm" onClick={() => copyToClipboard(block.code)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <pre className="text-sm overflow-x-auto">
                          <code>{block.code}</code>
                        </pre>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      )}

      {isGenerating && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Generating transcript with AI...</p>
            <p className="text-sm text-gray-500 mt-2">
              Analyzing audio, detecting code segments, and extracting keywords
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

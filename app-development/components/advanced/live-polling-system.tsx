"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Users, Vote, Share2, Download, Play, Pause, Trash2, Plus, X } from "lucide-react"

interface PollOption {
  id: string
  text: string
  votes: number
  voters: string[]
}

interface Poll {
  id: string
  question: string
  description?: string
  type: "multiple_choice" | "single_choice" | "rating" | "text" | "yes_no"
  options: PollOption[]
  isActive: boolean
  isAnonymous: boolean
  allowMultipleVotes: boolean
  timeLimit?: number
  startTime: Date
  endTime?: Date
  totalVotes: number
  participants: number
  createdBy: string
  tags: string[]
}

interface PollResponse {
  id: string
  pollId: string
  userId: string
  userName: string
  selectedOptions: string[]
  textResponse?: string
  rating?: number
  timestamp: Date
}

interface LivePollStats {
  totalPolls: number
  activePolls: number
  totalResponses: number
  averageParticipation: number
  topPoll: string
}

export default function LivePollingSystem() {
  const [polls, setPolls] = useState<Poll[]>([
    {
      id: "1",
      question: "Which React pattern do you find most useful?",
      description: "Help us understand what topics to cover next",
      type: "single_choice",
      options: [
        { id: "1a", text: "Custom Hooks", votes: 45, voters: ["user1", "user2"] },
        { id: "1b", text: "Context API", votes: 32, voters: ["user3"] },
        { id: "1c", text: "Higher-Order Components", votes: 18, voters: [] },
        { id: "1d", text: "Render Props", votes: 12, voters: [] },
      ],
      isActive: true,
      isAnonymous: false,
      allowMultipleVotes: false,
      timeLimit: 300,
      startTime: new Date(Date.now() - 120000),
      totalVotes: 107,
      participants: 89,
      createdBy: "instructor",
      tags: ["react", "patterns", "learning"],
    },
    {
      id: "2",
      question: "Rate this lesson's difficulty (1-5)",
      type: "rating",
      options: [
        { id: "2a", text: "1 - Too Easy", votes: 5, voters: [] },
        { id: "2b", text: "2 - Easy", votes: 12, voters: [] },
        { id: "2c", text: "3 - Just Right", votes: 34, voters: [] },
        { id: "2d", text: "4 - Challenging", votes: 18, voters: [] },
        { id: "2e", text: "5 - Too Hard", votes: 3, voters: [] },
      ],
      isActive: false,
      isAnonymous: true,
      allowMultipleVotes: false,
      startTime: new Date(Date.now() - 600000),
      endTime: new Date(Date.now() - 300000),
      totalVotes: 72,
      participants: 72,
      createdBy: "instructor",
      tags: ["feedback", "difficulty"],
    },
  ])

  const [responses, setResponses] = useState<PollResponse[]>([])
  const [newPoll, setNewPoll] = useState({
    question: "",
    description: "",
    type: "single_choice" as Poll["type"],
    options: ["", ""],
    isAnonymous: false,
    allowMultipleVotes: false,
    timeLimit: 0,
    tags: "",
  })

  const [showCreatePoll, setShowCreatePoll] = useState(false)
  const [selectedPoll, setSelectedPoll] = useState<string | null>(polls[0]?.id || null)
  const [liveStats, setLiveStats] = useState<LivePollStats>({
    totalPolls: polls.length,
    activePolls: polls.filter((p) => p.isActive).length,
    totalResponses: polls.reduce((sum, p) => sum + p.totalVotes, 0),
    averageParticipation: 78.5,
    topPoll: polls[0]?.question || "",
  })

  const [currentUser] = useState({
    id: "current_user",
    name: "You",
    role: "participant",
  })

  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  // Simulate real-time vote updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPolls((prev) =>
        prev.map((poll) => {
          if (!poll.isActive) return poll

          // Simulate new votes
          const shouldAddVote = Math.random() > 0.7
          if (shouldAddVote) {
            const randomOptionIndex = Math.floor(Math.random() * poll.options.length)
            const updatedOptions = poll.options.map((option, index) =>
              index === randomOptionIndex ? { ...option, votes: option.votes + 1 } : option,
            )

            return {
              ...poll,
              options: updatedOptions,
              totalVotes: poll.totalVotes + 1,
              participants: poll.participants + (Math.random() > 0.8 ? 1 : 0),
            }
          }

          return poll
        }),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Update live stats
  useEffect(() => {
    setLiveStats({
      totalPolls: polls.length,
      activePolls: polls.filter((p) => p.isActive).length,
      totalResponses: polls.reduce((sum, p) => sum + p.totalVotes, 0),
      averageParticipation:
        polls.length > 0
          ? (polls.reduce((sum, p) => sum + p.totalVotes / Math.max(p.participants, 1), 0) / polls.length) * 100
          : 0,
      topPoll: polls.sort((a, b) => b.totalVotes - a.totalVotes)[0]?.question || "",
    })
  }, [polls])

  const createPoll = () => {
    if (!newPoll.question.trim()) return

    const poll: Poll = {
      id: Date.now().toString(),
      question: newPoll.question,
      description: newPoll.description,
      type: newPoll.type,
      options: newPoll.options
        .filter((opt) => opt.trim())
        .map((opt, index) => ({
          id: `${Date.now()}_${index}`,
          text: opt,
          votes: 0,
          voters: [],
        })),
      isActive: true,
      isAnonymous: newPoll.isAnonymous,
      allowMultipleVotes: newPoll.allowMultipleVotes,
      timeLimit: newPoll.timeLimit > 0 ? newPoll.timeLimit : undefined,
      startTime: new Date(),
      totalVotes: 0,
      participants: 0,
      createdBy: currentUser.id,
      tags: newPoll.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    }

    setPolls((prev) => [poll, ...prev])
    setSelectedPoll(poll.id)
    setShowCreatePoll(false)

    // Reset form
    setNewPoll({
      question: "",
      description: "",
      type: "single_choice",
      options: ["", ""],
      isAnonymous: false,
      allowMultipleVotes: false,
      timeLimit: 0,
      tags: "",
    })
  }

  const votePoll = (pollId: string, optionIds: string[]) => {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id !== pollId) return poll

        const updatedOptions = poll.options.map((option) => {
          if (optionIds.includes(option.id)) {
            return {
              ...option,
              votes: option.votes + 1,
              voters: [...option.voters, currentUser.id],
            }
          }
          return option
        })

        return {
          ...poll,
          options: updatedOptions,
          totalVotes: poll.totalVotes + 1,
        }
      }),
    )

    // Add response
    const response: PollResponse = {
      id: Date.now().toString(),
      pollId,
      userId: currentUser.id,
      userName: currentUser.name,
      selectedOptions: optionIds,
      timestamp: new Date(),
    }

    setResponses((prev) => [...prev, response])
    setSelectedOptions([])
  }

  const togglePollStatus = (pollId: string) => {
    setPolls((prev) =>
      prev.map((poll) =>
        poll.id === pollId
          ? {
              ...poll,
              isActive: !poll.isActive,
              endTime: poll.isActive ? new Date() : undefined,
            }
          : poll,
      ),
    )
  }

  const deletePoll = (pollId: string) => {
    setPolls((prev) => prev.filter((poll) => poll.id !== pollId))
    if (selectedPoll === pollId) {
      setSelectedPoll(polls.find((p) => p.id !== pollId)?.id || null)
    }
  }

  const exportPollResults = (poll: Poll) => {
    const results = {
      poll: {
        question: poll.question,
        type: poll.type,
        totalVotes: poll.totalVotes,
        participants: poll.participants,
        startTime: poll.startTime,
        endTime: poll.endTime,
      },
      options: poll.options.map((option) => ({
        text: option.text,
        votes: option.votes,
        percentage: poll.totalVotes > 0 ? ((option.votes / poll.totalVotes) * 100).toFixed(1) : 0,
      })),
      responses: responses.filter((r) => r.pollId === poll.id),
    }

    const blob = new Blob([JSON.stringify(results, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `poll-results-${poll.id}.json`
    a.click()
  }

  const sharePoll = async (poll: Poll) => {
    const pollUrl = `https://teachinpublic.dev/poll/${poll.id}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: poll.question,
          text: `Vote on: ${poll.question}`,
          url: pollUrl,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      await navigator.clipboard.writeText(pollUrl)
      alert("Poll link copied to clipboard!")
    }
  }

  const addPollOption = () => {
    setNewPoll((prev) => ({
      ...prev,
      options: [...prev.options, ""],
    }))
  }

  const updatePollOption = (index: number, value: string) => {
    setNewPoll((prev) => ({
      ...prev,
      options: prev.options.map((opt, i) => (i === index ? value : opt)),
    }))
  }

  const removePollOption = (index: number) => {
    if (newPoll.options.length > 2) {
      setNewPoll((prev) => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index),
      }))
    }
  }

  const selectedPollData = polls.find((p) => p.id === selectedPoll)

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar - Poll List & Stats */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Stats Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold mb-3">Live Polling Dashboard</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-blue-50 p-2 rounded">
              <div className="text-blue-600 font-medium">{liveStats.totalPolls}</div>
              <div className="text-blue-500">Total Polls</div>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <div className="text-green-600 font-medium">{liveStats.activePolls}</div>
              <div className="text-green-500">Active</div>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <div className="text-purple-600 font-medium">{liveStats.totalResponses}</div>
              <div className="text-purple-500">Responses</div>
            </div>
            <div className="bg-orange-50 p-2 rounded">
              <div className="text-orange-600 font-medium">{liveStats.averageParticipation.toFixed(1)}%</div>
              <div className="text-orange-500">Participation</div>
            </div>
          </div>
        </div>

        {/* Create Poll Button */}
        <div className="p-4 border-b border-gray-200">
          <Button onClick={() => setShowCreatePoll(true)} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Create New Poll
          </Button>
        </div>

        {/* Poll List */}
        <div className="flex-1 overflow-y-auto">
          {polls.map((poll) => (
            <div
              key={poll.id}
              className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                selectedPoll === poll.id ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
              }`}
              onClick={() => setSelectedPoll(poll.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate">{poll.question}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={poll.isActive ? "default" : "secondary"} className="text-xs">
                      {poll.isActive ? "Live" : "Ended"}
                    </Badge>
                    <span className="text-xs text-gray-500">{poll.totalVotes} votes</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {poll.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation()
                      togglePollStatus(poll.id)
                    }}
                  >
                    {poll.isActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {showCreatePoll ? (
          /* Create Poll Form */
          <div className="p-6">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Create New Poll</h2>
                <Button variant="ghost" onClick={() => setShowCreatePoll(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label htmlFor="question">Poll Question *</Label>
                    <Input
                      id="question"
                      value={newPoll.question}
                      onChange={(e) => setNewPoll((prev) => ({ ...prev, question: e.target.value }))}
                      placeholder="What would you like to ask?"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      value={newPoll.description}
                      onChange={(e) => setNewPoll((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Add context or instructions..."
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Poll Type</Label>
                    <Select
                      value={newPoll.type}
                      onValueChange={(value: Poll["type"]) => setNewPoll((prev) => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single_choice">Single Choice</SelectItem>
                        <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                        <SelectItem value="rating">Rating Scale</SelectItem>
                        <SelectItem value="yes_no">Yes/No</SelectItem>
                        <SelectItem value="text">Text Response</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {(newPoll.type === "single_choice" || newPoll.type === "multiple_choice") && (
                    <div>
                      <Label>Options</Label>
                      <div className="space-y-2 mt-1">
                        {newPoll.options.map((option, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={option}
                              onChange={(e) => updatePollOption(index, e.target.value)}
                              placeholder={`Option ${index + 1}`}
                            />
                            {newPoll.options.length > 2 && (
                              <Button type="button" variant="ghost" size="sm" onClick={() => removePollOption(index)}>
                                <X className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={addPollOption}>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Option
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="anonymous"
                        checked={newPoll.isAnonymous}
                        onCheckedChange={(checked) => setNewPoll((prev) => ({ ...prev, isAnonymous: checked }))}
                      />
                      <Label htmlFor="anonymous">Anonymous voting</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="multiple"
                        checked={newPoll.allowMultipleVotes}
                        onCheckedChange={(checked) => setNewPoll((prev) => ({ ...prev, allowMultipleVotes: checked }))}
                      />
                      <Label htmlFor="multiple">Allow multiple votes</Label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="timeLimit">Time Limit (seconds, 0 = no limit)</Label>
                    <Input
                      id="timeLimit"
                      type="number"
                      value={newPoll.timeLimit}
                      onChange={(e) =>
                        setNewPoll((prev) => ({ ...prev, timeLimit: Number.parseInt(e.target.value) || 0 }))
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={newPoll.tags}
                      onChange={(e) => setNewPoll((prev) => ({ ...prev, tags: e.target.value }))}
                      placeholder="react, javascript, tutorial"
                      className="mt-1"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={createPoll} className="flex-1">
                      Create Poll
                    </Button>
                    <Button variant="outline" onClick={() => setShowCreatePoll(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : selectedPollData ? (
          /* Poll Details */
          <div className="flex-1 flex flex-col">
            {/* Poll Header */}
            <div className="p-6 border-b border-gray-200 bg-white">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold">{selectedPollData.question}</h1>
                    <Badge variant={selectedPollData.isActive ? "default" : "secondary"}>
                      {selectedPollData.isActive ? "Live" : "Ended"}
                    </Badge>
                  </div>
                  {selectedPollData.description && <p className="text-gray-600 mb-3">{selectedPollData.description}</p>}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Vote className="w-4 h-4" />
                      {selectedPollData.totalVotes} votes
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {selectedPollData.participants} participants
                    </span>
                    <span>Started {selectedPollData.startTime.toLocaleTimeString()}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => sharePoll(selectedPollData)}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => exportPollResults(selectedPollData)}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => togglePollStatus(selectedPollData.id)}>
                    {selectedPollData.isActive ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        End Poll
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Restart
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => deletePoll(selectedPollData.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Poll Content */}
            <div className="flex-1 p-6">
              <Tabs defaultValue="vote" className="h-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="vote">Vote & Results</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="responses">Responses</TabsTrigger>
                </TabsList>

                <TabsContent value="vote" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Voting Interface */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Cast Your Vote</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedPollData.isActive ? (
                          <div className="space-y-3">
                            {selectedPollData.options.map((option) => (
                              <div
                                key={option.id}
                                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                                  selectedOptions.includes(option.id)
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-gray-200 hover:border-gray-300"
                                }`}
                                onClick={() => {
                                  if (selectedPollData.allowMultipleVotes) {
                                    setSelectedOptions((prev) =>
                                      prev.includes(option.id)
                                        ? prev.filter((id) => id !== option.id)
                                        : [...prev, option.id],
                                    )
                                  } else {
                                    setSelectedOptions([option.id])
                                  }
                                }}
                              >
                                <div className="flex items-center justify-between">
                                  <span>{option.text}</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">{option.votes}</span>
                                    <div
                                      className={`w-4 h-4 rounded border-2 ${
                                        selectedOptions.includes(option.id)
                                          ? "bg-blue-500 border-blue-500"
                                          : "border-gray-300"
                                      }`}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                            <Button
                              onClick={() => votePoll(selectedPollData.id, selectedOptions)}
                              disabled={selectedOptions.length === 0}
                              className="w-full"
                            >
                              Submit Vote
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-500">This poll has ended</div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Live Results */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5" />
                          Live Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {selectedPollData.options.map((option) => {
                            const percentage =
                              selectedPollData.totalVotes > 0 ? (option.votes / selectedPollData.totalVotes) * 100 : 0

                            return (
                              <div key={option.id}>
                                <div className="flex justify-between text-sm mb-1">
                                  <span>{option.text}</span>
                                  <span>
                                    {option.votes} ({percentage.toFixed(1)}%)
                                  </span>
                                </div>
                                <Progress value={percentage} className="h-2" />
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Participation Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-green-600">
                          {selectedPollData.participants > 0
                            ? ((selectedPollData.totalVotes / selectedPollData.participants) * 100).toFixed(1)
                            : 0}
                          %
                        </div>
                        <p className="text-sm text-gray-500">
                          {selectedPollData.totalVotes} votes from {selectedPollData.participants} participants
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Most Popular Option</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {(() => {
                          const topOption = selectedPollData.options.reduce((max, option) =>
                            option.votes > max.votes ? option : max,
                          )
                          return (
                            <div>
                              <div className="text-lg font-semibold">{topOption.text}</div>
                              <div className="text-sm text-gray-500">{topOption.votes} votes</div>
                            </div>
                          )
                        })()}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Poll Duration</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-lg font-semibold">
                          {selectedPollData.endTime
                            ? `${Math.round((selectedPollData.endTime.getTime() - selectedPollData.startTime.getTime()) / 60000)} minutes`
                            : `${Math.round((Date.now() - selectedPollData.startTime.getTime()) / 60000)} minutes (ongoing)`}
                        </div>
                        <p className="text-sm text-gray-500">
                          Started at {selectedPollData.startTime.toLocaleTimeString()}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="responses" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Individual Responses</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {responses
                          .filter((r) => r.pollId === selectedPollData.id)
                          .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                          .map((response) => (
                            <div key={response.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div>
                                <span className="font-medium">
                                  {selectedPollData.isAnonymous ? "Anonymous" : response.userName}
                                </span>
                                <div className="text-sm text-gray-600">
                                  {response.selectedOptions
                                    .map((optionId) => {
                                      const option = selectedPollData.options.find((o) => o.id === optionId)
                                      return option?.text
                                    })
                                    .join(", ")}
                                </div>
                              </div>
                              <span className="text-sm text-gray-500">{response.timestamp.toLocaleTimeString()}</span>
                            </div>
                          ))}
                        {responses.filter((r) => r.pollId === selectedPollData.id).length === 0 && (
                          <div className="text-center py-8 text-gray-500">No responses yet</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        ) : (
          /* No Poll Selected */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Vote className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-600 mb-2">No Poll Selected</h2>
              <p className="text-gray-500">Select a poll from the sidebar or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

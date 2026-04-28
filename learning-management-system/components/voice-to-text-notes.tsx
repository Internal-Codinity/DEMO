"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Mic, MicOff, Play, Pause, Save, Download } from "lucide-react"

interface VoiceNote {
  id: string
  title: string
  transcript: string
  audioBlob?: Blob
  duration: number
  createdAt: Date
  language: string
  confidence: number
  keywords: string[]
}

interface RecordingSession {
  isRecording: boolean
  isPaused: boolean
  startTime: Date | null
  duration: number
  currentTranscript: string
}

export function VoiceToTextNotes() {
  const [voiceNotes, setVoiceNotes] = useState<VoiceNote[]>([])
  const [session, setSession] = useState<RecordingSession>({
    isRecording: false,
    isPaused: false,
    startTime: null,
    duration: 0,
    currentTranscript: "",
  })
  const [selectedNote, setSelectedNote] = useState<VoiceNote | null>(null)
  const [isSupported, setIsSupported] = useState(false)
  const [editingTranscript, setEditingTranscript] = useState("")

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recognitionRef = useRef<any>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Check for browser support
    const hasMediaRecorder = "MediaRecorder" in window
    const hasSpeechRecognition = "webkitSpeechRecognition" in window || "SpeechRecognition" in window
    setIsSupported(hasMediaRecorder && hasSpeechRecognition)

    // Mock data
    setVoiceNotes([
      {
        id: "1",
        title: "React Hooks Lecture",
        transcript:
          "Today we're going to learn about React Hooks. Hooks are functions that let you use state and other React features without writing a class component. The most commonly used hooks are useState for managing state and useEffect for handling side effects.",
        duration: 180,
        createdAt: new Date("2024-01-15"),
        language: "en-US",
        confidence: 0.92,
        keywords: ["React", "Hooks", "useState", "useEffect", "state", "components"],
      },
      {
        id: "2",
        title: "JavaScript ES6 Features",
        transcript:
          "ES6 introduced many new features to JavaScript including arrow functions, destructuring, template literals, and the spread operator. These features make JavaScript code more concise and readable.",
        duration: 240,
        createdAt: new Date("2024-01-18"),
        language: "en-US",
        confidence: 0.88,
        keywords: ["JavaScript", "ES6", "arrow functions", "destructuring", "template literals"],
      },
    ])

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const startRecording = async () => {
    if (!isSupported) return

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

      // Setup MediaRecorder
      mediaRecorderRef.current = new MediaRecorder(stream)
      const audioChunks: BlobPart[] = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunks.push(event.data)
      }

      // Setup Speech Recognition
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onresult = (event: any) => {
        let transcript = ""
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript
        }
        setSession((prev) => ({ ...prev, currentTranscript: transcript }))
      }

      // Start recording
      mediaRecorderRef.current.start()
      recognitionRef.current.start()

      setSession({
        isRecording: true,
        isPaused: false,
        startTime: new Date(),
        duration: 0,
        currentTranscript: "",
      })

      // Start timer
      intervalRef.current = setInterval(() => {
        setSession((prev) => ({
          ...prev,
          duration: prev.startTime ? Date.now() - prev.startTime.getTime() : 0,
        }))
      }, 1000)
    } catch (error) {
      console.error("Error starting recording:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && recognitionRef.current) {
      mediaRecorderRef.current.stop()
      recognitionRef.current.stop()

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }

      // Create voice note
      const newNote: VoiceNote = {
        id: Date.now().toString(),
        title: `Voice Note ${new Date().toLocaleDateString()}`,
        transcript: session.currentTranscript,
        duration: session.duration,
        createdAt: new Date(),
        language: "en-US",
        confidence: 0.85,
        keywords: extractKeywords(session.currentTranscript),
      }

      setVoiceNotes((prev) => [newNote, ...prev])
      setSession({
        isRecording: false,
        isPaused: false,
        startTime: null,
        duration: 0,
        currentTranscript: "",
      })
    }
  }

  const pauseRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setSession((prev) => ({ ...prev, isPaused: true }))

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const resumeRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start()
      setSession((prev) => ({ ...prev, isPaused: false }))

      intervalRef.current = setInterval(() => {
        setSession((prev) => ({
          ...prev,
          duration: prev.startTime ? Date.now() - prev.startTime.getTime() : 0,
        }))
      }, 1000)
    }
  }

  const extractKeywords = (text: string): string[] => {
    // Simple keyword extraction (in real app, use NLP library)
    const words = text.toLowerCase().split(/\W+/)
    const commonWords = [
      "the",
      "a",
      "an",
      "and",
      "or",
      "but",
      "in",
      "on",
      "at",
      "to",
      "for",
      "of",
      "with",
      "by",
      "is",
      "are",
      "was",
      "were",
      "be",
      "been",
      "have",
      "has",
      "had",
      "do",
      "does",
      "did",
      "will",
      "would",
      "could",
      "should",
    ]
    return words.filter((word) => word.length > 3 && !commonWords.includes(word)).slice(0, 6)
  }

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const saveEditedTranscript = () => {
    if (!selectedNote) return

    setVoiceNotes((prev) =>
      prev.map((note) => (note.id === selectedNote.id ? { ...note, transcript: editingTranscript } : note)),
    )
    setSelectedNote({ ...selectedNote, transcript: editingTranscript })
    setEditingTranscript("")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Voice-to-Text Notes
          </CardTitle>
          <CardDescription>Audio note capture and transcription</CardDescription>
        </CardHeader>
        <CardContent>
          {!isSupported && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-yellow-800">
                Voice recording is not supported in your browser. Please use Chrome, Firefox, or Safari.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recording Interface */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Record New Note</h3>

              {!session.isRecording ? (
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                    <Mic className="h-12 w-12 text-red-600" />
                  </div>
                  <Button onClick={startRecording} disabled={!isSupported} className="w-full">
                    Start Recording
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <Mic className="h-12 w-12 text-white" />
                    </div>
                    <div className="mt-4">
                      <div className="text-2xl font-bold">{formatDuration(session.duration)}</div>
                      <Badge variant={session.isPaused ? "secondary" : "destructive"}>
                        {session.isPaused ? "Paused" : "Recording"}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!session.isPaused ? (
                      <Button variant="outline" onClick={pauseRecording} className="flex-1">
                        <Pause className="h-4 w-4 mr-2" />
                        Pause
                      </Button>
                    ) : (
                      <Button variant="outline" onClick={resumeRecording} className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        Resume
                      </Button>
                    )}
                    <Button variant="destructive" onClick={stopRecording} className="flex-1">
                      <MicOff className="h-4 w-4 mr-2" />
                      Stop
                    </Button>
                  </div>

                  {session.currentTranscript && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Live Transcript:</h4>
                      <p className="text-sm">{session.currentTranscript}</p>
                    </div>
                  )}
                </div>
              )}
            </Card>

            {/* Voice Notes List */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Voice Notes ({voiceNotes.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {voiceNotes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedNote?.id === note.id ? "border-primary bg-primary/5" : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedNote(note)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{note.title}</h4>
                      <Badge variant="outline">{formatDuration(note.duration * 1000)}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{note.transcript}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">{note.createdAt.toLocaleDateString()}</span>
                      <Badge variant="secondary">{Math.round(note.confidence * 100)}% confidence</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Selected Note Details */}
          {selectedNote && (
            <Card className="p-6 mt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{selectedNote.title}</h3>
                  <p className="text-sm text-gray-600">
                    {selectedNote.createdAt.toLocaleDateString()} • {formatDuration(selectedNote.duration * 1000)} •
                    {Math.round(selectedNote.confidence * 100)}% confidence
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button size="sm" onClick={() => setEditingTranscript(selectedNote.transcript)}>
                    Edit
                  </Button>
                </div>
              </div>

              {editingTranscript ? (
                <div className="space-y-4">
                  <Textarea value={editingTranscript} onChange={(e) => setEditingTranscript(e.target.value)} rows={8} />
                  <div className="flex gap-2">
                    <Button onClick={saveEditedTranscript}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setEditingTranscript("")}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Transcript:</h4>
                    <p className="text-sm leading-relaxed">{selectedNote.transcript}</p>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Keywords:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedNote.keywords.map((keyword, index) => (
                        <Badge key={index} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

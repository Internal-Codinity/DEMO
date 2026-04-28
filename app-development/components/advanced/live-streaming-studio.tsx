"use client"

import { useState, useRef, useEffect } from "react"
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  MessageCircle,
  Share2,
  RepeatIcon as Record,
  Square,
  Settings,
  Monitor,
  Maximize,
  Minimize,
  Heart,
  Gift,
  Star,
  TrendingUp,
  Eye,
  Clock,
  Zap,
  Crown,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"

interface StreamSettings {
  quality: "480p" | "720p" | "1080p" | "4K"
  bitrate: number
  fps: number
  audioQuality: "standard" | "high" | "studio"
  codec: "H.264" | "H.265" | "VP9" | "AV1"
  lowLatency: boolean
  adaptiveBitrate: boolean
}

interface ChatMessage {
  id: string
  user: string
  avatar?: string
  message: string
  timestamp: Date
  type: "message" | "super" | "donation" | "follow" | "subscription"
  amount?: number
  badges?: string[]
  emotes?: { name: string; url: string }[]
}

interface StreamStats {
  viewers: number
  likes: number
  duration: string
  peakViewers: number
  totalMessages: number
  followers: number
  subscribers: number
  revenue: number
  engagement: number
  watchTime: number
}

interface StreamAlert {
  id: string
  type: "follow" | "subscribe" | "donation" | "raid"
  user: string
  amount?: number
  message?: string
  timestamp: Date
}

interface MultiStreamPlatform {
  name: string
  enabled: boolean
  key: string
  viewers: number
  status: "connected" | "disconnected" | "error"
}

export default function LiveStreamingStudio() {
  const [isStreaming, setIsStreaming] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [streamTitle, setStreamTitle] = useState("Advanced React Patterns & Performance Optimization")
  const [streamCategory, setStreamCategory] = useState("Software Development")
  const [streamTags, setStreamTags] = useState(["React", "JavaScript", "Tutorial", "Live Coding"])
  const [streamAlerts, setStreamAlerts] = useState<StreamAlert[]>([])
  const [activeTab, setActiveTab] = useState("chat")
  const [moderationMode, setModerationMode] = useState(false)
  const [slowMode, setSlowMode] = useState(0)
  const [subscriberOnly, setSubscriberOnly] = useState(false)

  const [streamSettings, setStreamSettings] = useState<StreamSettings>({
    quality: "1080p",
    bitrate: 6000,
    fps: 60,
    audioQuality: "studio",
    codec: "H.264",
    lowLatency: true,
    adaptiveBitrate: true,
  })

  const [streamStats, setStreamStats] = useState<StreamStats>({
    viewers: 0,
    likes: 0,
    duration: "00:00:00",
    peakViewers: 0,
    totalMessages: 0,
    followers: 12543,
    subscribers: 3421,
    revenue: 0,
    engagement: 0,
    watchTime: 0,
  })

  const [multiStreamPlatforms, setMultiStreamPlatforms] = useState<MultiStreamPlatform[]>([
    { name: "YouTube", enabled: true, key: "yt_key_123", viewers: 0, status: "connected" },
    { name: "Twitch", enabled: true, key: "tw_key_456", viewers: 0, status: "connected" },
    { name: "LinkedIn", enabled: false, key: "", viewers: 0, status: "disconnected" },
    { name: "Twitter", enabled: false, key: "", viewers: 0, status: "disconnected" },
  ])

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  // Advanced chat messages with different types
  const mockChatMessages: ChatMessage[] = [
    {
      id: "1",
      user: "CodeMaster_Pro",
      avatar: "/placeholder.svg?height=32&width=32",
      message: "This React optimization technique is mind-blowing! 🤯",
      timestamp: new Date(Date.now() - 30000),
      type: "message",
      badges: ["subscriber", "moderator"],
    },
    {
      id: "2",
      user: "DevLearner2024",
      message: "Thanks for the $10 donation! Keep up the amazing content! 💖",
      timestamp: new Date(Date.now() - 25000),
      type: "donation",
      amount: 10,
      badges: ["subscriber"],
    },
    {
      id: "3",
      user: "ReactNinja",
      message: "Just followed! This is exactly what I needed to learn",
      timestamp: new Date(Date.now() - 20000),
      type: "follow",
      badges: ["new_follower"],
    },
    {
      id: "4",
      user: "FullStackDev",
      message: "Can you show the performance profiler again? 🔥",
      timestamp: new Date(Date.now() - 15000),
      type: "message",
      badges: ["subscriber", "vip"],
    },
    {
      id: "5",
      user: "TechEnthusiast",
      message: "Subscribed! This content is pure gold ⭐",
      timestamp: new Date(Date.now() - 10000),
      type: "subscription",
      badges: ["new_subscriber"],
    },
  ]

  // Initialize chat and start simulations
  useEffect(() => {
    setChatMessages(mockChatMessages)

    // Simulate live stats updates
    const statsInterval = setInterval(() => {
      if (isStreaming) {
        setStreamStats((prev) => {
          const newViewers = Math.max(0, prev.viewers + Math.floor(Math.random() * 20) - 8)
          const newLikes = prev.likes + Math.floor(Math.random() * 5)
          const newMessages = prev.totalMessages + Math.floor(Math.random() * 3)

          return {
            ...prev,
            viewers: newViewers,
            likes: newLikes,
            totalMessages: newMessages,
            duration: updateDuration(prev.duration),
            peakViewers: Math.max(prev.peakViewers, newViewers),
            engagement: Math.min(100, ((newLikes + newMessages) / Math.max(1, newViewers)) * 100),
            watchTime: prev.watchTime + 5,
            revenue: prev.revenue + (Math.random() > 0.95 ? Math.floor(Math.random() * 20) + 5 : 0),
          }
        })

        // Update platform viewers
        setMultiStreamPlatforms((prev) =>
          prev.map((platform) => ({
            ...platform,
            viewers: platform.enabled ? Math.floor(Math.random() * 500) + 50 : 0,
          })),
        )
      }
    }, 5000)

    // Simulate new chat messages
    const chatInterval = setInterval(() => {
      if (isStreaming && Math.random() > 0.7) {
        const newMessage: ChatMessage = {
          id: Date.now().toString(),
          user: `User${Math.floor(Math.random() * 1000)}`,
          message: getRandomChatMessage(),
          timestamp: new Date(),
          type: Math.random() > 0.9 ? "donation" : "message",
          amount: Math.random() > 0.9 ? Math.floor(Math.random() * 50) + 5 : undefined,
          badges: Math.random() > 0.5 ? ["subscriber"] : [],
        }
        setChatMessages((prev) => [...prev.slice(-49), newMessage])
      }
    }, 8000)

    // Simulate stream alerts
    const alertInterval = setInterval(() => {
      if (isStreaming && Math.random() > 0.8) {
        const alertTypes = ["follow", "subscribe", "donation"] as const
        const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)]

        const newAlert: StreamAlert = {
          id: Date.now().toString(),
          type: alertType,
          user: `User${Math.floor(Math.random() * 1000)}`,
          amount: alertType === "donation" ? Math.floor(Math.random() * 100) + 5 : undefined,
          message: alertType === "follow" ? "Thanks for the follow!" : undefined,
          timestamp: new Date(),
        }

        setStreamAlerts((prev) => [...prev.slice(-9), newAlert])

        // Auto-remove alert after 5 seconds
        setTimeout(() => {
          setStreamAlerts((prev) => prev.filter((alert) => alert.id !== newAlert.id))
        }, 5000)
      }
    }, 12000)

    return () => {
      clearInterval(statsInterval)
      clearInterval(chatInterval)
      clearInterval(alertInterval)
    }
  }, [isStreaming])

  const getRandomChatMessage = () => {
    const messages = [
      "This is amazing! 🔥",
      "Can you explain that again?",
      "Love this tutorial!",
      "What IDE are you using?",
      "This helped me so much!",
      "More React content please!",
      "You're the best teacher! 👨‍🏫",
      "Can you show the code again?",
      "This is exactly what I needed!",
      "Thanks for the great content! 🙏",
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const updateDuration = (currentDuration: string) => {
    const [hours, minutes, seconds] = currentDuration.split(":").map(Number)
    const totalSeconds = hours * 3600 + minutes * 60 + seconds + 5
    const newHours = Math.floor(totalSeconds / 3600)
    const newMinutes = Math.floor((totalSeconds % 3600) / 60)
    const newSeconds = totalSeconds % 60

    return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}:${newSeconds.toString().padStart(2, "0")}`
  }

  const startStream = async () => {
    try {
      const constraints = {
        video: {
          width: { ideal: streamSettings.quality === "4K" ? 3840 : streamSettings.quality === "1080p" ? 1920 : 1280 },
          height: { ideal: streamSettings.quality === "4K" ? 2160 : streamSettings.quality === "1080p" ? 1080 : 720 },
          frameRate: { ideal: streamSettings.fps },
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: streamSettings.audioQuality === "studio" ? 48000 : 44100,
        },
      }

      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      // Setup media recorder for recording
      if (MediaRecorder.isTypeSupported("video/webm; codecs=vp9")) {
        mediaRecorderRef.current = new MediaRecorder(stream, {
          mimeType: "video/webm; codecs=vp9",
          videoBitsPerSecond: streamSettings.bitrate * 1000,
        })
      }

      setIsStreaming(true)
      setStreamStats((prev) => ({
        ...prev,
        viewers: Math.floor(Math.random() * 50) + 10,
        duration: "00:00:00",
      }))

      // Simulate connection to streaming platforms
      setMultiStreamPlatforms((prev) =>
        prev.map((platform) => ({
          ...platform,
          status: platform.enabled ? "connected" : "disconnected",
        })),
      )
    } catch (error) {
      console.error("Error accessing media devices:", error)
      alert("Unable to access camera/microphone. Please check permissions and try again.")
    }
  }

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
    }
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
    }

    setIsStreaming(false)
    setIsRecording(false)
    setStreamStats((prev) => ({ ...prev, viewers: 0 }))
    setMultiStreamPlatforms((prev) =>
      prev.map((platform) => ({
        ...platform,
        status: "disconnected",
        viewers: 0,
      })),
    )
  }

  const toggleRecording = () => {
    if (!mediaRecorderRef.current) return

    if (isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    } else {
      const chunks: BlobPart[] = []
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `stream-recording-${Date.now()}.webm`
        a.click()
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = isMuted
      }
    }
  }

  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff)
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = isVideoOff
      }
    }
  }

  const sendChatMessage = () => {
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      user: "You (Streamer)",
      message: newMessage,
      timestamp: new Date(),
      type: "message",
      badges: ["streamer", "verified"],
    }

    setChatMessages((prev) => [...prev, message])
    setNewMessage("")
    setStreamStats((prev) => ({ ...prev, totalMessages: prev.totalMessages + 1 }))
  }

  const shareStream = async () => {
    const streamUrl = `https://teachinpublic.dev/live/${Date.now()}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: streamTitle,
          text: `Watch my live coding stream: ${streamTitle}`,
          url: streamUrl,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      await navigator.clipboard.writeText(streamUrl)
      alert("Stream link copied to clipboard!")
    }
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-screen max-h-screen p-4">
      {/* Main Streaming Area */}
      <div className="xl:col-span-3 space-y-4">
        {/* Stream Preview with Advanced Controls */}
        <Card className="h-96 relative overflow-hidden">
          <CardContent className="p-0 h-full relative">
            <div className="relative h-full bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden">
              {isStreaming ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                  style={{ transform: isVideoOff ? "scale(0)" : "scale(1)" }}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-white">
                  <div className="text-center">
                    <Video className="h-20 w-20 mx-auto mb-6 opacity-50" />
                    <h3 className="text-2xl font-bold mb-2">Stream Preview</h3>
                    <p className="text-lg opacity-75 mb-4">Ready to go live?</p>
                    <div className="flex items-center justify-center gap-2 text-sm opacity-60">
                      <Monitor className="h-4 w-4" />
                      <span>
                        {streamSettings.quality} • {streamSettings.fps}fps • {streamSettings.bitrate}kbps
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Stream Overlays */}
              {isStreaming && (
                <>
                  {/* Live Indicator */}
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    LIVE
                  </div>

                  {/* Viewer Count */}
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    {streamStats.viewers.toLocaleString()} viewers
                  </div>

                  {/* Recording Indicator */}
                  {isRecording && (
                    <div className="absolute top-16 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      REC
                    </div>
                  )}

                  {/* Stream Alerts Overlay */}
                  <div className="absolute bottom-20 left-4 space-y-2">
                    {streamAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg shadow-lg animate-in slide-in-from-left duration-500"
                      >
                        <div className="flex items-center gap-2">
                          {alert.type === "follow" && <Heart className="h-5 w-5" />}
                          {alert.type === "subscribe" && <Star className="h-5 w-5" />}
                          {alert.type === "donation" && <Gift className="h-5 w-5" />}
                          <div>
                            <div className="font-bold">{alert.user}</div>
                            <div className="text-sm">
                              {alert.type === "follow" && "New Follower!"}
                              {alert.type === "subscribe" && "New Subscriber!"}
                              {alert.type === "donation" && `Donated $${alert.amount}!`}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stream Stats Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 text-white p-3 rounded-lg">
                    <div className="grid grid-cols-4 gap-4 text-center text-sm">
                      <div>
                        <div className="font-bold">{streamStats.duration}</div>
                        <div className="opacity-75">Duration</div>
                      </div>
                      <div>
                        <div className="font-bold">{streamStats.likes}</div>
                        <div className="opacity-75">Likes</div>
                      </div>
                      <div>
                        <div className="font-bold">{streamStats.totalMessages}</div>
                        <div className="opacity-75">Messages</div>
                      </div>
                      <div>
                        <div className="font-bold">{streamStats.engagement.toFixed(1)}%</div>
                        <div className="opacity-75">Engagement</div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Fullscreen Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-16 text-white hover:bg-white hover:bg-opacity-20"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Stream Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {!isStreaming ? (
                  <Button onClick={startStream} className="bg-red-600 hover:bg-red-700 text-white px-6">
                    <Video className="h-4 w-4 mr-2" />
                    Go Live
                  </Button>
                ) : (
                  <Button onClick={stopStream} variant="destructive" className="px-6">
                    <Square className="h-4 w-4 mr-2" />
                    End Stream
                  </Button>
                )}

                <Button
                  variant={isMuted ? "destructive" : "outline"}
                  onClick={toggleMute}
                  disabled={!isStreaming}
                  className="px-4"
                >
                  {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>

                <Button
                  variant={isVideoOff ? "destructive" : "outline"}
                  onClick={toggleVideo}
                  disabled={!isStreaming}
                  className="px-4"
                >
                  {isVideoOff ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                </Button>

                <Button
                  variant={isRecording ? "destructive" : "outline"}
                  onClick={toggleRecording}
                  disabled={!isStreaming}
                  className="px-4"
                >
                  {isRecording ? <Square className="h-4 w-4" /> : <Record className="h-4 w-4" />}
                </Button>

                <Button variant="outline" onClick={shareStream} disabled={!isStreaming} className="px-4">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{streamStats.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  <span>Peak: {streamStats.peakViewers}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span>{streamStats.engagement.toFixed(1)}% engagement</span>
                </div>
              </div>
            </div>

            {/* Multi-Platform Streaming Status */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {multiStreamPlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className={`p-3 rounded-lg border ${
                    platform.status === "connected" ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{platform.name}</span>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        platform.status === "connected" ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <div className="text-xs text-gray-600">
                    {platform.enabled ? `${platform.viewers} viewers` : "Disabled"}
                  </div>
                </div>
              ))}
            </div>

            {/* Stream Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Stream Title</label>
                <Input
                  value={streamTitle}
                  onChange={(e) => setStreamTitle(e.target.value)}
                  placeholder="Enter your stream title..."
                  className="mb-2"
                />
                <Input
                  value={streamCategory}
                  onChange={(e) => setStreamCategory(e.target.value)}
                  placeholder="Category (e.g., Software Development)"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {streamTags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Input
                  placeholder="Add tags (comma separated)"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      const value = e.currentTarget.value.trim()
                      if (value) {
                        setStreamTags((prev) => [...prev, value])
                        e.currentTarget.value = ""
                      }
                    }
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Stream Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="quality" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="quality">Quality</TabsTrigger>
                <TabsTrigger value="audio">Audio</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
                <TabsTrigger value="platforms">Platforms</TabsTrigger>
              </TabsList>

              <TabsContent value="quality" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Resolution</label>
                    <select
                      className="w-full p-2 border rounded-md"
                      value={streamSettings.quality}
                      onChange={(e) =>
                        setStreamSettings((prev) => ({
                          ...prev,
                          quality: e.target.value as StreamSettings["quality"],
                        }))
                      }
                    >
                      <option value="480p">480p (854×480)</option>
                      <option value="720p">720p (1280×720)</option>
                      <option value="1080p">1080p (1920×1080)</option>
                      <option value="4K">4K (3840×2160)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Bitrate: {streamSettings.bitrate} kbps</label>
                    <Slider
                      value={[streamSettings.bitrate]}
                      onValueChange={(value) => setStreamSettings((prev) => ({ ...prev, bitrate: value[0] }))}
                      max={15000}
                      min={1000}
                      step={500}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Frame Rate</label>
                    <select
                      className="w-full p-2 border rounded-md"
                      value={streamSettings.fps}
                      onChange={(e) => setStreamSettings((prev) => ({ ...prev, fps: Number.parseInt(e.target.value) }))}
                    >
                      <option value={24}>24 FPS</option>
                      <option value={30}>30 FPS</option>
                      <option value={60}>60 FPS</option>
                      <option value={120}>120 FPS</option>
                    </select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="audio" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Audio Quality</label>
                    <select
                      className="w-full p-2 border rounded-md"
                      value={streamSettings.audioQuality}
                      onChange={(e) =>
                        setStreamSettings((prev) => ({
                          ...prev,
                          audioQuality: e.target.value as StreamSettings["audioQuality"],
                        }))
                      }
                    >
                      <option value="standard">Standard (44.1kHz)</option>
                      <option value="high">High (48kHz)</option>
                      <option value="studio">Studio (48kHz, Enhanced)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Codec</label>
                    <select
                      className="w-full p-2 border rounded-md"
                      value={streamSettings.codec}
                      onChange={(e) =>
                        setStreamSettings((prev) => ({
                          ...prev,
                          codec: e.target.value as StreamSettings["codec"],
                        }))
                      }
                    >
                      <option value="H.264">H.264 (Most Compatible)</option>
                      <option value="H.265">H.265 (Better Compression)</option>
                      <option value="VP9">VP9 (Open Source)</option>
                      <option value="AV1">AV1 (Next-Gen)</option>
                    </select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Low Latency Mode</label>
                      <p className="text-xs text-gray-600">Reduces stream delay for real-time interaction</p>
                    </div>
                    <Switch
                      checked={streamSettings.lowLatency}
                      onCheckedChange={(checked) => setStreamSettings((prev) => ({ ...prev, lowLatency: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Adaptive Bitrate</label>
                      <p className="text-xs text-gray-600">Automatically adjusts quality based on connection</p>
                    </div>
                    <Switch
                      checked={streamSettings.adaptiveBitrate}
                      onCheckedChange={(checked) =>
                        setStreamSettings((prev) => ({ ...prev, adaptiveBitrate: checked }))
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="platforms" className="space-y-4">
                <div className="space-y-3">
                  {multiStreamPlatforms.map((platform, index) => (
                    <div key={platform.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Switch
                          checked={platform.enabled}
                          onCheckedChange={(checked) => {
                            setMultiStreamPlatforms((prev) =>
                              prev.map((p, i) => (i === index ? { ...p, enabled: checked } : p)),
                            )
                          }}
                        />
                        <div>
                          <div className="font-medium">{platform.name}</div>
                          <div className="text-xs text-gray-600">{platform.enabled ? "Connected" : "Disabled"}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">{platform.viewers} viewers</div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Chat & Analytics Sidebar */}
      <div className="xl:col-span-1 space-y-4">
        {/* Live Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Live Analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{streamStats.viewers}</div>
                <div className="text-xs text-blue-600">Current</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{streamStats.peakViewers}</div>
                <div className="text-xs text-green-600">Peak</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Engagement Rate</span>
                <span className="font-medium">{streamStats.engagement.toFixed(1)}%</span>
              </div>
              <Progress value={streamStats.engagement} className="h-2" />
            </div>

            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Followers</span>
                <span className="font-medium">{streamStats.followers.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subscribers</span>
                <span className="font-medium">{streamStats.subscribers.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-medium text-green-600">${streamStats.revenue}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Watch Time</span>
                <span className="font-medium">
                  {Math.floor(streamStats.watchTime / 60)}h {streamStats.watchTime % 60}m
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Chat */}
        <Card className="flex-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Live Chat
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setModerationMode(!moderationMode)}>
                  <Crown className={`h-4 w-4 ${moderationMode ? "text-yellow-500" : ""}`} />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Chat Moderation Controls */}
            {moderationMode && (
              <div className="p-3 border-b bg-gray-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Slow Mode</span>
                  <select
                    className="text-xs border rounded px-2 py-1"
                    value={slowMode}
                    onChange={(e) => setSlowMode(Number.parseInt(e.target.value))}
                  >
                    <option value={0}>Off</option>
                    <option value={5}>5s</option>
                    <option value={10}>10s</option>
                    <option value={30}>30s</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Subscriber Only</span>
                  <Switch checked={subscriberOnly} onCheckedChange={setSubscriberOnly} />
                </div>
              </div>
            )}

            {/* Chat Messages */}
            <div className="h-80 overflow-y-auto p-3 space-y-3">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`${
                    msg.type === "donation"
                      ? "bg-yellow-50 border border-yellow-200 rounded p-2"
                      : msg.type === "subscription"
                        ? "bg-purple-50 border border-purple-200 rounded p-2"
                        : msg.type === "follow"
                          ? "bg-green-50 border border-green-200 rounded p-2"
                          : ""
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={msg.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">{msg.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium truncate">{msg.user}</span>
                        {msg.badges?.map((badge) => (
                          <Badge key={badge} variant="secondary" className="text-xs px-1 py-0">
                            {badge === "subscriber" && "SUB"}
                            {badge === "moderator" && "MOD"}
                            {badge === "vip" && "VIP"}
                            {badge === "streamer" && "STREAMER"}
                            {badge === "verified" && "✓"}
                            {badge === "new_follower" && "NEW"}
                            {badge === "new_subscriber" && "NEW SUB"}
                          </Badge>
                        ))}
                        {msg.type === "donation" && (
                          <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
                            ${msg.amount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-700 break-words">{msg.message}</p>
                      <p className="text-xs text-gray-500">{msg.timestamp.toLocaleTimeString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder={subscriberOnly ? "Subscriber only mode..." : "Type a message..."}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                  className="flex-1"
                  disabled={!isStreaming}
                />
                <Button onClick={sendChatMessage} size="sm" disabled={!isStreaming}>
                  Send
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <span>{streamStats.totalMessages} messages</span>
                {slowMode > 0 && <span>• {slowMode}s slow mode</span>}
                {subscriberOnly && <span>• Subscriber only</span>}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

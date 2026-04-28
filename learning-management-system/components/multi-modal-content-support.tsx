"use client"

// Feature 4: Multi-modal Content Support
import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  Monitor,
  Gamepad2,
  FileText,
  Headphones,
  Eye,
  Hand,
  Brain,
  Zap,
  Settings,
  Download,
} from "lucide-react"
import { Slider } from "@/components/ui/slider"

interface MultiModalContent {
  id: string
  title: string
  type: "video" | "interactive_demo" | "simulation" | "code_playground" | "3d_model" | "audio" | "ar_experience"
  description: string
  content: any
  metadata: {
    duration?: number
    difficulty: number
    interactionLevel: "passive" | "guided" | "interactive" | "immersive"
    learningModalities: ("visual" | "auditory" | "kinesthetic" | "reading")[]
    prerequisites: string[]
    objectives: string[]
  }
  accessibility: {
    hasSubtitles?: boolean
    hasAudioDescription?: boolean
    hasKeyboardNavigation?: boolean
    hasScreenReaderSupport?: boolean
    colorBlindFriendly?: boolean
  }
}

interface InteractionEvent {
  timestamp: number
  type: "click" | "hover" | "input" | "navigation" | "completion"
  element: string
  value?: any
  duration?: number
}

interface ContentAnalytics {
  engagementScore: number
  completionRate: number
  interactionCount: number
  timeSpent: number
  dropOffPoints: string[]
  effectivenessScore: number
}

interface MultiModalPlayerProps {
  content: MultiModalContent
  onComplete?: (analytics: ContentAnalytics) => void
  onInteraction?: (event: InteractionEvent) => void
}

export function MultiModalPlayer({ content, onComplete, onInteraction }: MultiModalPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [interactions, setInteractions] = useState<InteractionEvent[]>([])
  const [completionProgress, setCompletionProgress] = useState(0)
  const [userPreferences, setUserPreferences] = useState({
    volume: 1,
    playbackSpeed: 1,
    subtitles: true,
    highContrast: false,
    reducedMotion: false,
  })

  const startTime = useRef<number>(Date.now())
  const lastInteraction = useRef<number>(Date.now())

  const trackInteraction = (type: InteractionEvent["type"], element: string, value?: any) => {
    const event: InteractionEvent = {
      timestamp: Date.now() - startTime.current,
      type,
      element,
      value,
      duration: Date.now() - lastInteraction.current,
    }

    setInteractions((prev) => [...prev, event])
    onInteraction?.(event)
    lastInteraction.current = Date.now()
  }

  const calculateAnalytics = (): ContentAnalytics => {
    const totalTime = Date.now() - startTime.current
    const interactionCount = interactions.length
    const engagementScore = Math.min(100, (interactionCount / (totalTime / 60000)) * 10) // interactions per minute

    return {
      engagementScore,
      completionRate: completionProgress,
      interactionCount,
      timeSpent: totalTime,
      dropOffPoints: [], // Would be calculated based on interaction patterns
      effectivenessScore: (engagementScore + completionProgress) / 2,
    }
  }

  const renderContentByType = () => {
    switch (content.type) {
      case "video":
        return <VideoPlayer content={content} onInteraction={trackInteraction} />
      case "interactive_demo":
        return <InteractiveDemo content={content} onInteraction={trackInteraction} />
      case "simulation":
        return <SimulationEnvironment content={content} onInteraction={trackInteraction} />
      case "code_playground":
        return <CodePlayground content={content} onInteraction={trackInteraction} />
      case "3d_model":
        return <ThreeDModelViewer content={content} onInteraction={trackInteraction} />
      case "audio":
        return <AudioPlayer content={content} onInteraction={trackInteraction} />
      case "ar_experience":
        return <ARExperience content={content} onInteraction={trackInteraction} />
      default:
        return <div>Unsupported content type</div>
    }
  }

  const getModalityIcon = (modality: string) => {
    switch (modality) {
      case "visual":
        return <Eye className="h-4 w-4" />
      case "auditory":
        return <Headphones className="h-4 w-4" />
      case "kinesthetic":
        return <Hand className="h-4 w-4" />
      case "reading":
        return <FileText className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getInteractionIcon = (level: string) => {
    switch (level) {
      case "passive":
        return <Eye className="h-4 w-4" />
      case "guided":
        return <Hand className="h-4 w-4" />
      case "interactive":
        return <Gamepad2 className="h-4 w-4" />
      case "immersive":
        return <Monitor className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Content Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <CardTitle className="flex items-center gap-2">
                {getInteractionIcon(content.metadata.interactionLevel)}
                {content.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{content.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{content.type.replace("_", " ")}</Badge>
              <Badge variant="outline">{content.metadata.interactionLevel}</Badge>
              {content.metadata.duration && <Badge variant="outline">{content.metadata.duration}min</Badge>}
            </div>
          </div>

          {/* Learning Modalities */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-sm font-medium">Learning Modalities:</span>
            <div className="flex items-center gap-2">
              {content.metadata.learningModalities.map((modality) => (
                <div key={modality} className="flex items-center gap-1">
                  {getModalityIcon(modality)}
                  <span className="text-xs capitalize">{modality}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Accessibility Features */}
          {Object.values(content.accessibility).some(Boolean) && (
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm font-medium">Accessibility:</span>
              <div className="flex items-center gap-2">
                {content.accessibility.hasSubtitles && (
                  <Badge variant="outline" className="text-xs">
                    Subtitles
                  </Badge>
                )}
                {content.accessibility.hasAudioDescription && (
                  <Badge variant="outline" className="text-xs">
                    Audio Description
                  </Badge>
                )}
                {content.accessibility.hasKeyboardNavigation && (
                  <Badge variant="outline" className="text-xs">
                    Keyboard Nav
                  </Badge>
                )}
                {content.accessibility.colorBlindFriendly && (
                  <Badge variant="outline" className="text-xs">
                    Color Blind Friendly
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Progress */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(completionProgress)}%</span>
            </div>
            <Progress value={completionProgress} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Content Player */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full">{renderContentByType()}</CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* User Preferences */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs font-medium">Volume</label>
                <Slider
                  value={[userPreferences.volume]}
                  onValueChange={([value]) => setUserPreferences((prev) => ({ ...prev, volume: value }))}
                  max={1}
                  step={0.1}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-medium">Speed</label>
                <Slider
                  value={[userPreferences.playbackSpeed]}
                  onValueChange={([value]) => setUserPreferences((prev) => ({ ...prev, playbackSpeed: value }))}
                  min={0.5}
                  max={2}
                  step={0.25}
                  className="mt-1"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={userPreferences.subtitles}
                    onChange={(e) => setUserPreferences((prev) => ({ ...prev, subtitles: e.target.checked }))}
                  />
                  Subtitles
                </label>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={userPreferences.highContrast}
                    onChange={(e) => setUserPreferences((prev) => ({ ...prev, highContrast: e.target.checked }))}
                  />
                  High Contrast
                </label>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={userPreferences.reducedMotion}
                    onChange={(e) => setUserPreferences((prev) => ({ ...prev, reducedMotion: e.target.checked }))}
                  />
                  Reduced Motion
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Learning Objectives */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Learning Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-xs">
                {content.metadata.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Interaction Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Engagement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Interactions</span>
                <span>{interactions.length}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Time Spent</span>
                <span>{Math.round((Date.now() - startTime.current) / 60000)}m</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Engagement</span>
                <span>{Math.round(calculateAnalytics().engagementScore)}%</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button size="sm" variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download Resources
              </Button>
              <Button size="sm" variant="outline" className="w-full">
                <RotateCcw className="h-4 w-4 mr-2" />
                Restart Content
              </Button>
              <Button
                size="sm"
                className="w-full"
                onClick={() => {
                  setCompletionProgress(100)
                  onComplete?.(calculateAnalytics())
                }}
              >
                Mark Complete
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Individual content type components
function VideoPlayer({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(300) // Mock duration

  return (
    <div className="relative h-full bg-black rounded-lg overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-white text-center">
          <Monitor className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">Video Player</p>
          <p className="text-sm opacity-75">{content.title}</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center gap-4">
          <Button
            size="sm"
            variant="ghost"
            className="text-white"
            onClick={() => {
              setIsPlaying(!isPlaying)
              onInteraction(isPlaying ? "pause" : "play", "video-player")
            }}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <div className="flex-1">
            <Slider
              value={[currentTime]}
              onValueChange={([value]) => {
                setCurrentTime(value)
                onInteraction("navigation", "video-scrub", value)
              }}
              max={duration}
              className="w-full"
            />
          </div>
          <span className="text-white text-sm">
            {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, "0")} /{Math.floor(duration / 60)}
            :{(duration % 60).toString().padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  )
}

function InteractiveDemo({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [step, setStep] = useState(0)
  const [interactions, setInteractions] = useState(0)

  const steps = [
    "Click the button to start",
    "Drag the slider to adjust value",
    "Select an option from dropdown",
    "Complete the interaction",
  ]

  return (
    <div className="h-full p-6 flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-6">
          <Gamepad2 className="h-16 w-16 mx-auto text-primary" />
          <div>
            <h3 className="text-xl font-medium mb-2">Interactive Demo</h3>
            <p className="text-muted-foreground">{content.title}</p>
          </div>

          <div className="space-y-4">
            <p className="text-lg">{steps[step]}</p>
            <div className="flex justify-center gap-4">
              <Button
                onClick={() => {
                  setInteractions((prev) => prev + 1)
                  onInteraction("click", "demo-button", step)
                  if (step < steps.length - 1) setStep(step + 1)
                }}
                disabled={step >= steps.length - 1}
              >
                {step < steps.length - 1 ? "Next Step" : "Completed"}
              </Button>
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Previous
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            Step {step + 1} of {steps.length}
          </span>
          <span>{interactions} interactions</span>
        </div>
        <Progress value={(step / (steps.length - 1)) * 100} className="mt-2" />
      </div>
    </div>
  )
}

function SimulationEnvironment({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [isRunning, setIsRunning] = useState(false)
  const [parameters, setParameters] = useState({ speed: 1, complexity: 0.5 })

  return (
    <div className="h-full p-6">
      <div className="h-full border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
        <div className="text-center space-y-4">
          <Monitor className="h-16 w-16 mx-auto text-primary" />
          <div>
            <h3 className="text-xl font-medium">Simulation Environment</h3>
            <p className="text-muted-foreground">{content.title}</p>
          </div>

          <div className="space-y-4 max-w-xs">
            <div>
              <label className="text-sm font-medium">Speed</label>
              <Slider
                value={[parameters.speed]}
                onValueChange={([value]) => {
                  setParameters((prev) => ({ ...prev, speed: value }))
                  onInteraction("input", "speed-slider", value)
                }}
                min={0.1}
                max={2}
                step={0.1}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Complexity</label>
              <Slider
                value={[parameters.complexity]}
                onValueChange={([value]) => {
                  setParameters((prev) => ({ ...prev, complexity: value }))
                  onInteraction("input", "complexity-slider", value)
                }}
                max={1}
                step={0.1}
                className="mt-1"
              />
            </div>

            <Button
              onClick={() => {
                setIsRunning(!isRunning)
                onInteraction("click", "simulation-toggle", !isRunning)
              }}
              className="w-full"
            >
              {isRunning ? "Stop Simulation" : "Start Simulation"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CodePlayground({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [code, setCode] = useState("// Write your code here\nconsole.log('Hello, World!');")

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Code Playground</h3>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset
            </Button>
            <Button size="sm" onClick={() => onInteraction("click", "run-code", code)}>
              <Play className="h-4 w-4 mr-1" />
              Run
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4">
        <textarea
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            onInteraction("input", "code-editor", e.target.value.length)
          }}
          className="w-full h-full font-mono text-sm border rounded p-3 resize-none"
          placeholder="Write your code here..."
        />
      </div>

      <div className="border-t p-4 bg-muted/50">
        <div className="text-sm text-muted-foreground">Output will appear here when you run the code</div>
      </div>
    </div>
  )
}

function ThreeDModelViewer({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)

  return (
    <div className="h-full relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-4 bg-primary/20 rounded-lg flex items-center justify-center">
            <Monitor className="h-16 w-16 text-primary" />
          </div>
          <h3 className="text-lg font-medium">3D Model Viewer</h3>
          <p className="text-sm text-muted-foreground">{content.title}</p>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white/90 backdrop-blur rounded-lg p-3 space-y-2">
          <div>
            <label className="text-xs font-medium">Zoom</label>
            <Slider
              value={[zoom]}
              onValueChange={([value]) => {
                setZoom(value)
                onInteraction("input", "3d-zoom", value)
              }}
              min={0.5}
              max={3}
              step={0.1}
              className="mt-1"
            />
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onInteraction("click", "3d-reset", null)}>
              Reset View
            </Button>
            <Button size="sm" variant="outline" onClick={() => onInteraction("click", "3d-fullscreen", null)}>
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AudioPlayer({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)

  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
          <Headphones className="h-16 w-16 text-primary" />
        </div>

        <div>
          <h3 className="text-xl font-medium mb-2">Audio Content</h3>
          <p className="text-sm text-muted-foreground">{content.title}</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => {
                setIsPlaying(!isPlaying)
                onInteraction("click", isPlaying ? "pause" : "play", "audio")
              }}
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">0:00</span>
              <Slider
                value={[currentTime]}
                onValueChange={([value]) => {
                  setCurrentTime(value)
                  onInteraction("navigation", "audio-scrub", value)
                }}
                max={180}
                className="flex-1"
              />
              <span className="text-sm">3:00</span>
            </div>

            <div className="flex items-center gap-2">
              <VolumeX className="h-4 w-4" />
              <Slider
                value={[volume]}
                onValueChange={([value]) => {
                  setVolume(value)
                  onInteraction("input", "volume", value)
                }}
                max={1}
                step={0.1}
                className="flex-1"
              />
              <Volume2 className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ARExperience({ content, onInteraction }: { content: MultiModalContent; onInteraction: Function }) {
  const [isARActive, setIsARActive] = useState(false)

  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="text-center space-y-6">
        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
          <Eye className="h-16 w-16 text-purple-600" />
        </div>

        <div>
          <h3 className="text-xl font-medium mb-2">AR Experience</h3>
          <p className="text-sm text-muted-foreground">{content.title}</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground max-w-sm">
            This AR experience requires camera access to overlay digital content onto your real environment.
          </p>

          <Button
            size="lg"
            onClick={() => {
              setIsARActive(!isARActive)
              onInteraction("click", "ar-toggle", !isARActive)
            }}
            className="bg-gradient-to-r from-purple-600 to-blue-600"
          >
            {isARActive ? "Exit AR" : "Start AR Experience"}
          </Button>

          {isARActive && (
            <div className="mt-4 p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-700">
                AR experience is now active. Point your camera at the target to see the overlay.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Mock content for demonstration
const mockMultiModalContent: MultiModalContent = {
  id: "database-3d-demo",
  title: "3D Database Relationships Visualization",
  type: "3d_model",
  description: "Explore database relationships in an interactive 3D environment",
  content: {},
  metadata: {
    duration: 15,
    difficulty: 0.6,
    interactionLevel: "interactive",
    learningModalities: ["visual", "kinesthetic"],
    prerequisites: ["basic-sql", "database-concepts"],
    objectives: [
      "Understand table relationships in 3D space",
      "Visualize foreign key connections",
      "Explore data flow between tables",
    ],
  },
  accessibility: {
    hasKeyboardNavigation: true,
    hasScreenReaderSupport: true,
    colorBlindFriendly: true,
  },
}

export default function MultiModalContentDemo() {
  const handleComplete = (analytics: ContentAnalytics) => {
    console.log("Content completed with analytics:", analytics)
  }

  const handleInteraction = (event: InteractionEvent) => {
    console.log("Interaction tracked:", event)
  }

  return (
    <div className="container py-6">
      <MultiModalPlayer content={mockMultiModalContent} onComplete={handleComplete} onInteraction={handleInteraction} />
    </div>
  )
}

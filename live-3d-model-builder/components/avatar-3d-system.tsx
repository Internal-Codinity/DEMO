"use client"

import { Suspense, useState, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Environment, Html, PerspectiveCamera } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  Play,
  Pause,
  Mic,
  MicOff,
  Settings,
  MessageCircle,
  Brain,
  Zap,
  Eye,
  Hand,
  Search,
  ShoppingCart,
  FileText,
  Code,
  Mail,
  Calendar,
  Database,
  Globe,
  Monitor,
  Video,
  ImageIcon,
  Music,
  Download,
  Upload,
  Share,
  Heart,
  Star,
  Bell,
  Lock,
  Key,
  Shield,
  RotateCcw,
  Edit,
  Check,
  AlertTriangle,
} from "lucide-react"
import type * as THREE from "three"

// 50+ Website Automation Features
const AUTOMATION_FEATURES = [
  // Content Management
  {
    id: 1,
    name: "Post Comments",
    icon: MessageCircle,
    category: "Content",
    description: "Automatically post comments on blogs, forums, and social media",
  },
  {
    id: 2,
    name: "Create Blog Posts",
    icon: FileText,
    category: "Content",
    description: "Generate and publish blog content with SEO optimization",
  },
  {
    id: 3,
    name: "Social Media Posting",
    icon: Share,
    category: "Content",
    description: "Schedule and post content across social platforms",
  },
  {
    id: 4,
    name: "Content Moderation",
    icon: Shield,
    category: "Content",
    description: "Monitor and moderate user-generated content",
  },
  {
    id: 5,
    name: "SEO Optimization",
    icon: Search,
    category: "Content",
    description: "Optimize content for search engines automatically",
  },

  // E-commerce & Shopping
  {
    id: 6,
    name: "Add to Cart",
    icon: ShoppingCart,
    category: "E-commerce",
    description: "Automatically add products to shopping cart",
  },
  {
    id: 7,
    name: "Price Comparison",
    icon: Eye,
    category: "E-commerce",
    description: "Compare prices across multiple websites",
  },
  {
    id: 8,
    name: "Inventory Management",
    icon: Database,
    category: "E-commerce",
    description: "Track and manage product inventory",
  },
  {
    id: 9,
    name: "Order Processing",
    icon: Check,
    category: "E-commerce",
    description: "Process and fulfill customer orders",
  },
  {
    id: 10,
    name: "Wishlist Management",
    icon: Heart,
    category: "E-commerce",
    description: "Manage customer wishlists and favorites",
  },

  // Navigation & Search
  {
    id: 11,
    name: "Smart Navigation",
    icon: Globe,
    category: "Navigation",
    description: "Navigate through website pages intelligently",
  },
  {
    id: 12,
    name: "Advanced Search",
    icon: Search,
    category: "Navigation",
    description: "Perform complex searches across website content",
  },
  {
    id: 13,
    name: "Page Scraping",
    icon: Download,
    category: "Navigation",
    description: "Extract data from web pages automatically",
  },
  {
    id: 14,
    name: "Link Validation",
    icon: Check,
    category: "Navigation",
    description: "Check and validate all website links",
  },
  {
    id: 15,
    name: "Sitemap Generation",
    icon: Globe,
    category: "Navigation",
    description: "Generate and update website sitemaps",
  },

  // User Interaction
  {
    id: 16,
    name: "Form Filling",
    icon: Edit,
    category: "Interaction",
    description: "Automatically fill out forms with user data",
  },
  {
    id: 17,
    name: "Survey Completion",
    icon: FileText,
    category: "Interaction",
    description: "Complete surveys and questionnaires",
  },
  {
    id: 18,
    name: "Registration Process",
    icon: Key,
    category: "Interaction",
    description: "Handle user registration and account creation",
  },
  {
    id: 19,
    name: "Login Automation",
    icon: Lock,
    category: "Interaction",
    description: "Automate login processes across platforms",
  },
  {
    id: 20,
    name: "Profile Management",
    icon: Settings,
    category: "Interaction",
    description: "Manage user profiles and settings",
  },

  // Communication
  {
    id: 21,
    name: "Email Automation",
    icon: Mail,
    category: "Communication",
    description: "Send automated emails and newsletters",
  },
  {
    id: 22,
    name: "Chat Support",
    icon: MessageCircle,
    category: "Communication",
    description: "Provide automated customer support",
  },
  {
    id: 23,
    name: "Notification System",
    icon: Bell,
    category: "Communication",
    description: "Send push notifications and alerts",
  },
  {
    id: 24,
    name: "Feedback Collection",
    icon: Star,
    category: "Communication",
    description: "Collect and analyze user feedback",
  },
  {
    id: 25,
    name: "Review Management",
    icon: Star,
    category: "Communication",
    description: "Manage customer reviews and ratings",
  },

  // Data & Analytics
  {
    id: 26,
    name: "Data Mining",
    icon: Database,
    category: "Analytics",
    description: "Extract valuable insights from website data",
  },
  {
    id: 27,
    name: "User Tracking",
    icon: Eye,
    category: "Analytics",
    description: "Track user behavior and interactions",
  },
  {
    id: 28,
    name: "Performance Monitoring",
    icon: Monitor,
    category: "Analytics",
    description: "Monitor website performance metrics",
  },
  {
    id: 29,
    name: "A/B Testing",
    icon: Zap,
    category: "Analytics",
    description: "Run automated A/B tests on website elements",
  },
  {
    id: 30,
    name: "Conversion Tracking",
    icon: Eye,
    category: "Analytics",
    description: "Track conversion rates and user journeys",
  },

  // Media & Content
  {
    id: 31,
    name: "Image Processing",
    icon: ImageIcon,
    category: "Media",
    description: "Automatically process and optimize images",
  },
  {
    id: 32,
    name: "Video Management",
    icon: Video,
    category: "Media",
    description: "Upload, process, and manage video content",
  },
  { id: 33, name: "Audio Processing", icon: Music, category: "Media", description: "Process and manage audio files" },
  {
    id: 34,
    name: "File Organization",
    icon: FileText,
    category: "Media",
    description: "Organize and categorize uploaded files",
  },
  {
    id: 35,
    name: "Backup Creation",
    icon: Download,
    category: "Media",
    description: "Create automated backups of content",
  },

  // Security & Compliance
  {
    id: 36,
    name: "Security Scanning",
    icon: Shield,
    category: "Security",
    description: "Scan for security vulnerabilities",
  },
  {
    id: 37,
    name: "GDPR Compliance",
    icon: Lock,
    category: "Security",
    description: "Ensure GDPR compliance automatically",
  },
  {
    id: 38,
    name: "Access Control",
    icon: Key,
    category: "Security",
    description: "Manage user access and permissions",
  },
  {
    id: 39,
    name: "Fraud Detection",
    icon: AlertTriangle,
    category: "Security",
    description: "Detect and prevent fraudulent activities",
  },
  {
    id: 40,
    name: "Data Encryption",
    icon: Lock,
    category: "Security",
    description: "Encrypt sensitive data automatically",
  },

  // Development & Testing
  {
    id: 41,
    name: "Code Generation",
    icon: Code,
    category: "Development",
    description: "Generate code snippets and components",
  },
  {
    id: 42,
    name: "Bug Detection",
    icon: AlertTriangle,
    category: "Development",
    description: "Automatically detect and report bugs",
  },
  {
    id: 43,
    name: "Performance Testing",
    icon: Zap,
    category: "Development",
    description: "Run automated performance tests",
  },
  {
    id: 44,
    name: "Deployment Automation",
    icon: Upload,
    category: "Development",
    description: "Automate deployment processes",
  },
  {
    id: 45,
    name: "Version Control",
    icon: RotateCcw,
    category: "Development",
    description: "Manage code versions automatically",
  },

  // Advanced Features
  {
    id: 46,
    name: "AI Content Generation",
    icon: Brain,
    category: "AI",
    description: "Generate content using AI algorithms",
  },
  { id: 47, name: "Machine Learning", icon: Brain, category: "AI", description: "Implement ML models for predictions" },
  {
    id: 48,
    name: "Natural Language Processing",
    icon: MessageCircle,
    category: "AI",
    description: "Process and understand natural language",
  },
  { id: 49, name: "Computer Vision", icon: Eye, category: "AI", description: "Analyze and process visual content" },
  {
    id: 50,
    name: "Predictive Analytics",
    icon: Brain,
    category: "AI",
    description: "Predict user behavior and trends",
  },

  // Additional Features
  {
    id: 51,
    name: "Calendar Integration",
    icon: Calendar,
    category: "Integration",
    description: "Sync with calendar applications",
  },
  {
    id: 52,
    name: "Payment Processing",
    icon: ShoppingCart,
    category: "Integration",
    description: "Handle payment transactions",
  },
  {
    id: 53,
    name: "API Management",
    icon: Code,
    category: "Integration",
    description: "Manage external API integrations",
  },
  {
    id: 54,
    name: "Workflow Automation",
    icon: Zap,
    category: "Automation",
    description: "Create complex automated workflows",
  },
  {
    id: 55,
    name: "Real-time Collaboration",
    icon: Share,
    category: "Collaboration",
    description: "Enable real-time collaborative features",
  },
]

// 3D Avatar Component
function Avatar3D({
  currentAnimation,
  mood,
  isListening,
  isSpeaking,
}: {
  currentAnimation: string
  mood: string
  isListening: boolean
  isSpeaking: boolean
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useThree()

  // Animation state
  const [animationTime, setAnimationTime] = useState(0)
  const [headRotation, setHeadRotation] = useState([0, 0, 0])
  const [eyePosition, setEyePosition] = useState([0, 0])

  useFrame((state, delta) => {
    setAnimationTime((prev) => prev + delta)

    if (groupRef.current) {
      // Breathing animation
      groupRef.current.scale.y = 1 + Math.sin(animationTime * 2) * 0.02

      // Head movement based on mood
      if (mood === "excited") {
        groupRef.current.rotation.y = Math.sin(animationTime * 3) * 0.1
      } else if (mood === "thinking") {
        groupRef.current.rotation.x = Math.sin(animationTime * 1) * 0.05
      }

      // Speaking animation
      if (isSpeaking) {
        groupRef.current.scale.x = 1 + Math.sin(animationTime * 10) * 0.02
      }

      // Listening animation
      if (isListening) {
        groupRef.current.position.y = Math.sin(animationTime * 4) * 0.1
      }
    }
  })

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Head */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={mood === "happy" ? "#fbbf24" : mood === "excited" ? "#f59e0b" : "#6b7280"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.15, 1.6, 0.4]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0.15, 1.6, 0.4]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 1.5, 32]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.4} />
      </mesh>

      {/* Arms */}
      <mesh
        position={[-0.8, 0.8, 0]}
        rotation={[0, 0, currentAnimation === "wave" ? Math.sin(animationTime * 5) * 0.5 : 0.3]}
      >
        <cylinderGeometry args={[0.1, 0.15, 1, 16]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>
      <mesh
        position={[0.8, 0.8, 0]}
        rotation={[0, 0, currentAnimation === "wave" ? -Math.sin(animationTime * 5) * 0.5 : -0.3]}
      >
        <cylinderGeometry args={[0.1, 0.15, 1, 16]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>

      {/* Hands */}
      <mesh position={[-0.8, 0.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
      <mesh position={[0.8, 0.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>

      {/* Particle effects for excited mood */}
      {mood === "excited" && (
        <>
          {Array.from({ length: 20 }).map((_, i) => (
            <mesh
              key={i}
              position={[
                Math.sin(animationTime * 2 + i) * 2,
                Math.cos(animationTime * 2 + i) * 2 + 1,
                Math.sin(animationTime + i) * 0.5,
              ]}
            >
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
            </mesh>
          ))}
        </>
      )}

      {/* Speech indicator */}
      {isSpeaking && (
        <Html position={[0, 2.5, 0]} center>
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-800 animate-pulse">
            Speaking...
          </div>
        </Html>
      )}

      {/* Listening indicator */}
      {isListening && (
        <Html position={[0, 2.5, 0]} center>
          <div className="bg-blue-500/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white animate-pulse">
            Listening...
          </div>
        </Html>
      )}
    </group>
  )
}

// Main Avatar System Component
export function Avatar3DSystem() {
  const [isActive, setIsActive] = useState(false)
  const [currentAnimation, setCurrentAnimation] = useState("idle")
  const [mood, setMood] = useState("neutral")
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedFeatures, setSelectedFeatures] = useState<number[]>([])
  const [chatMessages, setChatMessages] = useState<
    Array<{ id: number; text: string; sender: "user" | "avatar"; timestamp: Date }>
  >([])
  const [currentMessage, setCurrentMessage] = useState("")
  const [activeTab, setActiveTab] = useState("features")
  const [automationConfig, setAutomationConfig] = useState({
    speed: 1,
    accuracy: 0.9,
    retries: 3,
    timeout: 5000,
  })

  // Speech synthesis
  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1.1
      utterance.volume = 0.8
      utterance.onend = () => setIsSpeaking(false)
      speechSynthesis.speak(utterance)
    }
  }

  // Voice recognition
  const startListening = () => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = "en-US"

      setIsListening(true)
      recognition.start()

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        handleUserMessage(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => setIsListening(false)
      recognition.onend = () => setIsListening(false)
    }
  }

  // Handle user messages
  const handleUserMessage = (message: string) => {
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user" as const,
      timestamp: new Date(),
    }
    setChatMessages((prev) => [...prev, newMessage])

    // Process the message and respond
    setTimeout(() => {
      const response = processUserMessage(message)
      const avatarMessage = {
        id: Date.now() + 1,
        text: response,
        sender: "avatar" as const,
        timestamp: new Date(),
      }
      setChatMessages((prev) => [...prev, avatarMessage])
      speak(response)
    }, 1000)
  }

  // Process user messages and generate responses
  const processUserMessage = (message: string): string => {
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      setMood("happy")
      setCurrentAnimation("wave")
      return "Hello! I'm your AI assistant. I can help you automate any task on your website. What would you like me to do?"
    }

    if (lowerMessage.includes("help")) {
      setMood("thinking")
      setCurrentAnimation("gesture")
      return "I can help you with 55+ automation features including posting comments, managing e-commerce, navigation, user interaction, and much more. Check out the features panel!"
    }

    if (lowerMessage.includes("excited") || lowerMessage.includes("amazing")) {
      setMood("excited")
      setCurrentAnimation("gesture")
      return "I'm excited too! Let's automate your website and make it incredibly powerful!"
    }

    if (lowerMessage.includes("comment") || lowerMessage.includes("post")) {
      setCurrentAnimation("point")
      return "I can automatically post comments on blogs, forums, and social media. I'll analyze the content and generate relevant, engaging comments that match your brand voice."
    }

    if (lowerMessage.includes("shop") || lowerMessage.includes("buy") || lowerMessage.includes("cart")) {
      setCurrentAnimation("present")
      return "I can handle all e-commerce tasks! Adding items to cart, price comparison, inventory management, order processing, and wishlist management. Your customers will love the seamless experience!"
    }

    if (lowerMessage.includes("search") || lowerMessage.includes("find")) {
      setCurrentAnimation("gesture")
      return "My advanced search capabilities can find anything on your website instantly! I can search through content, products, users, and even perform complex queries across multiple data sources."
    }

    return "That's interesting! I can help you automate that task. Let me know which specific feature you'd like to implement, and I'll guide you through the process."
  }

  // Toggle feature selection
  const toggleFeature = (featureId: number) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId],
    )
  }

  // Execute selected features
  const executeFeatures = () => {
    if (selectedFeatures.length === 0) {
      speak("Please select at least one feature to execute.")
      return
    }

    setMood("excited")
    setCurrentAnimation("gesture")
    speak(`Executing ${selectedFeatures.length} automation features. This will revolutionize your website!`)

    // Simulate feature execution
    selectedFeatures.forEach((featureId, index) => {
      setTimeout(
        () => {
          const feature = AUTOMATION_FEATURES.find((f) => f.id === featureId)
          if (feature) {
            const message = {
              id: Date.now() + index,
              text: `✅ ${feature.name} executed successfully! ${feature.description}`,
              sender: "avatar" as const,
              timestamp: new Date(),
            }
            setChatMessages((prev) => [...prev, message])
          }
        },
        (index + 1) * 1000,
      )
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Avatar Display */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] bg-black/20 backdrop-blur-sm border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-400" />
                Advanced 3D AI Assistant
                <Badge variant="secondary" className="ml-auto">
                  {isActive ? "Active" : "Standby"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[500px] p-0">
              <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} />

                <Suspense fallback={null}>
                  <Avatar3D
                    currentAnimation={currentAnimation}
                    mood={mood}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                  />
                  <Environment preset="city" />
                </Suspense>

                <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2} />
              </Canvas>

              {/* Control Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4">
                <Button
                  onClick={() => setIsActive(!isActive)}
                  variant={isActive ? "default" : "secondary"}
                  size="lg"
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {isActive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isActive ? "Deactivate" : "Activate"}
                </Button>

                <Button
                  onClick={startListening}
                  disabled={isListening}
                  variant="outline"
                  size="lg"
                  className="border-purple-500 text-purple-300 hover:bg-purple-500/20"
                >
                  {isListening ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
                  {isListening ? "Listening..." : "Voice Command"}
                </Button>

                <Button
                  onClick={executeFeatures}
                  disabled={selectedFeatures.length === 0}
                  size="lg"
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Execute ({selectedFeatures.length})
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <div className="space-y-6">
          <Card className="bg-black/20 backdrop-blur-sm border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white">Control Panel</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="chat">Chat</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="features" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Automation Features</h3>
                    <Badge variant="outline" className="text-purple-300 border-purple-500">
                      {AUTOMATION_FEATURES.length} Available
                    </Badge>
                  </div>

                  <ScrollArea className="h-[400px]">
                    <div className="space-y-2">
                      {AUTOMATION_FEATURES.map((feature) => (
                        <div
                          key={feature.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            selectedFeatures.includes(feature.id)
                              ? "bg-purple-600/30 border-purple-400"
                              : "bg-gray-800/50 border-gray-600 hover:border-purple-500"
                          }`}
                          onClick={() => toggleFeature(feature.id)}
                        >
                          <div className="flex items-center gap-3">
                            <feature.icon className="w-5 h-5 text-purple-400" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-white font-medium">{feature.name}</span>
                                <Badge variant="secondary" className="text-xs">
                                  {feature.category}
                                </Badge>
                              </div>
                              <p className="text-gray-400 text-sm mt-1">{feature.description}</p>
                            </div>
                            {selectedFeatures.includes(feature.id) && <Check className="w-5 h-5 text-green-400" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="chat" className="space-y-4">
                  <ScrollArea className="h-[300px] border rounded-lg p-4 bg-gray-900/50">
                    <div className="space-y-3">
                      {chatMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-lg ${
                              message.sender === "user" ? "bg-purple-600 text-white" : "bg-gray-700 text-gray-100"
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                            <span className="text-xs opacity-70">{message.timestamp.toLocaleTimeString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="flex gap-2">
                    <Input
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="bg-gray-800 border-gray-600 text-white"
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && currentMessage.trim()) {
                          handleUserMessage(currentMessage)
                          setCurrentMessage("")
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        if (currentMessage.trim()) {
                          handleUserMessage(currentMessage)
                          setCurrentMessage("")
                        }
                      }}
                      size="icon"
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-white text-sm font-medium">Animation Speed</label>
                      <Slider
                        value={[automationConfig.speed]}
                        onValueChange={([value]) => setAutomationConfig((prev) => ({ ...prev, speed: value }))}
                        max={2}
                        min={0.1}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium">Accuracy</label>
                      <Slider
                        value={[automationConfig.accuracy]}
                        onValueChange={([value]) => setAutomationConfig((prev) => ({ ...prev, accuracy: value }))}
                        max={1}
                        min={0.1}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium">Retry Attempts</label>
                      <Slider
                        value={[automationConfig.retries]}
                        onValueChange={([value]) => setAutomationConfig((prev) => ({ ...prev, retries: value }))}
                        max={10}
                        min={1}
                        step={1}
                        className="mt-2"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm">Voice Commands</span>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm">Auto-Execute</span>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm">Learning Mode</span>
                      <Switch />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-black/20 backdrop-blur-sm border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => {
                  setMood("happy")
                  setCurrentAnimation("wave")
                  speak("Hello! Ready to automate your website!")
                }}
                variant="outline"
                className="w-full border-purple-500 text-purple-300 hover:bg-purple-500/20"
              >
                <Hand className="w-4 h-4 mr-2" />
                Greet Users
              </Button>

              <Button
                onClick={() => {
                  setMood("thinking")
                  setCurrentAnimation("gesture")
                  speak("Let me analyze your website and suggest optimizations.")
                }}
                variant="outline"
                className="w-full border-blue-500 text-blue-300 hover:bg-blue-500/20"
              >
                <Brain className="w-4 h-4 mr-2" />
                Analyze Website
              </Button>

              <Button
                onClick={() => {
                  setMood("excited")
                  setCurrentAnimation("present")
                  speak("I'm demonstrating all my amazing capabilities!")
                }}
                variant="outline"
                className="w-full border-green-500 text-green-300 hover:bg-green-500/20"
              >
                <Zap className="w-4 h-4 mr-2" />
                Demo Mode
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

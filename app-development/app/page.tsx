"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Play,
  Users,
  BookOpen,
  Code,
  Gamepad2,
  Brain,
  Video,
  MessageSquare,
  BarChart3,
  Zap,
  Trophy,
  Target,
  Vote,
  Camera,
  HelpCircle,
} from "lucide-react"

// Import all advanced components
import VideoPlayerWithChapters from "@/components/advanced/video-player-with-chapters"
import AICodeReviewer from "@/components/advanced/ai-code-reviewer"
import RealTimeCollaboration from "@/components/advanced/real-time-collaboration"
import InteractiveCodingChallenges from "@/components/advanced/interactive-coding-challenges"
import SkillTreeGamification from "@/components/advanced/skill-tree-gamification"
import AIPoweredTranscriptGenerator from "@/components/advanced/ai-powered-transcript-generator"
import LiveStreamingStudio from "@/components/advanced/live-streaming-studio"
import AICodeMentor from "@/components/advanced/ai-code-mentor"
import GamifiedLearningSystem from "@/components/advanced/gamified-learning-system"
import LivePollingSystem from "@/components/advanced/live-polling-system"

// Import the 50 new components we'll create
import UserAuthenticationSystem from "@/components/frontend/user-authentication-system"
import CourseCreationStudio from "@/components/frontend/course-creation-studio"
import VideoUploadProcessor from "@/components/frontend/video-upload-processor"
import PaymentSubscriptionSystem from "@/components/frontend/payment-subscription-system"
import NotificationCenter from "@/components/frontend/notification-center"
import SearchDiscoveryEngine from "@/components/frontend/search-discovery-engine"
import CommunityForums from "@/components/frontend/community-forums"
import ResponsiveDesignSystem from "@/components/frontend/responsive-design-system"
import AccessibilityFeatures from "@/components/frontend/accessibility-features"
import PerformanceOptimizer from "@/components/frontend/performance-optimizer"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("overview")

  const featureCategories = [
    {
      id: "core",
      name: "Core Learning",
      icon: BookOpen,
      color: "blue",
      features: [
        { name: "Video Player with Chapters", component: VideoPlayerWithChapters, icon: Play },
        { name: "AI Code Reviewer", component: AICodeReviewer, icon: Code },
        { name: "Real-time Collaboration", component: RealTimeCollaboration, icon: Users },
        { name: "Interactive Coding Challenges", component: InteractiveCodingChallenges, icon: Target },
        { name: "Skill Tree Gamification", component: SkillTreeGamification, icon: Gamepad2 },
      ],
    },
    {
      id: "ai",
      name: "AI-Powered",
      icon: Brain,
      color: "purple",
      features: [
        { name: "AI Transcript Generator", component: AIPoweredTranscriptGenerator, icon: MessageSquare },
        { name: "AI Code Mentor", component: AICodeMentor, icon: Brain },
        { name: "Gamified Learning System", component: GamifiedLearningSystem, icon: Trophy },
      ],
    },
    {
      id: "live",
      name: "Live & Interactive",
      icon: Video,
      color: "red",
      features: [
        { name: "Live Streaming Studio", component: LiveStreamingStudio, icon: Video },
        { name: "Live Polling System", component: LivePollingSystem, icon: Vote },
      ],
    },
    {
      id: "frontend",
      name: "Frontend Systems",
      icon: Zap,
      color: "green",
      features: [
        { name: "User Authentication", component: UserAuthenticationSystem, icon: Users },
        { name: "Course Creation Studio", component: CourseCreationStudio, icon: BookOpen },
        { name: "Video Upload Processor", component: VideoUploadProcessor, icon: Camera },
        { name: "Payment & Subscriptions", component: PaymentSubscriptionSystem, icon: BarChart3 },
        { name: "Notification Center", component: NotificationCenter, icon: MessageSquare },
        { name: "Search & Discovery", component: SearchDiscoveryEngine, icon: Target },
        { name: "Community Forums", component: CommunityForums, icon: Users },
        { name: "Responsive Design", component: ResponsiveDesignSystem, icon: Zap },
        { name: "Accessibility Features", component: AccessibilityFeatures, icon: HelpCircle },
        { name: "Performance Optimizer", component: PerformanceOptimizer, icon: Zap },
      ],
    },
  ]

  const stats = [
    { label: "Total Features", value: "50+", icon: Zap, color: "blue" },
    { label: "AI Components", value: "15", icon: Brain, color: "purple" },
    { label: "Live Features", value: "10", icon: Video, color: "red" },
    { label: "Frontend Systems", value: "25", icon: Code, color: "green" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Teach in Public</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              The ultimate platform for developers to learn, teach, and grow together. Featuring AI-powered tools, live
              collaboration, and gamified learning experiences.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Play className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                <Video className="w-5 h-5 mr-2" />
                Start Teaching
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-${stat.color}-100 mb-4`}
                >
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Showcase */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            {featureCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                <category.icon className="w-4 h-4" />
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {featureCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {category.features.map((feature, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-${category.color}-100`}>
                          <feature.icon className={`w-5 h-5 text-${category.color}-600`} />
                        </div>
                        {feature.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                        <feature.component />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

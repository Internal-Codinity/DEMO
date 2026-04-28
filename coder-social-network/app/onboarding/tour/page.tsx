"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { showNotification } from "@/lib/utils/notifications"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code,
  Rocket,
  Users,
  Trophy,
  MessageSquare,
  Zap,
  Sparkles,
  Bell,
  Settings,
  Search,
  BookOpen,
  Heart,
  Star,
  Bookmark,
  Share2,
} from "lucide-react"

const tourSteps = [
  {
    title: "Welcome to DevBits",
    description:
      "Your platform for sharing coding achievements, connecting with developers, and growing your skills. Let's take a quick tour of what you can do.",
    icon: Rocket,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Code, text: "Share code snippets and achievements" },
      { icon: Users, text: "Connect with other developers" },
      { icon: Trophy, text: "Track your progress and earn achievements" },
      { icon: MessageSquare, text: "Engage in discussions and get feedback" },
    ],
  },
  {
    title: "Share Your Code Bits",
    description:
      "Post snippets, solutions, and coding achievements to document your progress. Bits are the building blocks of your coding journey.",
    icon: Code,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Zap, text: "Quick and easy to create" },
      { icon: Sparkles, text: "Syntax highlighting for all languages" },
      { icon: Heart, text: "Get likes and feedback from peers" },
      { icon: Bookmark, text: "Save bits from others for reference" },
    ],
  },
  {
    title: "Connect with Developers",
    description:
      "Follow other developers, engage with their content, and build your network. Collaboration is key to growth.",
    icon: Users,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: MessageSquare, text: "Comment on bits and projects" },
      { icon: Bell, text: "Get notified of new content" },
      { icon: Share2, text: "Share interesting bits with your network" },
      { icon: Star, text: "Discover trending developers to follow" },
    ],
  },
  {
    title: "Track Your Progress",
    description:
      "Monitor your coding streak, achievements, and growth over time. Visualize your journey and stay motivated.",
    icon: Rocket,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Trophy, text: "Earn badges for consistent coding" },
      { icon: BookOpen, text: "Log your learning and courses" },
      { icon: Zap, text: "Maintain your daily coding streak" },
      { icon: Sparkles, text: "Celebrate milestones with the community" },
    ],
  },
  {
    title: "Earn Achievements",
    description:
      "Get recognized for your contributions and milestones in your coding journey. Show off your expertise and dedication.",
    icon: Trophy,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Code, text: "Solve coding challenges to earn badges" },
      { icon: Users, text: "Get recognized by the community" },
      { icon: Rocket, text: "Level up your developer profile" },
      { icon: Star, text: "Showcase your achievements on your profile" },
    ],
  },
  {
    title: "Explore and Discover",
    description:
      "Find new content, projects, and developers to follow. Stay updated with the latest trends and technologies.",
    icon: Search,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Rocket, text: "Discover trending topics and projects" },
      { icon: Zap, text: "Watch short-form coding reels and tutorials" },
      { icon: BookOpen, text: "Read articles and guides from experts" },
      { icon: Sparkles, text: "Find new developers to follow" },
    ],
  },
  {
    title: "Customize Your Experience",
    description: "Personalize your DevBits experience to match your preferences and workflow. Make it your own.",
    icon: Settings,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Bell, text: "Set notification preferences" },
      { icon: Settings, text: "Choose your preferred theme and layout" },
      { icon: Bookmark, text: "Organize your saved content" },
      { icon: Users, text: "Manage your connections and followers" },
    ],
  },
  {
    title: "You're All Set!",
    description:
      "Congratulations! You're now ready to start your coding journey with DevBits. We're excited to see what you'll create and share with the community.",
    icon: Check,
    image: "/placeholder.svg?height=300&width=500",
    features: [
      { icon: Rocket, text: "Create your first bit" },
      { icon: Users, text: "Find developers to follow" },
      { icon: BookOpen, text: "Explore trending content" },
      { icon: MessageSquare, text: "Join the community discussions" },
    ],
  },
]

export default function TourPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [animation, setAnimation] = useState("")
  const cardRef = useRef<HTMLDivElement>(null)

  // Calculate progress
  useEffect(() => {
    setProgress(((currentStep + 1) / tourSteps.length) * 100)
  }, [currentStep])

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setAnimation("slide-out-left")
      setTimeout(() => {
        setCurrentStep(currentStep + 1)
        setAnimation("slide-in-right")
        setTimeout(() => {
          setAnimation("")
        }, 500)
      }, 300)
    } else {
      setIsLoading(true)

      // Simulate completing onboarding
      setTimeout(() => {
        showNotification({
          title: "Onboarding Complete",
          description: "Welcome to DevBits! You're all set to start your coding journey.",
          type: "success",
        })
        router.push("/home")
        setIsLoading(false)
      }, 1000)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setAnimation("slide-out-right")
      setTimeout(() => {
        setCurrentStep(currentStep - 1)
        setAnimation("slide-in-left")
        setTimeout(() => {
          setAnimation("")
        }, 500)
      }, 300)
    }
  }

  const handleSkip = () => {
    setIsLoading(true)

    setTimeout(() => {
      router.push("/home")
      setIsLoading(false)
    }, 500)
  }

  const currentTourStep = tourSteps[currentStep]
  const isLastStep = currentStep === tourSteps.length - 1

  return (
    <div className="w-full max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">
          Welcome to DevBits
        </h1>
        <p className="text-muted-foreground mt-2">Your platform for coding growth and community</p>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Getting Started</span>
          <span>
            Step {currentStep + 1} of {tourSteps.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="overflow-hidden" ref={cardRef}>
        <CardContent className="p-0">
          <div
            className={`transition-all duration-300 ${
              animation === "slide-out-left"
                ? "-translate-x-full opacity-0"
                : animation === "slide-out-right"
                  ? "translate-x-full opacity-0"
                  : animation === "slide-in-left"
                    ? "translate-x-0 opacity-100"
                    : animation === "slide-in-right"
                      ? "translate-x-0 opacity-100"
                      : ""
            }`}
          >
            <div className="relative">
              <img
                src={currentTourStep.image || "/placeholder.svg"}
                alt={currentTourStep.title}
                className="w-full h-[300px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h2 className="text-3xl font-bold flex items-center gap-3">
                    <currentTourStep.icon className="h-8 w-8" />
                    {currentTourStep.title}
                  </h2>
                  <p className="mt-2 text-white/90 max-w-3xl">{currentTourStep.description}</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {currentTourStep.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{feature.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 0 || isLoading}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>

                <Button variant="ghost" onClick={handleSkip} disabled={isLoading}>
                  Skip Tour
                </Button>

                <Button onClick={handleNext} disabled={isLoading} className="relative overflow-hidden">
                  {isLastStep ? (
                    <>
                      {isLoading ? "Finishing..." : "Get Started"}
                      <Check className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                  {isLoading && (
                    <span className="absolute inset-0 flex items-center justify-center bg-primary">
                      <svg
                        className="animate-spin h-5 w-5 text-primary-foreground"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          By continuing, you agree to our{" "}
          <a href="/legal/terms" className="text-primary hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  )
}

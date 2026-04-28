"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { RoadmapEditor } from "@/components/roadmap-editor"
import { useToast } from "@/hooks/use-toast"

export default function EditRoadmapPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()

  // Mock roadmap data - in real app, this would be fetched based on params.id
  const [roadmap] = useState({
    id: params.id as string,
    title: "My Frontend Developer Path",
    description: "A personalized roadmap for becoming a frontend developer",
    type: "frontend",
    modules: [
      {
        id: "module1",
        title: "HTML & CSS Fundamentals",
        description: "Learn the building blocks of web development",
        status: "completed" as const,
        type: "skill" as const,
      },
      {
        id: "module2",
        title: "JavaScript Basics",
        description: "Master the fundamentals of JavaScript programming",
        status: "in-progress" as const,
        type: "skill" as const,
      },
      {
        id: "module3",
        title: "React Fundamentals",
        description: "Learn React library for building user interfaces",
        status: "not-started" as const,
        type: "skill" as const,
      },
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
    progress: 45,
  })

  const handleSave = (updatedRoadmap: any) => {
    // In a real app, this would save to the backend
    console.log("Saving roadmap:", updatedRoadmap)

    toast({
      title: "Roadmap Saved! ✅",
      description: "Your roadmap has been updated successfully",
    })
  }

  const handlePreview = () => {
    router.push(`/roadmaps/${params.id}`)
  }

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/roadmaps/${params.id}`
    navigator.clipboard.writeText(shareUrl)

    toast({
      title: "Link Copied! 📋",
      description: "Roadmap link copied to clipboard",
    })
  }

  return (
    <div className="container py-6">
      <RoadmapEditor roadmap={roadmap} onSave={handleSave} onPreview={handlePreview} onShare={handleShare} />
    </div>
  )
}

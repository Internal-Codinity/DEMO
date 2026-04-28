"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { showNotification } from "@/lib/utils/notifications"

const programmingInterests = [
  { id: "frontend", label: "Frontend Development" },
  { id: "backend", label: "Backend Development" },
  { id: "mobile", label: "Mobile Development" },
  { id: "devops", label: "DevOps" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "data", label: "Data Science" },
  { id: "game", label: "Game Development" },
  { id: "blockchain", label: "Blockchain" },
  { id: "security", label: "Security" },
  { id: "iot", label: "IoT" },
  { id: "cloud", label: "Cloud Computing" },
  { id: "qa", label: "QA & Testing" },
]

const programmingLanguages = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "csharp", label: "C#" },
  { id: "cpp", label: "C++" },
  { id: "go", label: "Go" },
  { id: "rust", label: "Rust" },
  { id: "ruby", label: "Ruby" },
  { id: "php", label: "PHP" },
  { id: "swift", label: "Swift" },
  { id: "kotlin", label: "Kotlin" },
]

export default function PreferencesPage() {
  const router = useRouter()
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleInterestChange = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedInterests((prev) => [...prev, id])
    } else {
      setSelectedInterests((prev) => prev.filter((item) => item !== id))
    }
  }

  const handleLanguageChange = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedLanguages((prev) => [...prev, id])
    } else {
      setSelectedLanguages((prev) => prev.filter((item) => item !== id))
    }
  }

  const handleSubmit = () => {
    if (selectedInterests.length === 0 || selectedLanguages.length === 0) {
      showNotification({
        title: "Please select preferences",
        description: "Select at least one interest and one language to continue",
        type: "error",
      })
      return
    }

    setIsLoading(true)

    // Simulate saving preferences
    setTimeout(() => {
      showNotification({
        title: "Preferences Saved",
        description: "Your preferences have been saved successfully",
        type: "success",
      })
      router.push("/onboarding/profile")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Tell us about your interests</h1>
        <p className="text-muted-foreground mt-2">
          This helps us personalize your experience and connect you with relevant content
        </p>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>What are you interested in?</CardTitle>
            <CardDescription>Select all that apply</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {programmingInterests.map((interest) => (
                <div key={interest.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`interest-${interest.id}`}
                    checked={selectedInterests.includes(interest.id)}
                    onCheckedChange={(checked) => handleInterestChange(interest.id, checked as boolean)}
                  />
                  <Label htmlFor={`interest-${interest.id}`}>{interest.label}</Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Which programming languages do you use?</CardTitle>
            <CardDescription>Select all that apply</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {programmingLanguages.map((language) => (
                <div key={language.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`language-${language.id}`}
                    checked={selectedLanguages.includes(language.id)}
                    onCheckedChange={(checked) => handleLanguageChange(language.id, checked as boolean)}
                  />
                  <Label htmlFor={`language-${language.id}`}>{language.label}</Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Saving..." : "Continue"}
        </Button>
      </div>
    </div>
  )
}

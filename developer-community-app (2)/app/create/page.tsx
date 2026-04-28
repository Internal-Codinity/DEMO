"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { templateLibrary } from "@/mock-data/templates"
import { Switch } from "@/components/ui/switch"
import { ChevronRight } from "lucide-react"
import { createCommunity } from "./actions"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import type { CreateCommunityFormData } from "./actions"

export default function CreateCommunityPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<CreateCommunityFormData>({
    name: "",
    description: "",
    visibility: "public",
    tags: "",
  })

  const handleNext = () => {
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData({ ...formData, [id]: value })
  }

  const handleSelectChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value })
  }

  const handleCreateCommunity = async () => {
    try {
      setIsSubmitting(true)
      const result = await createCommunity(formData)

      if (result.success) {
        toast({
          title: "Community Created",
          description: "Your community has been created successfully.",
        })

        // Redirect to the new community page
        router.push(`/community/${result.communityId}`)
      }
    } catch (error) {
      console.error("Error creating community:", error)
      toast({
        title: "Error",
        description: "Failed to create community. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = () => {
    return formData.name.trim() !== "" && formData.description.trim() !== "" && formData.tags.trim() !== ""
  }

  return (
    <div className="container py-6 space-y-8">
      <Toaster />
      <section className="space-y-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Create a New Community</h1>
          <p className="text-muted-foreground mt-2">Set up your developer community in a few simple steps</p>
        </div>
      </section>

      <div className="flex items-center justify-between max-w-md mx-auto mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center">
            <div
              className={`h-10 w-10 rounded-full flex items-center justify-center ${
                step >= i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {i}
            </div>
            {i < 3 && <div className={`h-1 w-16 ${step > i ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Let's start with the basic details of your community</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Community Name</Label>
              <Input
                id="name"
                placeholder="e.g., Rust Visualizations"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe what your community is about..."
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="visibility">Visibility</Label>
              <Select
                defaultValue={formData.visibility}
                onValueChange={(value) => handleSelectChange("visibility", value)}
              >
                <SelectTrigger id="visibility">
                  <SelectValue placeholder="Select visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                  <SelectItem value="invite">Invite Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                placeholder="e.g., rust, visualization, learning"
                value={formData.tags}
                onChange={handleInputChange}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button onClick={handleNext} disabled={!formData.name || !formData.description || !formData.tags}>
              Next Step
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {step === 2 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Choose a Template</CardTitle>
            <CardDescription>Start with a template or build from scratch</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="templates" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="templates">Use a Template</TabsTrigger>
                <TabsTrigger value="scratch">Start from Scratch</TabsTrigger>
              </TabsList>
              <TabsContent value="templates" className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {templateLibrary.slice(0, 4).map((template) => (
                    <div
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedTemplate === template.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                          <template.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{template.name}</h3>
                          <p className="text-xs text-muted-foreground">{template.description.substring(0, 60)}...</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="scratch" className="mt-6">
                <div className="text-center p-6 space-y-4">
                  <h3 className="font-medium">Start with a Blank Canvas</h3>
                  <p className="text-muted-foreground">Build your community from scratch with our component library</p>
                  <Button onClick={() => setSelectedTemplate("blank")}>Start from Scratch</Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext} disabled={!selectedTemplate}>
              Next Step
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {step === 3 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Experience Settings</CardTitle>
            <CardDescription>Configure how members will experience your community</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-medium">Magnetic Community Mechanics</h3>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="single-topic">Single-Topic Mode</Label>
                  <p className="text-sm text-muted-foreground">Limit discussion to one focused goal</p>
                </div>
                <Switch id="single-topic" />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="bootcamp">Immersive Bootcamp Mode</Label>
                  <p className="text-sm text-muted-foreground">Guide users through streak-based learning</p>
                </div>
                <Switch id="bootcamp" />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="arcane">Invite-Only "Arcane Mode"</Label>
                  <p className="text-sm text-muted-foreground">Unlock secret levels after reaching goals</p>
                </div>
                <Switch id="arcane" />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="evolving">Evolving UI Based on Progress</Label>
                  <p className="text-sm text-muted-foreground">UI widgets change as users progress</p>
                </div>
                <Switch id="evolving" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleCreateCommunity} disabled={isSubmitting || !isFormValid()}>
              {isSubmitting ? "Creating..." : "Create Community"}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}

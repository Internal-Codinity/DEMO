"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

interface GenerateProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectProject: (project: any) => void
}

export function GenerateProjectDialog({ open, onOpenChange, onSelectProject }: GenerateProjectDialogProps) {
  const { toast } = useToast()
  const [difficulty, setDifficulty] = useState(50)
  const [focus, setFocus] = useState("frontend")
  const [additionalInfo, setAdditionalInfo] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedProjects, setGeneratedProjects] = useState<any[]>([])

  const handleGenerate = () => {
    setIsGenerating(true)

    // Simulate AI generation delay
    setTimeout(() => {
      const mockProjects = [
        {
          id: "gen1",
          title: "Weather Dashboard App",
          description:
            "Create a weather application that displays current and forecasted weather data for multiple cities.",
          skills: ["React", "API Integration", "State Management"],
          difficulty: "Medium",
        },
        {
          id: "gen2",
          title: "Personal Blog with CMS",
          description: "Build a blog with a content management system to create and manage posts.",
          skills: ["Next.js", "Content Management", "Database"],
          difficulty: "Medium",
        },
        {
          id: "gen3",
          title: "E-commerce Product Page",
          description: "Develop a product page with image gallery, variants selection, and add to cart functionality.",
          skills: ["React", "UI/UX", "State Management"],
          difficulty: "Easy",
        },
      ]

      setGeneratedProjects(mockProjects)
      setIsGenerating(false)

      toast({
        title: "Projects Generated",
        description: "Choose a project to add to your roadmap",
      })
    }, 2000)
  }

  const handleSelectProject = (project: any) => {
    onSelectProject(project)
    toast({
      title: "Project Added",
      description: `${project.title} has been added to your roadmap`,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Generate Project Ideas</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {generatedProjects.length === 0 ? (
            <>
              <div className="grid gap-2">
                <Label>
                  Project Difficulty: {difficulty === 0 ? "Beginner" : difficulty === 100 ? "Advanced" : "Intermediate"}
                </Label>
                <Slider
                  value={[difficulty]}
                  min={0}
                  max={100}
                  step={50}
                  onValueChange={(value) => setDifficulty(value[0])}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="focus">Project Focus</Label>
                <Select value={focus} onValueChange={setFocus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select focus area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frontend">Frontend</SelectItem>
                    <SelectItem value="backend">Backend</SelectItem>
                    <SelectItem value="fullstack">Full Stack</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                    <SelectItem value="design">UI/UX Design</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="additionalInfo">Additional Information (optional)</Label>
                <Textarea
                  id="additionalInfo"
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Any specific technologies or features you want to include?"
                />
              </div>
              <Button onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Ideas"
                )}
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Select a project to add to your roadmap:</p>
              {generatedProjects.map((project) => (
                <div key={project.id} className="border rounded-lg p-4 space-y-2">
                  <h3 className="font-medium">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.skills.map((skill: string) => (
                      <span key={skill} className="text-xs bg-muted px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-end mt-2">
                    <Button size="sm" onClick={() => handleSelectProject(project)}>
                      Select Project
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={() => setGeneratedProjects([])}>
                Back to Options
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

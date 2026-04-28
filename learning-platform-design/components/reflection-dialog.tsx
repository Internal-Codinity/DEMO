"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ReflectionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemTitle: string
  itemType: "project" | "module" | "goal" | "timeline"
  onSaveReflection: (reflection: any) => void
}

export function ReflectionDialog({ open, onOpenChange, itemTitle, itemType, onSaveReflection }: ReflectionDialogProps) {
  const { toast } = useToast()

  const [reflectionText, setReflectionText] = useState("")
  const [difficulty, setDifficulty] = useState([5])
  const [enjoyment, setEnjoyment] = useState([7])
  const [confidence, setConfidence] = useState([6])
  const [keyLearnings, setKeyLearnings] = useState("")
  const [challenges, setChallenges] = useState("")
  const [improvements, setImprovements] = useState("")
  const [wouldRecommend, setWouldRecommend] = useState("yes")
  const [tags, setTags] = useState<string[]>([])

  const suggestedTags = [
    "challenging",
    "rewarding",
    "time-consuming",
    "well-structured",
    "needs-improvement",
    "excellent",
    "beginner-friendly",
    "advanced",
    "practical",
    "theoretical",
    "hands-on",
    "comprehensive",
  ]

  const handleSave = () => {
    if (!reflectionText.trim()) {
      toast({
        title: "Error",
        description: "Please add some reflection notes",
        variant: "destructive",
      })
      return
    }

    const reflection = {
      id: `reflection-${Date.now()}`,
      itemTitle,
      itemType,
      content: reflectionText,
      ratings: {
        difficulty: difficulty[0],
        enjoyment: enjoyment[0],
        confidence: confidence[0],
      },
      keyLearnings,
      challenges,
      improvements,
      wouldRecommend: wouldRecommend === "yes",
      tags,
      createdAt: new Date(),
    }

    onSaveReflection(reflection)

    toast({
      title: "Reflection Saved! 📝",
      description: "Your reflection has been added to your learning journal",
    })

    // Reset form
    setReflectionText("")
    setKeyLearnings("")
    setChallenges("")
    setImprovements("")
    setTags([])
    onOpenChange(false)
  }

  const toggleTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Reflect on: {itemTitle}
          </DialogTitle>
          <DialogDescription>
            Take a moment to reflect on your learning experience with this {itemType}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Main Reflection */}
          <div className="space-y-2">
            <Label htmlFor="reflection">Overall Reflection *</Label>
            <Textarea
              id="reflection"
              placeholder="What did you learn? How did it go? What would you do differently?"
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          {/* Ratings */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-3">
              <Label>Difficulty Level</Label>
              <div className="px-2">
                <Slider value={difficulty} onValueChange={setDifficulty} max={10} min={1} step={1} />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Easy</span>
                  <span>{difficulty[0]}/10</span>
                  <span>Hard</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Enjoyment</Label>
              <div className="px-2">
                <Slider value={enjoyment} onValueChange={setEnjoyment} max={10} min={1} step={1} />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Boring</span>
                  <span>{enjoyment[0]}/10</span>
                  <span>Fun</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Confidence Gained</Label>
              <div className="px-2">
                <Slider value={confidence} onValueChange={setConfidence} max={10} min={1} step={1} />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Low</span>
                  <span>{confidence[0]}/10</span>
                  <span>High</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Questions */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="learnings">Key Learnings</Label>
              <Textarea
                id="learnings"
                placeholder="What were the most important things you learned?"
                value={keyLearnings}
                onChange={(e) => setKeyLearnings(e.target.value)}
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="challenges">Challenges Faced</Label>
              <Textarea
                id="challenges"
                placeholder="What difficulties did you encounter?"
                value={challenges}
                onChange={(e) => setChallenges(e.target.value)}
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="improvements">Suggestions for Improvement</Label>
              <Textarea
                id="improvements"
                placeholder="How could this be improved for future learners?"
                value={improvements}
                onChange={(e) => setImprovements(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          </div>

          {/* Recommendation */}
          <div className="space-y-3">
            <Label>Would you recommend this to others?</Label>
            <RadioGroup value={wouldRecommend} onValueChange={setWouldRecommend}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="yes" />
                <Label htmlFor="yes">Yes, definitely</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="maybe" id="maybe" />
                <Label htmlFor="maybe">Maybe, with some conditions</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="no" />
                <Label htmlFor="no">No, not really</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <Label>Tags (select all that apply)</Label>
            <div className="flex flex-wrap gap-2">
              {suggestedTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={tags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Star className="h-4 w-4" />
              Save Reflection
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

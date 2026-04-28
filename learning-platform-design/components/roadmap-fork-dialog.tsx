"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GitFork, Users, Lock, Globe } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface RoadmapForkDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  roadmap: {
    id: string
    title: string
    description: string
    modules: any[]
    tags: string[]
    author: {
      name: string
    }
  }
  onFork: (forkData: any) => void
}

export function RoadmapForkDialog({ open, onOpenChange, roadmap, onFork }: RoadmapForkDialogProps) {
  const { toast } = useToast()

  const safeModules = Array.isArray(roadmap.modules) ? roadmap.modules : []
  const safeTags = Array.isArray(roadmap.tags) ? roadmap.tags : []
  const authorName = roadmap.author?.name || "Unknown Author"

  const [forkTitle, setForkTitle] = useState(`${roadmap.title} (My Version)`)
  const [forkDescription, setForkDescription] = useState(roadmap.description)
  const [visibility, setVisibility] = useState("private")
  const [selectedModules, setSelectedModules] = useState<string[]>(safeModules.map((m) => m.id))
  const [customizations, setCustomizations] = useState({
    addPersonalGoals: true,
    adjustDifficulty: false,
    addDeadlines: true,
    includeNotes: true,
  })
  const [personalNote, setPersonalNote] = useState("")

  const handleModuleToggle = (moduleId: string) => {
    setSelectedModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const handleCustomizationChange = (key: keyof typeof customizations) => {
    setCustomizations((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleFork = () => {
    if (!forkTitle.trim()) {
      toast({
        title: "Error",
        description: "Please provide a title for your forked roadmap",
        variant: "destructive",
      })
      return
    }

    if (selectedModules.length === 0 && safeModules.length > 0) {
      toast({
        title: "Error",
        description: "Please select at least one module to include",
        variant: "destructive",
      })
      return
    }

    const forkData = {
      id: `fork-${Date.now()}`,
      originalId: roadmap.id,
      title: forkTitle.trim(),
      description: forkDescription.trim(),
      visibility,
      selectedModules,
      customizations,
      personalNote: personalNote.trim(),
      forkedFrom: {
        id: roadmap.id,
        title: roadmap.title,
        author: roadmap.author.name,
      },
      createdAt: new Date(),
    }

    onFork(forkData)
    onOpenChange(false)

    // Reset form
    setForkTitle(`${roadmap.title} (My Version)`)
    setForkDescription(roadmap.description)
    setVisibility("private")
    setSelectedModules(safeModules.map((m) => m.id))
    setPersonalNote("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GitFork className="h-5 w-5" />
            Fork Roadmap
          </DialogTitle>
          <DialogDescription>
            Create your own version of "{roadmap.title}" by {authorName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fork-title">Roadmap Title *</Label>
              <Input
                id="fork-title"
                value={forkTitle}
                onChange={(e) => setForkTitle(e.target.value)}
                placeholder="Give your forked roadmap a name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fork-description">Description</Label>
              <Textarea
                id="fork-description"
                value={forkDescription}
                onChange={(e) => setForkDescription(e.target.value)}
                placeholder="Describe your version of this roadmap"
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="visibility">Visibility</Label>
              <Select value={visibility} onValueChange={setVisibility}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="private">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Private - Only you can see it
                    </div>
                  </SelectItem>
                  <SelectItem value="public">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      Public - Anyone can view it
                    </div>
                  </SelectItem>
                  <SelectItem value="community">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Community - Visible to community members
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Module Selection */}
          <div className="space-y-3">
            <Label>Select Modules to Include</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto border rounded-md p-3">
              {safeModules.map((module) => (
                <div key={module.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`module-${module.id}`}
                    checked={selectedModules.includes(module.id)}
                    onCheckedChange={() => handleModuleToggle(module.id)}
                  />
                  <Label htmlFor={`module-${module.id}`} className="flex-1">
                    <div className="flex items-center justify-between">
                      <span>{module.title}</span>
                      <Badge variant="outline">{module.type}</Badge>
                    </div>
                    {module.description && <p className="text-sm text-muted-foreground">{module.description}</p>}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {selectedModules.length} of {safeModules.length} modules selected
            </p>
          </div>

          {/* Customization Options */}
          <div className="space-y-3">
            <Label>Customization Options</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="personal-goals"
                  checked={customizations.addPersonalGoals}
                  onCheckedChange={() => handleCustomizationChange("addPersonalGoals")}
                />
                <Label htmlFor="personal-goals">Add space for personal goals</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="adjust-difficulty"
                  checked={customizations.adjustDifficulty}
                  onCheckedChange={() => handleCustomizationChange("adjustDifficulty")}
                />
                <Label htmlFor="adjust-difficulty">Allow difficulty adjustments</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="add-deadlines"
                  checked={customizations.addDeadlines}
                  onCheckedChange={() => handleCustomizationChange("addDeadlines")}
                />
                <Label htmlFor="add-deadlines">Include deadline tracking</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-notes"
                  checked={customizations.includeNotes}
                  onCheckedChange={() => handleCustomizationChange("includeNotes")}
                />
                <Label htmlFor="include-notes">Enable personal notes</Label>
              </div>
            </div>
          </div>

          {/* Personal Note */}
          <div className="space-y-2">
            <Label htmlFor="personal-note">Personal Note (Optional)</Label>
            <Textarea
              id="personal-note"
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              placeholder="Add a note about why you're forking this roadmap or what you plan to change"
              className="min-h-[80px]"
            />
          </div>

          {/* Original Roadmap Info */}
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Original Roadmap</h4>
            <p className="text-sm text-muted-foreground mb-2">
              "{roadmap.title}" by {roadmap.author.name}
            </p>
            <div className="flex flex-wrap gap-1">
              {safeTags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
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
            <Button onClick={handleFork} className="gap-2">
              <GitFork className="h-4 w-4" />
              Fork Roadmap
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

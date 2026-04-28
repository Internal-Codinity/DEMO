"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/hooks/use-toast"

interface AddSkillDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddSkill: (skill: any) => void
}

export function AddSkillDialog({ open, onOpenChange, onAddSkill }: AddSkillDialogProps) {
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [category, setCategory] = useState("Frontend")
  const [level, setLevel] = useState(50)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      toast({
        title: "Error",
        description: "Skill name is required",
        variant: "destructive",
      })
      return
    }

    const newSkill = {
      name,
      category,
      level,
    }

    onAddSkill(newSkill)
    toast({
      title: "Success",
      description: "Skill added successfully",
    })

    // Reset form
    setName("")
    setCategory("Frontend")
    setLevel(50)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Skill</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Skill Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., React" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Tools">Tools</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Proficiency Level: {level}%</Label>
              <Slider value={[level]} min={0} max={100} step={5} onValueChange={(value) => setLevel(value[0])} />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Skill</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

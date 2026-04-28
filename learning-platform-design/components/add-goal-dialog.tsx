"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface AddGoalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddGoal: (goal: any) => void
  modules?: any[]
}

export function AddGoalDialog({ open, onOpenChange, onAddGoal, modules = [] }: AddGoalDialogProps) {
  const { toast } = useToast()
  const [text, setText] = useState("")
  const [priority, setPriority] = useState("medium")
  const [estimatedTime, setEstimatedTime] = useState("")
  const [moduleId, setModuleId] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Goal text is required",
        variant: "destructive",
      })
      return
    }

    const selectedModule = modules.find((m) => m.id === moduleId)

    const newGoal = {
      id: `goal-${Date.now()}`,
      text,
      status: "not-started",
      priority,
      estimatedTime: estimatedTime ? Number.parseInt(estimatedTime) : undefined,
      moduleRef: selectedModule
        ? {
            id: selectedModule.id,
            title: selectedModule.title,
          }
        : undefined,
    }

    onAddGoal(newGoal)
    toast({
      title: "Success",
      description: "Goal added successfully",
    })

    // Reset form
    setText("")
    setPriority("medium")
    setEstimatedTime("")
    setModuleId("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Goal</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="text">Goal</Label>
              <Input
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g., Complete React Hooks tutorial"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="estimatedTime">Estimated Time (minutes)</Label>
              <Input
                id="estimatedTime"
                type="number"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                placeholder="e.g., 60"
              />
            </div>
            {modules.length > 0 && (
              <div className="grid gap-2">
                <Label htmlFor="module">Related Module</Label>
                <Select value={moduleId} onValueChange={setModuleId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select module" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {modules.map((module) => (
                      <SelectItem key={module.id} value={module.id}>
                        {module.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">Add Goal</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

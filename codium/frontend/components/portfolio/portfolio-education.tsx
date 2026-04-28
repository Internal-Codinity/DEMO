"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Edit } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function PortfolioEducation() {
  // Mock education data
  const educationList = [
    {
      id: 1,
      institution: "Stanford University",
      degree: "Master of Science in Computer Science",
      period: "2016 - 2018",
      description:
        "Specialized in Artificial Intelligence and Machine Learning. Conducted research on deep learning algorithms and published a paper in NeurIPS.",
    },
    {
      id: 2,
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science in Electrical Engineering and Computer Science",
      period: "2012 - 2016",
      description:
        "Graduated with honors. Focused on software engineering and embedded systems. Participated in the university's robotics club.",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Education Section */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Education</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              <span>Add Education</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Education</DialogTitle>
              <DialogDescription>Add a new education to showcase your academic background.</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="text-center text-muted-foreground">Education creation form will be displayed here</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {educationList.map((education) => (
          <Card key={education.id}>
            <CardContent className="p-6">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold">{education.degree}</h3>
                    <p className="text-sm text-muted-foreground">
                      {education.institution} • {education.period}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <p>{education.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Compass, TrendingUp, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function AICareerAdvisor() {
  const [careerPath] = useState({
    current: "Junior Developer",
    next: "Mid-level Developer",
    skills: ["React", "Node.js", "TypeScript"],
    timeline: "6-12 months",
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-indigo-600" />
          AI Career Advisor
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Current Role</h3>
            <p className="text-sm text-gray-600">{careerPath.current}</p>
          </div>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>

        <div>
          <h3 className="font-medium mb-2">Next Step</h3>
          <p className="text-sm text-gray-600 mb-2">{careerPath.next}</p>
          <Badge variant="outline">{careerPath.timeline}</Badge>
        </div>

        <div>
          <h3 className="font-medium mb-2">Skills to Focus On</h3>
          <div className="flex flex-wrap gap-1">
            {careerPath.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <Button className="w-full">
          <MapPin className="h-4 w-4 mr-2" />
          View Career Roadmap
        </Button>
      </CardContent>
    </Card>
  )
}

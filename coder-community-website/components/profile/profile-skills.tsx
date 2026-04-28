"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getUserSkills } from "@/lib/data-utils"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function ProfileSkills() {
  const { topSkills, otherSkills } = getUserSkills()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Skills & Expertise</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-sm font-medium">Top Skills</h3>
          {topSkills.map((skill) => (
            <div key={skill.name} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm">{skill.name}</span>
                <span className="text-xs text-muted">{skill.level}/10</span>
              </div>
              <Progress value={skill.level * 10} className="h-1.5" />
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3">Other Skills</h3>
          <div className="flex flex-wrap gap-2">
            {otherSkills.map((skill) => (
              <Badge key={skill} variant="outline" className="bg-card">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

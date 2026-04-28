"use client"

import { useState, useEffect } from "react"
import { Brain, Star, Clock, TrendingUp, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface CuratedContent {
  id: string
  title: string
  type: "article" | "video" | "course" | "tutorial"
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  rating: number
  relevanceScore: number
  tags: string[]
  description: string
  author: string
}

export default function IntelligentContentCuration() {
  const [curatedContent, setCuratedContent] = useState<CuratedContent[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const mockContent: CuratedContent[] = [
    {
      id: "1",
      title: "Advanced React Patterns",
      type: "video",
      difficulty: "advanced",
      duration: "45 min",
      rating: 4.8,
      relevanceScore: 95,
      tags: ["React", "Patterns", "Advanced"],
      description: "Learn advanced React patterns for scalable applications",
      author: "Sarah Chen",
    },
    {
      id: "2",
      title: "TypeScript Best Practices",
      type: "article",
      difficulty: "intermediate",
      duration: "15 min",
      rating: 4.6,
      relevanceScore: 88,
      tags: ["TypeScript", "Best Practices"],
      description: "Essential TypeScript practices for better code",
      author: "Mike Johnson",
    },
  ]

  useEffect(() => {
    setCuratedContent(mockContent)
  }, [])

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            Intelligent Content Curation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {curatedContent.map((content) => (
              <Card key={content.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{content.title}</h3>
                      <p className="text-sm text-gray-600">{content.description}</p>
                      <p className="text-xs text-gray-500 mt-1">by {content.author}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm">{content.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{content.type}</Badge>
                    <Badge
                      variant={
                        content.difficulty === "beginner"
                          ? "secondary"
                          : content.difficulty === "intermediate"
                            ? "default"
                            : "destructive"
                      }
                    >
                      {content.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="h-3 w-3" />
                      {content.duration}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-green-600">
                      <TrendingUp className="h-3 w-3" />
                      {content.relevanceScore}% match
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {content.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button size="sm">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

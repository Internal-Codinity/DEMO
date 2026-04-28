"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, TrendingUp, Clock, Target, BookOpen, Star, ThumbsUp, Eye, Brain, Zap } from "lucide-react"

interface ContentRecommendation {
  id: string
  title: string
  type: "lesson" | "quiz" | "exercise" | "project" | "article"
  difficulty: number
  duration: number
  topic: string
  description: string
  rating: number
  completionRate: number
  relevanceScore: number
  reasonType: "skill_gap" | "next_step" | "reinforcement" | "trending" | "similar_learners"
  reason: string
  prerequisites: string[]
  learningObjectives: string[]
  estimatedBenefit: number
}

interface LearnerProfile {
  id: string
  currentSkills: { [key: string]: number }
  learningGoals: string[]
  preferredDifficulty: number
  availableTime: number
  learningStyle: "visual" | "auditory" | "kinesthetic" | "reading"
  recentActivity: string[]
  strugglingAreas: string[]
  strengths: string[]
}

interface RecommendationEngine {
  algorithm: "collaborative" | "content_based" | "hybrid" | "skill_gap" | "adaptive"
  confidence: number
  factors: string[]
}

export function ContentRecommendations() {
  const [recommendations, setRecommendations] = useState<ContentRecommendation[]>([
    {
      id: "1",
      title: "Advanced React Hooks Patterns",
      type: "lesson",
      difficulty: 4,
      duration: 45,
      topic: "React",
      description: "Learn advanced patterns for custom hooks and state management",
      rating: 4.8,
      completionRate: 0.85,
      relevanceScore: 0.92,
      reasonType: "skill_gap",
      reason: "Based on your React basics knowledge, this will help you advance to intermediate level",
      prerequisites: ["React Basics", "JavaScript ES6"],
      learningObjectives: [
        "Create custom hooks",
        "Implement advanced state patterns",
        "Optimize component performance",
      ],
      estimatedBenefit: 0.88,
    },
    {
      id: "2",
      title: "JavaScript Array Methods Quiz",
      type: "quiz",
      difficulty: 2,
      duration: 15,
      topic: "JavaScript",
      description: "Test your knowledge of map, filter, reduce and other array methods",
      rating: 4.5,
      completionRate: 0.92,
      relevanceScore: 0.78,
      reasonType: "reinforcement",
      reason: "Reinforce your JavaScript fundamentals before moving to advanced topics",
      prerequisites: ["JavaScript Basics"],
      learningObjectives: ["Master array methods", "Practice functional programming"],
      estimatedBenefit: 0.65,
    },
    {
      id: "3",
      title: "Build a Real-time Chat App",
      type: "project",
      difficulty: 5,
      duration: 180,
      topic: "Full Stack",
      description: "Create a complete chat application with WebSockets and React",
      rating: 4.9,
      completionRate: 0.68,
      relevanceScore: 0.95,
      reasonType: "next_step",
      reason: "Perfect next project to apply your React and backend skills",
      prerequisites: ["React", "Node.js", "WebSockets"],
      learningObjectives: ["Implement real-time features", "Build full-stack applications", "Deploy to production"],
      estimatedBenefit: 0.95,
    },
    {
      id: "4",
      title: "CSS Grid Layout Masterclass",
      type: "lesson",
      difficulty: 3,
      duration: 60,
      topic: "CSS",
      description: "Master CSS Grid for complex layouts and responsive design",
      rating: 4.7,
      completionRate: 0.89,
      relevanceScore: 0.72,
      reasonType: "trending",
      reason: "Popular among learners with similar profiles this week",
      prerequisites: ["CSS Basics", "Flexbox"],
      learningObjectives: ["Create complex layouts", "Implement responsive grids", "Optimize for mobile"],
      estimatedBenefit: 0.75,
    },
    {
      id: "5",
      title: "Algorithm Practice: Sorting",
      type: "exercise",
      difficulty: 3,
      duration: 30,
      topic: "Algorithms",
      description: "Practice implementing and optimizing sorting algorithms",
      rating: 4.3,
      completionRate: 0.76,
      relevanceScore: 0.68,
      reasonType: "similar_learners",
      reason: "Learners with similar goals found this helpful for technical interviews",
      prerequisites: ["JavaScript Basics", "Big O Notation"],
      learningObjectives: ["Implement sorting algorithms", "Analyze time complexity", "Optimize performance"],
      estimatedBenefit: 0.72,
    },
  ])

  const [learnerProfile] = useState<LearnerProfile>({
    id: "1",
    currentSkills: {
      JavaScript: 3,
      React: 2,
      CSS: 3,
      "Node.js": 1,
      Algorithms: 2,
    },
    learningGoals: ["Become a full-stack developer", "Prepare for technical interviews"],
    preferredDifficulty: 3,
    availableTime: 60,
    learningStyle: "visual",
    recentActivity: ["JavaScript Basics", "React Components", "CSS Flexbox"],
    strugglingAreas: ["Algorithms", "Backend Development"],
    strengths: ["Frontend Development", "UI Design"],
  })

  const [engines] = useState<RecommendationEngine[]>([
    {
      algorithm: "hybrid",
      confidence: 0.92,
      factors: ["skill_gap_analysis", "learning_goals", "peer_behavior", "content_similarity"],
    },
    {
      algorithm: "skill_gap",
      confidence: 0.88,
      factors: ["current_skills", "target_skills", "prerequisite_analysis"],
    },
    {
      algorithm: "collaborative",
      confidence: 0.85,
      factors: ["similar_learners", "completion_patterns", "rating_similarity"],
    },
  ])

  const [selectedEngine, setSelectedEngine] = useState("hybrid")
  const [filterType, setFilterType] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"relevance" | "difficulty" | "duration" | "rating">("relevance")

  const reasonTypeColors = {
    skill_gap: "bg-red-500",
    next_step: "bg-blue-500",
    reinforcement: "bg-green-500",
    trending: "bg-purple-500",
    similar_learners: "bg-orange-500",
  }

  const reasonTypeLabels = {
    skill_gap: "Skill Gap",
    next_step: "Next Step",
    reinforcement: "Reinforcement",
    trending: "Trending",
    similar_learners: "Similar Learners",
  }

  const getDifficultyColor = (difficulty: number): string => {
    if (difficulty <= 2) return "bg-green-500"
    if (difficulty <= 3) return "bg-yellow-500"
    if (difficulty <= 4) return "bg-orange-500"
    return "bg-red-500"
  }

  const getDifficultyLabel = (difficulty: number): string => {
    if (difficulty <= 2) return "Beginner"
    if (difficulty <= 3) return "Intermediate"
    if (difficulty <= 4) return "Advanced"
    return "Expert"
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "lesson":
        return <BookOpen className="h-4 w-4" />
      case "quiz":
        return <Target className="h-4 w-4" />
      case "exercise":
        return <Zap className="h-4 w-4" />
      case "project":
        return <Star className="h-4 w-4" />
      case "article":
        return <Eye className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const filteredRecommendations = recommendations
    .filter((rec) => filterType === "all" || rec.type === filterType)
    .sort((a, b) => {
      switch (sortBy) {
        case "relevance":
          return b.relevanceScore - a.relevanceScore
        case "difficulty":
          return a.difficulty - b.difficulty
        case "duration":
          return a.duration - b.duration
        case "rating":
          return b.rating - a.rating
        default:
          return b.relevanceScore - a.relevanceScore
      }
    })

  const getSkillGapRecommendations = () => {
    return recommendations.filter((rec) => rec.reasonType === "skill_gap")
  }

  const getNextStepRecommendations = () => {
    return recommendations.filter((rec) => rec.reasonType === "next_step")
  }

  const getTrendingRecommendations = () => {
    return recommendations.filter((rec) => rec.reasonType === "trending")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Content Recommendations</h2>
          <p className="text-muted-foreground">AI-powered suggestions for your next learning steps</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedEngine} onValueChange={setSelectedEngine}>
            <SelectTrigger className="w-48">
              <Brain className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {engines.map((engine) => (
                <SelectItem key={engine.algorithm} value={engine.algorithm}>
                  {engine.algorithm} ({Math.round(engine.confidence * 100)}%)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="personalized" className="space-y-4">
        <TabsList>
          <TabsTrigger value="personalized">Personalized</TabsTrigger>
          <TabsTrigger value="skill-gaps">Skill Gaps</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="personalized" className="space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="lesson">Lessons</SelectItem>
                <SelectItem value="quiz">Quizzes</SelectItem>
                <SelectItem value="exercise">Exercises</SelectItem>
                <SelectItem value="project">Projects</SelectItem>
                <SelectItem value="article">Articles</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="difficulty">Difficulty</SelectItem>
                <SelectItem value="duration">Duration</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Recommendations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredRecommendations.map((rec) => (
              <Card key={rec.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(rec.type)}
                      <h3 className="font-semibold">{rec.title}</h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{rec.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>

                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <Badge className={getDifficultyColor(rec.difficulty)}>{getDifficultyLabel(rec.difficulty)}</Badge>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {rec.duration}m
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      {Math.round(rec.completionRate * 100)}%
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Relevance Score</span>
                      <span className="text-sm">{Math.round(rec.relevanceScore * 100)}%</span>
                    </div>
                    <Progress value={rec.relevanceScore * 100} className="h-2" />
                  </div>

                  <div className="mb-3">
                    <Badge className={`${reasonTypeColors[rec.reasonType]} text-white text-xs`}>
                      {reasonTypeLabels[rec.reasonType]}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{rec.reason}</p>
                  </div>

                  {rec.prerequisites.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-medium mb-1">Prerequisites:</p>
                      <div className="flex flex-wrap gap-1">
                        {rec.prerequisites.map((prereq, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {prereq}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      <span className="text-sm">Benefit: {Math.round(rec.estimatedBenefit * 100)}%</span>
                    </div>
                    <Button size="sm">Start Learning</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skill-gaps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Skill Gap Analysis
              </CardTitle>
              <p className="text-sm text-muted-foreground">Recommendations to bridge gaps in your current skill set</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {getSkillGapRecommendations().map((rec) => (
                  <div key={rec.id} className="flex items-center justify-between p-3 rounded border">
                    <div className="flex items-center gap-3">
                      {getTypeIcon(rec.type)}
                      <div>
                        <h4 className="font-medium">{rec.title}</h4>
                        <p className="text-sm text-muted-foreground">{rec.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getDifficultyColor(rec.difficulty)}>Level {rec.difficulty}</Badge>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Skills vs Target Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(learnerProfile.currentSkills).map(([skill, level]) => (
                  <div key={skill} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{skill}</span>
                      <span className="text-sm text-muted-foreground">Level {level}/5</span>
                    </div>
                    <Progress value={level * 20} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Content
              </CardTitle>
              <p className="text-sm text-muted-foreground">Popular content among learners with similar profiles</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {getTrendingRecommendations().map((rec) => (
                  <div key={rec.id} className="flex items-center justify-between p-3 rounded border">
                    <div className="flex items-center gap-3">
                      {getTypeIcon(rec.type)}
                      <div>
                        <h4 className="font-medium">{rec.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {rec.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {Math.round(rec.completionRate * 100)}% completion
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {rec.duration}m
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm">Join Trend</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <CardTitle>Trending Topics This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["React Hooks", "TypeScript", "Next.js", "GraphQL"].map((topic, index) => (
                  <div key={topic} className="text-center p-3 rounded border">
                    <div className="text-2xl font-bold text-purple-500">#{index + 1}</div>
                    <div className="font-medium">{topic}</div>
                    <div className="text-sm text-muted-foreground">+{20 + index * 5}% interest</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Recommendation Engine Performance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {engines.map((engine) => (
              <Card key={engine.algorithm}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    <h3 className="font-semibold capitalize">{engine.algorithm.replace("_", " ")}</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Confidence</span>
                      <span className="text-sm font-medium">{Math.round(engine.confidence * 100)}%</span>
                    </div>
                    <Progress value={engine.confidence * 100} className="h-2" />
                    <div className="text-xs text-muted-foreground">Factors: {engine.factors.join(", ")}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recommendation Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Recommendation Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(reasonTypeLabels).map(([type, label]) => {
                  const count = recommendations.filter((rec) => rec.reasonType === type).length
                  const percentage = (count / recommendations.length) * 100

                  return (
                    <div key={type} className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium">{label}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Progress value={percentage} className="flex-1 h-2" />
                          <span className="text-sm w-12">{count} items</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Learner Profile Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Learner Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Learning Goals</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {learnerProfile.learningGoals.map((goal, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Target className="h-3 w-3" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Preferences</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>Learning Style: {learnerProfile.learningStyle}</div>
                    <div>Preferred Difficulty: Level {learnerProfile.preferredDifficulty}</div>
                    <div>Available Time: {learnerProfile.availableTime}m/day</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

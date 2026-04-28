"use client"

import { useState } from "react"
import { Trophy, Star, Lock, CheckCircle, Target, Zap, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Skill {
  id: string
  name: string
  description: string
  category: string
  level: number
  maxLevel: number
  xp: number
  xpToNext: number
  prerequisites: string[]
  unlocked: boolean
  completed: boolean
  icon: string
  color: string
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
  unlocked: boolean
  unlockedAt?: Date
  progress: number
  maxProgress: number
}

interface LearningPath {
  id: string
  name: string
  description: string
  skills: string[]
  difficulty: "beginner" | "intermediate" | "advanced"
  estimatedHours: number
  completionRate: number
}

export default function SkillTreeGamification() {
  const [skills] = useState<Skill[]>([
    {
      id: "html-basics",
      name: "HTML Basics",
      description: "Learn the fundamentals of HTML markup",
      category: "Frontend",
      level: 5,
      maxLevel: 5,
      xp: 500,
      xpToNext: 0,
      prerequisites: [],
      unlocked: true,
      completed: true,
      icon: "🏗️",
      color: "#E34F26",
    },
    {
      id: "css-basics",
      name: "CSS Basics",
      description: "Master styling with CSS",
      category: "Frontend",
      level: 4,
      maxLevel: 5,
      xp: 320,
      xpToNext: 80,
      prerequisites: ["html-basics"],
      unlocked: true,
      completed: false,
      icon: "🎨",
      color: "#1572B6",
    },
    {
      id: "javascript-basics",
      name: "JavaScript Basics",
      description: "Learn programming fundamentals with JavaScript",
      category: "Frontend",
      level: 3,
      maxLevel: 5,
      xp: 240,
      xpToNext: 160,
      prerequisites: ["html-basics"],
      unlocked: true,
      completed: false,
      icon: "⚡",
      color: "#F7DF1E",
    },
    {
      id: "react-basics",
      name: "React Basics",
      description: "Build interactive UIs with React",
      category: "Frontend",
      level: 2,
      maxLevel: 5,
      xp: 120,
      xpToNext: 80,
      prerequisites: ["javascript-basics", "css-basics"],
      unlocked: true,
      completed: false,
      icon: "⚛️",
      color: "#61DAFB",
    },
    {
      id: "react-advanced",
      name: "Advanced React",
      description: "Master React patterns and optimization",
      category: "Frontend",
      level: 0,
      maxLevel: 5,
      xp: 0,
      xpToNext: 100,
      prerequisites: ["react-basics"],
      unlocked: false,
      completed: false,
      icon: "🚀",
      color: "#61DAFB",
    },
    {
      id: "nodejs-basics",
      name: "Node.js Basics",
      description: "Server-side JavaScript with Node.js",
      category: "Backend",
      level: 1,
      maxLevel: 5,
      xp: 60,
      xpToNext: 40,
      prerequisites: ["javascript-basics"],
      unlocked: true,
      completed: false,
      icon: "🟢",
      color: "#339933",
    },
    {
      id: "database-basics",
      name: "Database Basics",
      description: "Learn SQL and database design",
      category: "Backend",
      level: 0,
      maxLevel: 5,
      xp: 0,
      xpToNext: 100,
      prerequisites: [],
      unlocked: true,
      completed: false,
      icon: "🗄️",
      color: "#336791",
    },
  ])

  const [achievements] = useState<Achievement[]>([
    {
      id: "first-skill",
      title: "First Steps",
      description: "Complete your first skill",
      icon: "🎯",
      rarity: "common",
      unlocked: true,
      unlockedAt: new Date(Date.now() - 86400000),
      progress: 1,
      maxProgress: 1,
    },
    {
      id: "frontend-master",
      title: "Frontend Master",
      description: "Complete all frontend basics",
      icon: "🎨",
      rarity: "rare",
      unlocked: false,
      progress: 2,
      maxProgress: 3,
    },
    {
      id: "speed-learner",
      title: "Speed Learner",
      description: "Complete 3 skills in one day",
      icon: "⚡",
      rarity: "epic",
      unlocked: false,
      progress: 0,
      maxProgress: 3,
    },
    {
      id: "perfectionist",
      title: "Perfectionist",
      description: "Get 100% on 10 coding challenges",
      icon: "💎",
      rarity: "legendary",
      unlocked: false,
      progress: 3,
      maxProgress: 10,
    },
  ])

  const [learningPaths] = useState<LearningPath[]>([
    {
      id: "frontend-path",
      name: "Frontend Developer",
      description: "Complete path to become a frontend developer",
      skills: ["html-basics", "css-basics", "javascript-basics", "react-basics", "react-advanced"],
      difficulty: "beginner",
      estimatedHours: 120,
      completionRate: 60,
    },
    {
      id: "fullstack-path",
      name: "Full Stack Developer",
      description: "Master both frontend and backend development",
      skills: ["html-basics", "css-basics", "javascript-basics", "react-basics", "nodejs-basics", "database-basics"],
      difficulty: "intermediate",
      estimatedHours: 200,
      completionRate: 33,
    },
  ])

  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [userLevel] = useState(12)
  const [userXP] = useState(1240)
  const [userXPToNext] = useState(260)

  const categories = ["all", "Frontend", "Backend", "DevOps", "Mobile"]

  const filteredSkills =
    selectedCategory === "all" ? skills : skills.filter((skill) => skill.category === selectedCategory)

  const getRarityColor = (rarity: Achievement["rarity"]) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "rare":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "epic":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "legendary":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
    }
  }

  const getDifficultyColor = (difficulty: LearningPath["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
    }
  }

  const unlockedAchievements = achievements.filter((a) => a.unlocked)
  const totalSkillsCompleted = skills.filter((s) => s.completed).length

  return (
    <div className="space-y-6">
      {/* User Progress Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{userLevel}</div>
              <div className="text-sm text-gray-600">Level</div>
              <Progress value={(userXP / (userXP + userXPToNext)) * 100} className="mt-2" />
              <div className="text-xs text-gray-500 mt-1">
                {userXP} / {userXP + userXPToNext} XP
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{totalSkillsCompleted}</div>
              <div className="text-sm text-gray-600">Skills Mastered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{unlockedAchievements.length}</div>
              <div className="text-sm text-gray-600">Achievements</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {Math.round(learningPaths.reduce((acc, path) => acc + path.completionRate, 0) / learningPaths.length)}%
              </div>
              <div className="text-sm text-gray-600">Avg. Path Progress</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Tree */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Skill Tree
                </CardTitle>
                <div className="flex gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSkills.map((skill) => (
                  <Card
                    key={skill.id}
                    className={`transition-all cursor-pointer ${
                      skill.unlocked
                        ? skill.completed
                          ? "border-green-300 bg-green-50 hover:shadow-md"
                          : "border-blue-300 bg-blue-50 hover:shadow-md"
                        : "border-gray-200 bg-gray-50 opacity-60"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{skill.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-sm">{skill.name}</h3>
                            {skill.completed && <CheckCircle className="h-4 w-4 text-green-500" />}
                            {!skill.unlocked && <Lock className="h-4 w-4 text-gray-400" />}
                          </div>
                          <p className="text-xs text-gray-600 mb-3">{skill.description}</p>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span>
                                Level {skill.level}/{skill.maxLevel}
                              </span>
                              <span>{skill.xp} XP</span>
                            </div>
                            <Progress
                              value={skill.completed ? 100 : (skill.xp / (skill.xp + skill.xpToNext)) * 100}
                              className="h-2"
                            />
                            {!skill.completed && skill.unlocked && (
                              <div className="text-xs text-gray-500">{skill.xpToNext} XP to next level</div>
                            )}
                          </div>

                          {skill.prerequisites.length > 0 && (
                            <div className="mt-3">
                              <div className="text-xs text-gray-500 mb-1">Prerequisites:</div>
                              <div className="flex flex-wrap gap-1">
                                {skill.prerequisites.map((prereq) => {
                                  const prereqSkill = skills.find((s) => s.id === prereq)
                                  return (
                                    <Badge
                                      key={prereq}
                                      variant="outline"
                                      className={`text-xs ${
                                        prereqSkill?.completed ? "border-green-300 text-green-700" : "border-gray-300"
                                      }`}
                                    >
                                      {prereqSkill?.name}
                                    </Badge>
                                  )
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-80 overflow-y-auto">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-lg border transition-all ${
                    achievement.unlocked ? "border-yellow-300 bg-yellow-50" : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-lg">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{achievement.title}</h4>
                        <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{achievement.description}</p>

                      {!achievement.unlocked && (
                        <div className="space-y-1">
                          <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                          <div className="text-xs text-gray-500">
                            {achievement.progress}/{achievement.maxProgress}
                          </div>
                        </div>
                      )}

                      {achievement.unlocked && achievement.unlockedAt && (
                        <div className="text-xs text-gray-500">
                          Unlocked {achievement.unlockedAt.toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Learning Paths */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Learning Paths
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {learningPaths.map((path) => (
                <div key={path.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{path.name}</h4>
                    <Badge className={getDifficultyColor(path.difficulty)}>{path.difficulty}</Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{path.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Progress</span>
                      <span>{path.completionRate}%</span>
                    </div>
                    <Progress value={path.completionRate} className="h-2" />
                    <div className="text-xs text-gray-500">
                      ~{path.estimatedHours} hours • {path.skills.length} skills
                    </div>
                  </div>

                  <Button size="sm" className="w-full mt-3">
                    Continue Path
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Skills in Progress</span>
                <span className="font-medium">{skills.filter((s) => s.unlocked && !s.completed).length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Skills Locked</span>
                <span className="font-medium">{skills.filter((s) => !s.unlocked).length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Total XP Earned</span>
                <span className="font-medium">{skills.reduce((acc, skill) => acc + skill.xp, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Completion Rate</span>
                <span className="font-medium">{Math.round((totalSkillsCompleted / skills.length) * 100)}%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

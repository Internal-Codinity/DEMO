"use client"

import { useState } from "react"

export interface GoalSuggestion {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high"
  estimatedTime: number
  difficulty: number
  category: "skill" | "project" | "practice" | "review"
  prerequisites: string[]
  learningPath: string[]
  resources: {
    type: "article" | "video" | "course" | "documentation"
    title: string
    url: string
    duration?: number
  }[]
  reasoning: string
}

export interface UserContext {
  currentSkills: { name: string; level: number }[]
  completedModules: string[]
  learningGoals: string[]
  availableTime: number
  preferredDifficulty: number
  weakAreas: string[]
  interests: string[]
  careerGoal: string
}

class AIGoalGenerator {
  private knowledgeBase = {
    skills: {
      javascript: {
        prerequisites: [],
        nextSteps: ["react", "node.js", "typescript"],
        difficulty: 3,
        timeToLearn: 120,
      },
      react: {
        prerequisites: ["javascript", "html", "css"],
        nextSteps: ["next.js", "react-native", "redux"],
        difficulty: 5,
        timeToLearn: 180,
      },
      "node.js": {
        prerequisites: ["javascript"],
        nextSteps: ["express", "mongodb", "graphql"],
        difficulty: 4,
        timeToLearn: 150,
      },
    },
    careerPaths: {
      "frontend-developer": {
        requiredSkills: ["html", "css", "javascript", "react"],
        recommendedSkills: ["typescript", "next.js", "tailwind"],
        projects: ["portfolio", "todo-app", "e-commerce"],
      },
      "fullstack-developer": {
        requiredSkills: ["html", "css", "javascript", "react", "node.js", "database"],
        recommendedSkills: ["typescript", "docker", "aws"],
        projects: ["blog-platform", "social-media-app", "api-service"],
      },
    },
  }

  async generateGoals(userContext: UserContext): Promise<GoalSuggestion[]> {
    const suggestions: GoalSuggestion[] = []

    // Analyze user's current state
    const skillGaps = this.identifySkillGaps(userContext)
    const nextSteps = this.calculateNextSteps(userContext)
    const practiceNeeds = this.identifyPracticeNeeds(userContext)

    // Generate skill-based goals
    for (const skill of skillGaps) {
      suggestions.push(await this.generateSkillGoal(skill, userContext))
    }

    // Generate project-based goals
    for (const project of this.suggestProjects(userContext)) {
      suggestions.push(await this.generateProjectGoal(project, userContext))
    }

    // Generate practice goals
    for (const practice of practiceNeeds) {
      suggestions.push(await this.generatePracticeGoal(practice, userContext))
    }

    // Rank and filter suggestions
    return this.rankSuggestions(suggestions, userContext)
  }

  private identifySkillGaps(context: UserContext): string[] {
    const careerPath = this.knowledgeBase.careerPaths[context.careerGoal as keyof typeof this.knowledgeBase.careerPaths]
    if (!careerPath) return []

    const currentSkillNames = context.currentSkills.map((s) => s.name.toLowerCase())
    const requiredSkills = careerPath.requiredSkills

    return requiredSkills.filter((skill) => !currentSkillNames.includes(skill))
  }

  private calculateNextSteps(context: UserContext): string[] {
    const nextSteps: string[] = []

    context.currentSkills.forEach((skill) => {
      const skillData = this.knowledgeBase.skills[skill.name.toLowerCase() as keyof typeof this.knowledgeBase.skills]
      if (skillData && skill.level >= 7) {
        nextSteps.push(...skillData.nextSteps)
      }
    })

    return [...new Set(nextSteps)]
  }

  private identifyPracticeNeeds(context: UserContext): string[] {
    return context.weakAreas.filter((area) =>
      context.currentSkills.some((skill) => skill.name.toLowerCase().includes(area.toLowerCase()) && skill.level < 8),
    )
  }

  private async generateSkillGoal(skill: string, context: UserContext): Promise<GoalSuggestion> {
    const skillData = this.knowledgeBase.skills[skill as keyof typeof this.knowledgeBase.skills]

    return {
      id: `skill-${skill}-${Date.now()}`,
      title: `Learn ${skill.charAt(0).toUpperCase() + skill.slice(1)}`,
      description: `Master the fundamentals of ${skill} programming`,
      priority: this.calculatePriority(skill, context),
      estimatedTime: skillData?.timeToLearn || 120,
      difficulty: skillData?.difficulty || 5,
      category: "skill",
      prerequisites: skillData?.prerequisites || [],
      learningPath: this.generateLearningPath(skill),
      resources: await this.findResources(skill),
      reasoning: `${skill} is essential for your ${context.careerGoal} career path`,
    }
  }

  private async generateProjectGoal(project: string, context: UserContext): Promise<GoalSuggestion> {
    return {
      id: `project-${project}-${Date.now()}`,
      title: `Build ${project.replace("-", " ")}`,
      description: `Create a fully functional ${project.replace("-", " ")} to practice your skills`,
      priority: "medium",
      estimatedTime: 240,
      difficulty: 6,
      category: "project",
      prerequisites: this.getProjectPrerequisites(project),
      learningPath: this.generateProjectPath(project),
      resources: await this.findProjectResources(project),
      reasoning: `Building projects helps solidify your understanding and creates portfolio pieces`,
    }
  }

  private async generatePracticeGoal(area: string, context: UserContext): Promise<GoalSuggestion> {
    return {
      id: `practice-${area}-${Date.now()}`,
      title: `Practice ${area}`,
      description: `Strengthen your ${area} skills through targeted exercises`,
      priority: "high",
      estimatedTime: 60,
      difficulty: 4,
      category: "practice",
      prerequisites: [],
      learningPath: [`Review ${area} concepts`, `Complete practice exercises`, `Build mini-project`],
      resources: await this.findPracticeResources(area),
      reasoning: `You identified ${area} as a weak area that needs improvement`,
    }
  }

  private calculatePriority(skill: string, context: UserContext): "low" | "medium" | "high" {
    const careerPath = this.knowledgeBase.careerPaths[context.careerGoal as keyof typeof this.knowledgeBase.careerPaths]
    if (!careerPath) return "medium"

    if (careerPath.requiredSkills.includes(skill)) return "high"
    if (careerPath.recommendedSkills.includes(skill)) return "medium"
    return "low"
  }

  private generateLearningPath(skill: string): string[] {
    const basePath = [
      `Understand ${skill} fundamentals`,
      `Practice basic syntax and concepts`,
      `Build simple projects`,
      `Learn advanced features`,
      `Apply in real-world scenarios`,
    ]
    return basePath
  }

  private async findResources(skill: string) {
    // Simulate API call to find learning resources
    return [
      {
        type: "course" as const,
        title: `Complete ${skill} Course`,
        url: `https://example.com/${skill}-course`,
        duration: 180,
      },
      {
        type: "documentation" as const,
        title: `${skill} Official Documentation`,
        url: `https://docs.${skill}.com`,
      },
    ]
  }

  private suggestProjects(context: UserContext): string[] {
    const careerPath = this.knowledgeBase.careerPaths[context.careerGoal as keyof typeof this.knowledgeBase.careerPaths]
    return careerPath?.projects || ["portfolio", "todo-app"]
  }

  private getProjectPrerequisites(project: string): string[] {
    const projectPrereqs: Record<string, string[]> = {
      portfolio: ["html", "css", "javascript"],
      "todo-app": ["javascript", "react"],
      "e-commerce": ["react", "node.js", "database"],
    }
    return projectPrereqs[project] || []
  }

  private generateProjectPath(project: string): string[] {
    return [
      "Plan project structure",
      "Set up development environment",
      "Implement core features",
      "Add styling and UI",
      "Test and debug",
      "Deploy and share",
    ]
  }

  private async findProjectResources(project: string) {
    return [
      {
        type: "video" as const,
        title: `Build ${project} Tutorial`,
        url: `https://youtube.com/${project}-tutorial`,
        duration: 120,
      },
    ]
  }

  private async findPracticeResources(area: string) {
    return [
      {
        type: "article" as const,
        title: `${area} Practice Exercises`,
        url: `https://practice.com/${area}`,
      },
    ]
  }

  private rankSuggestions(suggestions: GoalSuggestion[], context: UserContext): GoalSuggestion[] {
    return suggestions
      .sort((a, b) => {
        // Priority ranking
        const priorityWeight = { high: 3, medium: 2, low: 1 }
        const priorityDiff = priorityWeight[b.priority] - priorityWeight[a.priority]
        if (priorityDiff !== 0) return priorityDiff

        // Time availability
        const timeFit =
          Math.abs(a.estimatedTime - context.availableTime) - Math.abs(b.estimatedTime - context.availableTime)
        if (timeFit !== 0) return timeFit

        // Difficulty preference
        const difficultyFit =
          Math.abs(a.difficulty - context.preferredDifficulty) - Math.abs(b.difficulty - context.preferredDifficulty)
        return difficultyFit
      })
      .slice(0, 10) // Return top 10 suggestions
  }
}

export const aiGoalGenerator = new AIGoalGenerator()

export function useAIGoalSuggestions() {
  const [suggestions, setSuggestions] = useState<GoalSuggestion[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSuggestions = async (userContext: UserContext) => {
    setIsGenerating(true)
    try {
      const newSuggestions = await aiGoalGenerator.generateGoals(userContext)
      setSuggestions(newSuggestions)
    } catch (error) {
      console.error("Failed to generate suggestions:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return {
    suggestions,
    isGenerating,
    generateSuggestions,
  }
}

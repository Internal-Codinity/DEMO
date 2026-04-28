// Feature 1: Adaptive Learning Paths
interface LearningPath {
  id: string
  title: string
  description: string
  nodes: LearningNode[]
  userProgress: UserProgress
  adaptiveRules: AdaptiveRule[]
}

interface LearningNode {
  id: string
  contentId: string
  contentType: "lesson" | "quiz" | "project" | "assessment"
  prerequisites: string[]
  unlockConditions: UnlockCondition[]
  difficulty: number
  estimatedTime: number
  skills: string[]
  weight: number
}

interface UnlockCondition {
  type: "score" | "completion" | "time_spent" | "skill_level"
  threshold: number
  contentId?: string
}

interface AdaptiveRule {
  trigger: "low_performance" | "high_performance" | "time_pressure" | "skill_gap"
  action: "add_remedial" | "skip_content" | "adjust_difficulty" | "recommend_practice"
  parameters: Record<string, any>
}

interface UserProgress {
  completedNodes: string[]
  scores: Record<string, number>
  timeSpent: Record<string, number>
  skillLevels: Record<string, number>
  learningVelocity: number
  preferredDifficulty: number
}

class AdaptiveLearningEngine {
  private learningPaths: Map<string, LearningPath> = new Map()
  private userProfiles: Map<string, UserProgress> = new Map()

  // Calculate next optimal learning content
  getNextContent(userId: string, pathId: string): LearningNode | null {
    const path = this.learningPaths.get(pathId)
    const userProgress = this.userProfiles.get(userId)

    if (!path || !userProgress) return null

    // Filter available nodes based on prerequisites
    const availableNodes = path.nodes.filter(
      (node) => this.checkPrerequisites(node, userProgress) && !userProgress.completedNodes.includes(node.id),
    )

    if (availableNodes.length === 0) return null

    // Apply adaptive rules
    const adaptedNodes = this.applyAdaptiveRules(availableNodes, userProgress, path.adaptiveRules)

    // Score nodes based on multiple factors
    const scoredNodes = adaptedNodes.map((node) => ({
      node,
      score: this.calculateNodeScore(node, userProgress),
    }))

    // Return highest scoring node
    scoredNodes.sort((a, b) => b.score - a.score)
    return scoredNodes[0]?.node || null
  }

  private checkPrerequisites(node: LearningNode, userProgress: UserProgress): boolean {
    return (
      node.prerequisites.every((prereqId) => userProgress.completedNodes.includes(prereqId)) &&
      node.unlockConditions.every((condition) => this.checkUnlockCondition(condition, userProgress))
    )
  }

  private checkUnlockCondition(condition: UnlockCondition, userProgress: UserProgress): boolean {
    switch (condition.type) {
      case "score":
        return condition.contentId ? (userProgress.scores[condition.contentId] || 0) >= condition.threshold : true
      case "completion":
        return condition.contentId ? userProgress.completedNodes.includes(condition.contentId) : true
      case "time_spent":
        return condition.contentId ? (userProgress.timeSpent[condition.contentId] || 0) >= condition.threshold : true
      case "skill_level":
        return Object.values(userProgress.skillLevels).some((level) => level >= condition.threshold)
      default:
        return true
    }
  }

  private calculateNodeScore(node: LearningNode, userProgress: UserProgress): number {
    let score = 0

    // Difficulty matching (prefer content slightly above current level)
    const difficultyMatch = Math.abs(node.difficulty - (userProgress.preferredDifficulty + 0.1))
    score += Math.max(0, 1 - difficultyMatch) * 30

    // Skill relevance (prefer content that builds needed skills)
    const skillRelevance =
      node.skills.reduce((acc, skill) => acc + (1 - (userProgress.skillLevels[skill] || 0)), 0) / node.skills.length
    score += skillRelevance * 25

    // Time optimization (consider user's learning velocity)
    const timeEfficiency = node.estimatedTime <= 60 / userProgress.learningVelocity ? 20 : 10
    score += timeEfficiency

    // Content weight (instructor-defined importance)
    score += node.weight * 15

    // Variety bonus (avoid repetitive content types)
    const recentContentTypes = this.getRecentContentTypes(userProgress)
    if (!recentContentTypes.includes(node.contentType)) {
      score += 10
    }

    return score
  }

  private applyAdaptiveRules(nodes: LearningNode[], userProgress: UserProgress, rules: AdaptiveRule[]): LearningNode[] {
    let adaptedNodes = [...nodes]

    for (const rule of rules) {
      if (this.shouldTriggerRule(rule, userProgress)) {
        adaptedNodes = this.executeAdaptiveAction(rule, adaptedNodes, userProgress)
      }
    }

    return adaptedNodes
  }

  private shouldTriggerRule(rule: AdaptiveRule, userProgress: UserProgress): boolean {
    switch (rule.trigger) {
      case "low_performance":
        const avgScore =
          Object.values(userProgress.scores).reduce((a, b) => a + b, 0) / Object.values(userProgress.scores).length
        return avgScore < (rule.parameters.threshold || 70)

      case "high_performance":
        const highAvgScore =
          Object.values(userProgress.scores).reduce((a, b) => a + b, 0) / Object.values(userProgress.scores).length
        return highAvgScore > (rule.parameters.threshold || 90)

      case "time_pressure":
        return userProgress.learningVelocity > (rule.parameters.velocityThreshold || 2)

      case "skill_gap":
        const targetSkill = rule.parameters.skill
        return (userProgress.skillLevels[targetSkill] || 0) < (rule.parameters.minimumLevel || 0.5)

      default:
        return false
    }
  }

  private executeAdaptiveAction(rule: AdaptiveRule, nodes: LearningNode[], userProgress: UserProgress): LearningNode[] {
    switch (rule.action) {
      case "add_remedial":
        // Add easier content for struggling learners
        return nodes.filter((node) => node.difficulty <= userProgress.preferredDifficulty)

      case "skip_content":
        // Skip easier content for advanced learners
        return nodes.filter((node) => node.difficulty >= userProgress.preferredDifficulty + 0.2)

      case "adjust_difficulty":
        // Modify difficulty scoring
        return nodes.map((node) => ({
          ...node,
          difficulty: node.difficulty * (rule.parameters.difficultyMultiplier || 1),
        }))

      case "recommend_practice":
        // Prioritize practice-oriented content
        return nodes.filter(
          (node) =>
            node.contentType === "quiz" ||
            node.contentType === "project" ||
            node.skills.some((skill) => (userProgress.skillLevels[skill] || 0) < 0.7),
        )

      default:
        return nodes
    }
  }

  private getRecentContentTypes(userProgress: UserProgress): string[] {
    // This would typically look at the last 3-5 completed items
    // For now, return empty array
    return []
  }

  // Update user progress after content completion
  updateProgress(
    userId: string,
    nodeId: string,
    score: number,
    timeSpent: number,
    skillsGained: Record<string, number>,
  ): void {
    const userProgress = this.userProfiles.get(userId) || {
      completedNodes: [],
      scores: {},
      timeSpent: {},
      skillLevels: {},
      learningVelocity: 1,
      preferredDifficulty: 0.5,
    }

    userProgress.completedNodes.push(nodeId)
    userProgress.scores[nodeId] = score
    userProgress.timeSpent[nodeId] = timeSpent

    // Update skill levels
    for (const [skill, gain] of Object.entries(skillsGained)) {
      userProgress.skillLevels[skill] = Math.min(1, (userProgress.skillLevels[skill] || 0) + gain)
    }

    // Update learning velocity (items per hour)
    const totalTime = Object.values(userProgress.timeSpent).reduce((a, b) => a + b, 0)
    const totalItems = userProgress.completedNodes.length
    userProgress.learningVelocity = totalItems / (totalTime / 60) // items per hour

    // Update preferred difficulty based on performance
    const recentScores = Object.values(userProgress.scores).slice(-5)
    const avgRecentScore = recentScores.reduce((a, b) => a + b, 0) / recentScores.length

    if (avgRecentScore > 85) {
      userProgress.preferredDifficulty = Math.min(1, userProgress.preferredDifficulty + 0.05)
    } else if (avgRecentScore < 65) {
      userProgress.preferredDifficulty = Math.max(0, userProgress.preferredDifficulty - 0.05)
    }

    this.userProfiles.set(userId, userProgress)
  }

  // Create a new learning path
  createLearningPath(pathData: Omit<LearningPath, "userProgress">): string {
    const pathId = `path_${Date.now()}`
    const path: LearningPath = {
      ...pathData,
      id: pathId,
      userProgress: {
        completedNodes: [],
        scores: {},
        timeSpent: {},
        skillLevels: {},
        learningVelocity: 1,
        preferredDifficulty: 0.5,
      },
    }

    this.learningPaths.set(pathId, path)
    return pathId
  }

  // Get learning path progress visualization data
  getPathProgress(
    userId: string,
    pathId: string,
  ): {
    totalNodes: number
    completedNodes: number
    currentNode: string | null
    estimatedTimeRemaining: number
    skillProgression: Record<string, number>
    nextRecommendations: LearningNode[]
  } | null {
    const path = this.learningPaths.get(pathId)
    const userProgress = this.userProfiles.get(userId)

    if (!path || !userProgress) return null

    const nextContent = this.getNextContent(userId, pathId)
    const remainingNodes = path.nodes.filter((node) => !userProgress.completedNodes.includes(node.id))

    const estimatedTimeRemaining = remainingNodes.reduce(
      (total, node) => total + node.estimatedTime / userProgress.learningVelocity,
      0,
    )

    // Get next 3 recommendations
    const recommendations: LearningNode[] = []
    const tempProgress = { ...userProgress }

    for (let i = 0; i < 3; i++) {
      const next = this.getNextContent(userId, pathId)
      if (next && !recommendations.find((r) => r.id === next.id)) {
        recommendations.push(next)
        tempProgress.completedNodes.push(next.id)
      } else {
        break
      }
    }

    return {
      totalNodes: path.nodes.length,
      completedNodes: userProgress.completedNodes.length,
      currentNode: nextContent?.id || null,
      estimatedTimeRemaining,
      skillProgression: userProgress.skillLevels,
      nextRecommendations: recommendations,
    }
  }
}

export const adaptiveLearningEngine = new AdaptiveLearningEngine()

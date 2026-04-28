import { Badge } from "../models/badge.model"
import { User } from "../models/user.model"
import { Course } from "../models/course.model"
import { Project } from "../models/project.model"
import { notificationService } from "./notification.service"

class BadgeService {
  async checkAndAwardBadges(userId: string, action: string, metadata?: any): Promise<void> {
    try {
      const badges = await Badge.find({ isActive: true })

      for (const badge of badges) {
        const hasEarned = await this.checkBadgeCriteria(userId, badge, action, metadata)

        if (hasEarned && !badge.recipients.some((r) => r.user.toString() === userId)) {
          await this.awardBadge(userId, badge._id.toString())
        }
      }
    } catch (error) {
      console.error("Error checking badges:", error)
    }
  }

  private async checkBadgeCriteria(userId: string, badge: any, action: string, metadata?: any): Promise<boolean> {
    const { type, value } = badge.criteria

    switch (type) {
      case "course_completion":
        if (action === "course_completed") {
          const completedCourses = await Course.countDocuments({
            "enrollments.user": userId,
            "enrollments.completed": true,
          })
          return completedCourses >= value
        }
        break

      case "project_submission":
        if (action === "project_created") {
          const projects = await Project.countDocuments({
            owner: userId,
            status: "completed",
          })
          return projects >= value
        }
        break

      case "streak":
        if (action === "daily_activity") {
          // Check user's current streak
          const user = await User.findById(userId)
          return (user?.stats?.currentStreak || 0) >= value
        }
        break

      case "community":
        if (action === "community_contribution") {
          // Check various community contributions
          const user = await User.findById(userId)
          const contributions =
            (user?.stats?.forumPosts || 0) + (user?.stats?.helpfulAnswers || 0) + (user?.stats?.mentoringSessions || 0)
          return contributions >= value
        }
        break

      default:
        return false
    }

    return false
  }

  private async awardBadge(userId: string, badgeId: string): Promise<void> {
    try {
      // Add user to badge recipients
      await Badge.findByIdAndUpdate(badgeId, {
        $push: {
          recipients: {
            user: userId,
            earnedAt: new Date(),
          },
        },
      })

      // Add badge to user's badges
      await User.findByIdAndUpdate(userId, {
        $push: { badges: badgeId },
      })

      // Get badge details for notification
      const badge = await Badge.findById(badgeId)
      if (badge) {
        await notificationService.notifyBadgeEarned(userId, badge.name, badgeId)
      }
    } catch (error) {
      console.error("Error awarding badge:", error)
    }
  }

  async getBadgeProgress(
    userId: string,
    badgeId: string,
  ): Promise<{ current: number; required: number; percentage: number }> {
    const badge = await Badge.findById(badgeId)
    if (!badge) {
      throw new Error("Badge not found")
    }

    let current = 0
    const required = badge.criteria.value

    switch (badge.criteria.type) {
      case "course_completion":
        current = await Course.countDocuments({
          "enrollments.user": userId,
          "enrollments.completed": true,
        })
        break

      case "project_submission":
        current = await Project.countDocuments({
          owner: userId,
          status: "completed",
        })
        break

      case "streak":
        const user = await User.findById(userId)
        current = user?.stats?.currentStreak || 0
        break

      case "community":
        const userStats = await User.findById(userId)
        current =
          (userStats?.stats?.forumPosts || 0) +
          (userStats?.stats?.helpfulAnswers || 0) +
          (userStats?.stats?.mentoringSessions || 0)
        break
    }

    const percentage = Math.min((current / required) * 100, 100)

    return { current, required, percentage }
  }
}

export const badgeService = new BadgeService()

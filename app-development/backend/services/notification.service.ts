import { Notification } from "../models/notification.model"
import { emailService } from "./email.service"
import { User } from "../models/user.model"

interface CreateNotificationOptions {
  recipient: string
  sender?: string
  type: "course_enrollment" | "new_message" | "badge_earned" | "project_update" | "system" | "reminder"
  title: string
  message: string
  data?: any
  priority?: "low" | "medium" | "high" | "urgent"
  category: "educational" | "social" | "system" | "promotional"
  actionUrl?: string
  sendEmail?: boolean
}

class NotificationService {
  async createNotification(options: CreateNotificationOptions): Promise<void> {
    try {
      // Create notification in database
      const notification = new Notification({
        recipient: options.recipient,
        sender: options.sender,
        type: options.type,
        title: options.title,
        message: options.message,
        data: options.data,
        priority: options.priority || "medium",
        category: options.category,
        actionUrl: options.actionUrl,
      })

      await notification.save()

      // Send email if requested and user has email notifications enabled
      if (options.sendEmail) {
        const user = await User.findById(options.recipient)
        if (user && user.preferences?.emailNotifications) {
          await emailService.sendEmail({
            to: user.email,
            subject: options.title,
            html: `
              <h2>${options.title}</h2>
              <p>${options.message}</p>
              ${options.actionUrl ? `<a href="${options.actionUrl}">View Details</a>` : ""}
            `,
          })
        }
      }

      // TODO: Send real-time notification via WebSocket
      // this.sendRealTimeNotification(options.recipient, notification)
    } catch (error) {
      console.error("Failed to create notification:", error)
      throw error
    }
  }

  async markAsRead(notificationId: string, userId: string): Promise<void> {
    await Notification.findOneAndUpdate(
      { _id: notificationId, recipient: userId },
      { isRead: true, readAt: new Date() },
    )
  }

  async markAllAsRead(userId: string): Promise<void> {
    await Notification.updateMany({ recipient: userId, isRead: false }, { isRead: true, readAt: new Date() })
  }

  async getUnreadCount(userId: string): Promise<number> {
    return await Notification.countDocuments({
      recipient: userId,
      isRead: false,
    })
  }

  async deleteExpiredNotifications(): Promise<void> {
    await Notification.deleteMany({
      expiresAt: { $lt: new Date() },
    })
  }

  // Specific notification creators
  async notifyCourseEnrollment(studentId: string, courseName: string, courseId: string): Promise<void> {
    await this.createNotification({
      recipient: studentId,
      type: "course_enrollment",
      title: "Course Enrollment Successful",
      message: `You have successfully enrolled in "${courseName}".`,
      category: "educational",
      actionUrl: `/courses/${courseId}`,
      sendEmail: true,
    })
  }

  async notifyBadgeEarned(userId: string, badgeName: string, badgeId: string): Promise<void> {
    await this.createNotification({
      recipient: userId,
      type: "badge_earned",
      title: "New Badge Earned!",
      message: `Congratulations! You've earned the "${badgeName}" badge.`,
      category: "educational",
      priority: "high",
      actionUrl: `/profile/badges`,
      sendEmail: true,
    })
  }

  async notifyNewMessage(recipientId: string, senderId: string, senderName: string): Promise<void> {
    await this.createNotification({
      recipient: recipientId,
      sender: senderId,
      type: "new_message",
      title: "New Message",
      message: `You have a new message from ${senderName}.`,
      category: "social",
      actionUrl: `/messages`,
      sendEmail: false, // Usually too frequent for email
    })
  }

  async notifyProjectUpdate(userId: string, projectName: string, projectId: string, updateType: string): Promise<void> {
    await this.createNotification({
      recipient: userId,
      type: "project_update",
      title: "Project Update",
      message: `"${projectName}" has been ${updateType}.`,
      category: "educational",
      actionUrl: `/projects/${projectId}`,
      sendEmail: false,
    })
  }
}

export const notificationService = new NotificationService()

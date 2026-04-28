import type { Request, Response } from "express"
import { Notification } from "../models/notification.model"

export class NotificationController {
  static async createNotification(req: Request, res: Response) {
    try {
      const notification = new Notification(req.body)
      await notification.save()

      res.status(201).json({
        message: "Notification created successfully",
        notification,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getUserNotifications(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, isRead, type, priority } = req.query

      const filter: any = { recipient: req.user.userId }

      if (isRead !== undefined) filter.isRead = isRead === "true"
      if (type) filter.type = type
      if (priority) filter.priority = priority

      const notifications = await Notification.find(filter)
        .populate("sender", "name avatar")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Notification.countDocuments(filter)
      const unreadCount = await Notification.countDocuments({ recipient: req.user.userId, isRead: false })

      res.json({
        notifications,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
        unreadCount,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async markAsRead(req: Request, res: Response) {
    try {
      const notification = await Notification.findById(req.params.id)

      if (!notification) {
        return res.status(404).json({ message: "Notification not found" })
      }

      if (notification.recipient.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this notification" })
      }

      notification.isRead = true
      notification.readAt = new Date()
      await notification.save()

      res.json({
        message: "Notification marked as read",
        notification,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async markAllAsRead(req: Request, res: Response) {
    try {
      await Notification.updateMany({ recipient: req.user.userId, isRead: false }, { isRead: true, readAt: new Date() })

      res.json({ message: "All notifications marked as read" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteNotification(req: Request, res: Response) {
    try {
      const notification = await Notification.findById(req.params.id)

      if (!notification) {
        return res.status(404).json({ message: "Notification not found" })
      }

      if (notification.recipient.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this notification" })
      }

      await Notification.findByIdAndDelete(req.params.id)

      res.json({ message: "Notification deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getUnreadCount(req: Request, res: Response) {
    try {
      const unreadCount = await Notification.countDocuments({ recipient: req.user.userId, isRead: false })

      res.json({ unreadCount })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

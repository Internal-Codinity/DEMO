import type { Request, Response } from "express"
import { Badge } from "../models/badge.model"
import { User } from "../models/user.model"

export class BadgeController {
  static async createBadge(req: Request, res: Response) {
    try {
      const badgeData = {
        ...req.body,
        createdBy: req.user.userId,
      }

      const badge = new Badge(badgeData)
      await badge.save()

      res.status(201).json({
        message: "Badge created successfully",
        badge,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllBadges(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, rarity, search } = req.query

      const filter: any = { isActive: true }

      if (category) filter.category = category
      if (rarity) filter.rarity = rarity
      if (search) {
        filter.$or = [{ name: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }

      const badges = await Badge.find(filter)
        .populate("createdBy", "name avatar")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Badge.countDocuments(filter)

      res.json({
        badges,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getBadgeById(req: Request, res: Response) {
    try {
      const badge = await Badge.findById(req.params.id)
        .populate("createdBy", "name avatar")
        .populate("recipients.user", "name avatar")

      if (!badge) {
        return res.status(404).json({ message: "Badge not found" })
      }

      res.json({ badge })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateBadge(req: Request, res: Response) {
    try {
      const badge = await Badge.findById(req.params.id)

      if (!badge) {
        return res.status(404).json({ message: "Badge not found" })
      }

      // Check if user created the badge or is admin
      if (badge.createdBy.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this badge" })
      }

      const updatedBadge = await Badge.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Badge updated successfully",
        badge: updatedBadge,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteBadge(req: Request, res: Response) {
    try {
      const badge = await Badge.findById(req.params.id)

      if (!badge) {
        return res.status(404).json({ message: "Badge not found" })
      }

      if (badge.createdBy.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this badge" })
      }

      await Badge.findByIdAndDelete(req.params.id)

      res.json({ message: "Badge deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async awardBadge(req: Request, res: Response) {
    try {
      const { userId } = req.body
      const badge = await Badge.findById(req.params.id)

      if (!badge) {
        return res.status(404).json({ message: "Badge not found" })
      }

      // Check if user already has this badge
      const existingRecipient = badge.recipients.find((recipient) => recipient.user.toString() === userId)

      if (existingRecipient) {
        return res.status(400).json({ message: "User already has this badge" })
      }

      // Add user to badge recipients
      badge.recipients.push({
        user: userId,
        earnedAt: new Date(),
      })

      await badge.save()

      // Add badge to user's badges
      await User.findByIdAndUpdate(userId, { $push: { badges: badge._id } })

      res.json({
        message: "Badge awarded successfully",
        badge,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getUserBadges(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.userId).populate("badges")

      if (!user) {
        return res.status(404).json({ message: "User not found" })
      }

      res.json({ badges: user.badges })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

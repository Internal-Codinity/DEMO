import type { Request, Response } from "express"
import { Conversation } from "../models/conversation.model"

export class ConversationController {
  static async createConversation(req: Request, res: Response) {
    try {
      const { participants, type, title, description } = req.body

      // Add current user to participants if not already included
      if (!participants.includes(req.user.userId)) {
        participants.push(req.user.userId)
      }

      const conversation = new Conversation({
        participants,
        type,
        title,
        description,
        createdBy: req.user.userId,
        admins: [req.user.userId],
      })

      await conversation.save()
      await conversation.populate("participants", "name avatar")

      res.status(201).json({
        message: "Conversation created successfully",
        conversation,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getUserConversations(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, type } = req.query

      const filter: any = { participants: req.user.userId, isActive: true }

      if (type) filter.type = type

      const conversations = await Conversation.find(filter)
        .populate("participants", "name avatar")
        .populate("lastMessage")
        .sort({ lastMessageAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Conversation.countDocuments(filter)

      res.json({
        conversations,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getConversationById(req: Request, res: Response) {
    try {
      const conversation = await Conversation.findById(req.params.id)
        .populate("participants", "name avatar")
        .populate("admins", "name avatar")
        .populate("createdBy", "name avatar")

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      if (!conversation.participants.some((p) => p._id.toString() === req.user.userId)) {
        return res.status(403).json({ message: "Not authorized to view this conversation" })
      }

      res.json({ conversation })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateConversation(req: Request, res: Response) {
    try {
      const conversation = await Conversation.findById(req.params.id)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      // Check if user is admin
      if (!conversation.admins.includes(req.user.userId)) {
        return res.status(403).json({ message: "Not authorized to update this conversation" })
      }

      const updatedConversation = await Conversation.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      }).populate("participants", "name avatar")

      res.json({
        message: "Conversation updated successfully",
        conversation: updatedConversation,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addParticipant(req: Request, res: Response) {
    try {
      const { userId } = req.body
      const conversation = await Conversation.findById(req.params.id)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      // Check permissions
      if (!conversation.settings.allowInvites && !conversation.admins.includes(req.user.userId)) {
        return res.status(403).json({ message: "Not authorized to add participants" })
      }

      if (conversation.participants.includes(userId)) {
        return res.status(400).json({ message: "User is already a participant" })
      }

      conversation.participants.push(userId)
      await conversation.save()

      res.json({
        message: "Participant added successfully",
        conversation,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async removeParticipant(req: Request, res: Response) {
    try {
      const { userId } = req.params
      const conversation = await Conversation.findById(req.params.id)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      // Check if user is admin or removing themselves
      if (!conversation.admins.includes(req.user.userId) && req.user.userId !== userId) {
        return res.status(403).json({ message: "Not authorized to remove participants" })
      }

      conversation.participants = conversation.participants.filter((p) => p.toString() !== userId)

      // Remove from admins if they were admin
      conversation.admins = conversation.admins.filter((a) => a.toString() !== userId)

      await conversation.save()

      res.json({
        message: "Participant removed successfully",
        conversation,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async leaveConversation(req: Request, res: Response) {
    try {
      const conversation = await Conversation.findById(req.params.id)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      if (!conversation.participants.includes(req.user.userId)) {
        return res.status(400).json({ message: "Not a participant in this conversation" })
      }

      conversation.participants = conversation.participants.filter((p) => p.toString() !== req.user.userId)
      conversation.admins = conversation.admins.filter((a) => a.toString() !== req.user.userId)

      await conversation.save()

      res.json({ message: "Left conversation successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

import type { Request, Response } from "express"
import { Message } from "../models/message.model"
import { Conversation } from "../models/conversation.model"

export class MessageController {
  static async sendMessage(req: Request, res: Response) {
    try {
      const { conversationId, content, type = "text", attachments, replyTo } = req.body

      const conversation = await Conversation.findById(conversationId)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      // Check if user is participant
      if (!conversation.participants.includes(req.user.userId)) {
        return res.status(403).json({ message: "Not authorized to send messages in this conversation" })
      }

      const message = new Message({
        conversation: conversationId,
        sender: req.user.userId,
        content,
        type,
        attachments,
        replyTo,
      })

      await message.save()

      // Update conversation last message
      conversation.lastMessage = message._id
      conversation.lastMessageAt = new Date()
      await conversation.save()

      await message.populate("sender", "name avatar")

      res.status(201).json({
        message: "Message sent successfully",
        message,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getConversationMessages(req: Request, res: Response) {
    try {
      const { conversationId } = req.params
      const { page = 1, limit = 50 } = req.query

      const conversation = await Conversation.findById(conversationId)

      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" })
      }

      if (!conversation.participants.includes(req.user.userId)) {
        return res.status(403).json({ message: "Not authorized to view this conversation" })
      }

      const messages = await Message.find({ conversation: conversationId, deletedAt: null })
        .populate("sender", "name avatar")
        .populate("replyTo", "content sender")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Message.countDocuments({ conversation: conversationId, deletedAt: null })

      res.json({
        messages: messages.reverse(),
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async editMessage(req: Request, res: Response) {
    try {
      const { content } = req.body
      const message = await Message.findById(req.params.id)

      if (!message) {
        return res.status(404).json({ message: "Message not found" })
      }

      if (message.sender.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to edit this message" })
      }

      message.content = content
      message.editedAt = new Date()
      await message.save()

      res.json({
        message: "Message edited successfully",
        message,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteMessage(req: Request, res: Response) {
    try {
      const message = await Message.findById(req.params.id)

      if (!message) {
        return res.status(404).json({ message: "Message not found" })
      }

      if (message.sender.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this message" })
      }

      message.deletedAt = new Date()
      await message.save()

      res.json({ message: "Message deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addReaction(req: Request, res: Response) {
    try {
      const { emoji } = req.body
      const message = await Message.findById(req.params.id)

      if (!message) {
        return res.status(404).json({ message: "Message not found" })
      }

      // Check if user already reacted with this emoji
      const existingReaction = message.reactions.find(
        (reaction) => reaction.user.toString() === req.user.userId && reaction.emoji === emoji,
      )

      if (existingReaction) {
        // Remove reaction
        message.reactions = message.reactions.filter(
          (reaction) => !(reaction.user.toString() === req.user.userId && reaction.emoji === emoji),
        )
      } else {
        // Add reaction
        message.reactions.push({
          user: req.user.userId,
          emoji,
          createdAt: new Date(),
        })
      }

      await message.save()

      res.json({
        message: existingReaction ? "Reaction removed" : "Reaction added",
        message,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async markAsRead(req: Request, res: Response) {
    try {
      const { conversationId } = req.params

      await Message.updateMany(
        { conversation: conversationId, "readBy.user": { $ne: req.user.userId } },
        { $push: { readBy: { user: req.user.userId, readAt: new Date() } } },
      )

      res.json({ message: "Messages marked as read" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

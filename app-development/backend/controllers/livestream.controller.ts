import type { Request, Response } from "express"
import { Livestream } from "../models/livestream.model"

export class LivestreamController {
  static async createLivestream(req: Request, res: Response) {
    try {
      const livestreamData = {
        ...req.body,
        streamer: req.user.userId,
      }

      const livestream = new Livestream(livestreamData)
      await livestream.save()

      res.status(201).json({
        message: "Livestream created successfully",
        livestream,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllLivestreams(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, status, category, search } = req.query

      const filter: any = {}

      if (status) filter.status = status
      if (category) filter.category = category
      if (search) {
        filter.$or = [{ title: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }

      const livestreams = await Livestream.find(filter)
        .populate("streamer", "name avatar")
        .sort({ scheduledFor: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Livestream.countDocuments(filter)

      res.json({
        livestreams,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getLivestreamById(req: Request, res: Response) {
    try {
      const livestream = await Livestream.findById(req.params.id)
        .populate("streamer", "name avatar bio")
        .populate("moderators", "name avatar")
        .populate("chat.user", "name avatar")

      if (!livestream) {
        return res.status(404).json({ message: "Livestream not found" })
      }

      res.json({ livestream })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateLivestream(req: Request, res: Response) {
    try {
      const livestream = await Livestream.findById(req.params.id)

      if (!livestream) {
        return res.status(404).json({ message: "Livestream not found" })
      }

      // Check if user is the streamer
      if (livestream.streamer.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this livestream" })
      }

      const updatedLivestream = await Livestream.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Livestream updated successfully",
        livestream: updatedLivestream,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async startLivestream(req: Request, res: Response) {
    try {
      const livestream = await Livestream.findById(req.params.id)

      if (!livestream) {
        return res.status(404).json({ message: "Livestream not found" })
      }

      // Check if user is the streamer
      if (livestream.streamer.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to start this livestream" })
      }

      livestream.status = "live"
      livestream.startedAt = new Date()
      await livestream.save()

      res.json({
        message: "Livestream started successfully",
        livestream,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async endLivestream(req: Request, res: Response) {
    try {
      const livestream = await Livestream.findById(req.params.id)

      if (!livestream) {
        return res.status(404).json({ message: "Livestream not found" })
      }

      // Check if user is the streamer
      if (livestream.streamer.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to end this livestream" })
      }

      livestream.status = "ended"
      livestream.endedAt = new Date()
      await livestream.save()

      res.json({
        message: "Livestream ended successfully",
        livestream,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addChatMessage(req: Request, res: Response) {
    try {
      const { message } = req.body
      const livestream = await Livestream.findById(req.params.id)

      if (!livestream) {
        return res.status(404).json({ message: "Livestream not found" })
      }

      if (!livestream.chatEnabled) {
        return res.status(400).json({ message: "Chat is disabled for this livestream" })
      }

      const chatMessage = {
        user: req.user.userId,
        message,
        timestamp: new Date(),
        type: "message",
      }

      livestream.chat.push(chatMessage)
      livestream.analytics.chatMessages += 1
      await livestream.save()

      res.json({
        message: "Chat message added successfully",
        chatMessage,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

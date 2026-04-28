import type { Request, Response } from "express"
import { TeachLog } from "../models/teach-log.model"

export class TeachLogController {
  static async createTeachLog(req: Request, res: Response) {
    try {
      const teachLogData = {
        ...req.body,
        teacher: req.user.userId,
      }

      const teachLog = new TeachLog(teachLogData)
      await teachLog.save()

      res.status(201).json({
        message: "Teach log created successfully",
        teachLog,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllTeachLogs(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, teacher, search, sortBy = "createdAt" } = req.query

      const filter: any = { visibility: { $in: ["public"] } }

      if (category) filter.category = category
      if (teacher) filter.teacher = teacher
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { tags: { $in: [new RegExp(search as string, "i")] } },
        ]
      }

      const sort: any = {}
      if (sortBy === "popular") {
        sort["engagement.totalLikes"] = -1
      } else if (sortBy === "views") {
        sort.views = -1
      } else {
        sort[sortBy as string] = -1
      }

      const teachLogs = await TeachLog.find(filter)
        .populate("teacher", "name avatar")
        .populate("comments.user", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await TeachLog.countDocuments(filter)

      res.json({
        teachLogs,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getTeachLogById(req: Request, res: Response) {
    try {
      const teachLog = await TeachLog.findById(req.params.id)
        .populate("teacher", "name avatar bio")
        .populate("comments.user", "name avatar")
        .populate("comments.replies.user", "name avatar")

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      // Increment view count
      teachLog.views += 1
      teachLog.engagement.totalViews += 1
      await teachLog.save()

      res.json({ teachLog })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateTeachLog(req: Request, res: Response) {
    try {
      const teachLog = await TeachLog.findById(req.params.id)

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      if (teachLog.teacher.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this teach log" })
      }

      const updatedTeachLog = await TeachLog.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Teach log updated successfully",
        teachLog: updatedTeachLog,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteTeachLog(req: Request, res: Response) {
    try {
      const teachLog = await TeachLog.findById(req.params.id)

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      if (teachLog.teacher.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this teach log" })
      }

      await TeachLog.findByIdAndDelete(req.params.id)

      res.json({ message: "Teach log deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async likeTeachLog(req: Request, res: Response) {
    try {
      const teachLog = await TeachLog.findById(req.params.id)

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      const userIndex = teachLog.likes.indexOf(req.user.userId)

      if (userIndex > -1) {
        teachLog.likes.splice(userIndex, 1)
        teachLog.engagement.totalLikes -= 1
      } else {
        teachLog.likes.push(req.user.userId)
        teachLog.engagement.totalLikes += 1
      }

      await teachLog.save()

      res.json({
        message: userIndex > -1 ? "Teach log unliked" : "Teach log liked",
        likes: teachLog.likes.length,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addComment(req: Request, res: Response) {
    try {
      const { content } = req.body
      const teachLog = await TeachLog.findById(req.params.id)

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      const comment = {
        user: req.user.userId,
        content,
        createdAt: new Date(),
        likes: [],
        replies: [],
      }

      teachLog.comments.push(comment)
      teachLog.engagement.totalComments += 1
      await teachLog.save()

      res.json({
        message: "Comment added successfully",
        comment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async shareTeachLog(req: Request, res: Response) {
    try {
      const { platform } = req.body
      const teachLog = await TeachLog.findById(req.params.id)

      if (!teachLog) {
        return res.status(404).json({ message: "Teach log not found" })
      }

      teachLog.shares.push({
        user: req.user.userId,
        platform,
        sharedAt: new Date(),
      })

      teachLog.engagement.totalShares += 1
      await teachLog.save()

      res.json({
        message: "Teach log shared successfully",
        shares: teachLog.shares.length,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getTeacherLogs(req: Request, res: Response) {
    try {
      const { teacherId } = req.params
      const { page = 1, limit = 10 } = req.query

      const teachLogs = await TeachLog.find({ teacher: teacherId, visibility: { $in: ["public"] } })
        .populate("teacher", "name avatar")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await TeachLog.countDocuments({ teacher: teacherId, visibility: { $in: ["public"] } })

      res.json({
        teachLogs,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

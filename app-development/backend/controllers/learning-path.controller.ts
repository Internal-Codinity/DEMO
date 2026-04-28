import type { Request, Response } from "express"
import { LearningPath } from "../models/learning-path.model"

export class LearningPathController {
  static async createLearningPath(req: Request, res: Response) {
    try {
      const learningPathData = {
        ...req.body,
        creator: req.user.userId,
      }

      const learningPath = new LearningPath(learningPathData)
      await learningPath.save()

      res.status(201).json({
        message: "Learning path created successfully",
        learningPath,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllLearningPaths(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, difficulty, search, sortBy = "createdAt" } = req.query

      const filter: any = { isPublic: true }

      if (category) filter.category = category
      if (difficulty) filter.difficulty = difficulty
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { tags: { $in: [new RegExp(search as string, "i")] } },
        ]
      }

      const sort: any = {}
      if (sortBy === "popular") {
        sort.enrolledUsers = -1
      } else if (sortBy === "rating") {
        sort.rating = -1
      } else {
        sort[sortBy as string] = -1
      }

      const learningPaths = await LearningPath.find(filter)
        .populate("creator", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await LearningPath.countDocuments(filter)

      res.json({
        learningPaths,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getLearningPathById(req: Request, res: Response) {
    try {
      const learningPath = await LearningPath.findById(req.params.id)
        .populate("creator", "name avatar bio")
        .populate("enrolledUsers.user", "name avatar")

      if (!learningPath) {
        return res.status(404).json({ message: "Learning path not found" })
      }

      res.json({ learningPath })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateLearningPath(req: Request, res: Response) {
    try {
      const learningPath = await LearningPath.findById(req.params.id)

      if (!learningPath) {
        return res.status(404).json({ message: "Learning path not found" })
      }

      if (learningPath.creator.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this learning path" })
      }

      const updatedLearningPath = await LearningPath.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Learning path updated successfully",
        learningPath: updatedLearningPath,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteLearningPath(req: Request, res: Response) {
    try {
      const learningPath = await LearningPath.findById(req.params.id)

      if (!learningPath) {
        return res.status(404).json({ message: "Learning path not found" })
      }

      if (learningPath.creator.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this learning path" })
      }

      await LearningPath.findByIdAndDelete(req.params.id)

      res.json({ message: "Learning path deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async enrollInLearningPath(req: Request, res: Response) {
    try {
      const learningPath = await LearningPath.findById(req.params.id)

      if (!learningPath) {
        return res.status(404).json({ message: "Learning path not found" })
      }

      // Check if already enrolled
      const existingEnrollment = learningPath.enrolledUsers.find(
        (enrollment) => enrollment.user.toString() === req.user.userId,
      )

      if (existingEnrollment) {
        return res.status(400).json({ message: "Already enrolled in this learning path" })
      }

      learningPath.enrolledUsers.push({
        user: req.user.userId,
        enrolledAt: new Date(),
        progress: 0,
        completedSteps: [],
        lastAccessedAt: new Date(),
      })

      await learningPath.save()

      res.json({ message: "Successfully enrolled in learning path" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateProgress(req: Request, res: Response) {
    try {
      const { stepId, completed } = req.body
      const learningPath = await LearningPath.findById(req.params.id)

      if (!learningPath) {
        return res.status(404).json({ message: "Learning path not found" })
      }

      const enrollment = learningPath.enrolledUsers.find((enrollment) => enrollment.user.toString() === req.user.userId)

      if (!enrollment) {
        return res.status(400).json({ message: "Not enrolled in this learning path" })
      }

      if (completed && !enrollment.completedSteps.includes(stepId)) {
        enrollment.completedSteps.push(stepId)
      } else if (!completed && enrollment.completedSteps.includes(stepId)) {
        enrollment.completedSteps = enrollment.completedSteps.filter((id) => id !== stepId)
      }

      // Calculate progress
      enrollment.progress = (enrollment.completedSteps.length / learningPath.steps.length) * 100
      enrollment.lastAccessedAt = new Date()

      await learningPath.save()

      res.json({
        message: "Progress updated successfully",
        progress: enrollment.progress,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

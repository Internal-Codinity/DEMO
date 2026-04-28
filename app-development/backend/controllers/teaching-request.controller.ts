import type { Request, Response } from "express"
import { TeachingRequest } from "../models/teaching-request.model"

export class TeachingRequestController {
  static async createTeachingRequest(req: Request, res: Response) {
    try {
      const requestData = {
        ...req.body,
        student: req.user.userId,
      }

      const teachingRequest = new TeachingRequest(requestData)
      await teachingRequest.save()

      res.status(201).json({
        message: "Teaching request created successfully",
        teachingRequest,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllTeachingRequests(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, type, status, urgency, search, minBudget, maxBudget } = req.query

      const filter: any = { isPublic: true }

      if (type) filter.type = type
      if (status) filter.status = status
      if (urgency) filter.urgency = urgency
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { topics: { $in: [new RegExp(search as string, "i")] } },
        ]
      }
      if (minBudget || maxBudget) {
        filter["budget.min"] = {}
        if (minBudget) filter["budget.min"].$gte = Number(minBudget)
        if (maxBudget) filter["budget.max"].$lte = Number(maxBudget)
      }

      const teachingRequests = await TeachingRequest.find(filter)
        .populate("student", "name avatar")
        .populate("applications.teacher", "name avatar")
        .populate("selectedTeacher", "name avatar")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await TeachingRequest.countDocuments(filter)

      res.json({
        teachingRequests,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getTeachingRequestById(req: Request, res: Response) {
    try {
      const teachingRequest = await TeachingRequest.findById(req.params.id)
        .populate("student", "name avatar bio")
        .populate("applications.teacher", "name avatar bio")
        .populate("selectedTeacher", "name avatar bio")

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      res.json({ teachingRequest })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateTeachingRequest(req: Request, res: Response) {
    try {
      const teachingRequest = await TeachingRequest.findById(req.params.id)

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      if (teachingRequest.student.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this request" })
      }

      const updatedRequest = await TeachingRequest.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Teaching request updated successfully",
        teachingRequest: updatedRequest,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteTeachingRequest(req: Request, res: Response) {
    try {
      const teachingRequest = await TeachingRequest.findById(req.params.id)

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      if (teachingRequest.student.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this request" })
      }

      await TeachingRequest.findByIdAndDelete(req.params.id)

      res.json({ message: "Teaching request deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async applyToTeachingRequest(req: Request, res: Response) {
    try {
      const { message, proposedRate, availability } = req.body
      const teachingRequest = await TeachingRequest.findById(req.params.id)

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      if (teachingRequest.status !== "open") {
        return res.status(400).json({ message: "This request is no longer accepting applications" })
      }

      // Check if already applied
      const existingApplication = teachingRequest.applications.find((app) => app.teacher.toString() === req.user.userId)

      if (existingApplication) {
        return res.status(400).json({ message: "Already applied to this request" })
      }

      teachingRequest.applications.push({
        teacher: req.user.userId,
        message,
        proposedRate,
        availability,
        appliedAt: new Date(),
        status: "pending",
      })

      await teachingRequest.save()

      res.json({
        message: "Application submitted successfully",
        teachingRequest,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async acceptApplication(req: Request, res: Response) {
    try {
      const { applicationId } = req.body
      const teachingRequest = await TeachingRequest.findById(req.params.id)

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      if (teachingRequest.student.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to accept applications" })
      }

      const application = teachingRequest.applications.id(applicationId)

      if (!application) {
        return res.status(404).json({ message: "Application not found" })
      }

      // Update application status
      application.status = "accepted"
      teachingRequest.selectedTeacher = application.teacher
      teachingRequest.status = "matched"

      // Reject other applications
      teachingRequest.applications.forEach((app) => {
        if (app._id.toString() !== applicationId) {
          app.status = "rejected"
        }
      })

      await teachingRequest.save()

      res.json({
        message: "Application accepted successfully",
        teachingRequest,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addFeedback(req: Request, res: Response) {
    try {
      const { rating, comment, wouldRecommend } = req.body
      const teachingRequest = await TeachingRequest.findById(req.params.id)

      if (!teachingRequest) {
        return res.status(404).json({ message: "Teaching request not found" })
      }

      if (teachingRequest.student.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Only the student can provide feedback" })
      }

      if (teachingRequest.status !== "completed") {
        return res.status(400).json({ message: "Can only provide feedback for completed sessions" })
      }

      teachingRequest.feedback = {
        rating,
        comment,
        wouldRecommend,
      }

      await teachingRequest.save()

      res.json({
        message: "Feedback added successfully",
        teachingRequest,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

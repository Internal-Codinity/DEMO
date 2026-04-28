import type { Request, Response } from "express"
import { TechStack } from "../models/tech-stack.model"

export class TechStackController {
  static async createTechStack(req: Request, res: Response) {
    try {
      const techStack = new TechStack(req.body)
      await techStack.save()

      res.status(201).json({
        message: "Tech stack created successfully",
        techStack,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllTechStacks(req: Request, res: Response) {
    try {
      const { page = 1, limit = 50, category, difficulty, search, sortBy = "popularity" } = req.query

      const filter: any = { isActive: true }

      if (category) filter.category = category
      if (difficulty) filter.difficulty = difficulty
      if (search) {
        filter.$or = [{ name: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }

      const sort: any = {}
      if (sortBy === "popularity") {
        sort.popularity = -1
      } else if (sortBy === "name") {
        sort.name = 1
      } else if (sortBy === "demand") {
        sort.jobMarketDemand = -1
      } else {
        sort[sortBy as string] = -1
      }

      const techStacks = await TechStack.find(filter)
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await TechStack.countDocuments(filter)

      res.json({
        techStacks,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getTechStackById(req: Request, res: Response) {
    try {
      const techStack = await TechStack.findById(req.params.id)

      if (!techStack) {
        return res.status(404).json({ message: "Tech stack not found" })
      }

      res.json({ techStack })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateTechStack(req: Request, res: Response) {
    try {
      const updatedTechStack = await TechStack.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      if (!updatedTechStack) {
        return res.status(404).json({ message: "Tech stack not found" })
      }

      res.json({
        message: "Tech stack updated successfully",
        techStack: updatedTechStack,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteTechStack(req: Request, res: Response) {
    try {
      const techStack = await TechStack.findByIdAndDelete(req.params.id)

      if (!techStack) {
        return res.status(404).json({ message: "Tech stack not found" })
      }

      res.json({ message: "Tech stack deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getTechStacksByCategory(req: Request, res: Response) {
    try {
      const { category } = req.params

      const techStacks = await TechStack.find({ category, isActive: true }).sort({ popularity: -1 })

      res.json({ techStacks })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getPopularTechStacks(req: Request, res: Response) {
    try {
      const { limit = 10 } = req.query

      const techStacks = await TechStack.find({ isActive: true }).sort({ popularity: -1 }).limit(Number(limit))

      res.json({ techStacks })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

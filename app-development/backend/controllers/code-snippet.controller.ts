import type { Request, Response } from "express"
import { CodeSnippet } from "../models/code-snippet.model"

export class CodeSnippetController {
  static async createSnippet(req: Request, res: Response) {
    try {
      const snippetData = {
        ...req.body,
        author: req.user.userId,
      }

      const snippet = new CodeSnippet(snippetData)
      await snippet.save()

      res.status(201).json({
        message: "Code snippet created successfully",
        snippet,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllSnippets(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, language, category, difficulty, search, sortBy = "createdAt" } = req.query

      const filter: any = { isPublic: true }

      if (language) filter.language = language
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
        sort.likes = -1
      } else if (sortBy === "views") {
        sort.views = -1
      } else {
        sort[sortBy as string] = -1
      }

      const snippets = await CodeSnippet.find(filter)
        .populate("author", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await CodeSnippet.countDocuments(filter)

      res.json({
        snippets,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getSnippetById(req: Request, res: Response) {
    try {
      const snippet = await CodeSnippet.findById(req.params.id)
        .populate("author", "name avatar bio")
        .populate("comments.user", "name avatar")
        .populate("forks.user", "name avatar")

      if (!snippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      // Increment view count
      snippet.views += 1
      await snippet.save()

      res.json({ snippet })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateSnippet(req: Request, res: Response) {
    try {
      const snippet = await CodeSnippet.findById(req.params.id)

      if (!snippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      // Check if user is the author
      if (snippet.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this snippet" })
      }

      // Save to history before updating
      snippet.history.push({
        version: snippet.version,
        code: snippet.code,
        changes: req.body.changes || "Updated",
        updatedAt: new Date(),
      })

      snippet.version += 1

      const updatedSnippet = await CodeSnippet.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Code snippet updated successfully",
        snippet: updatedSnippet,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteSnippet(req: Request, res: Response) {
    try {
      const snippet = await CodeSnippet.findById(req.params.id)

      if (!snippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      // Check if user is the author
      if (snippet.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this snippet" })
      }

      await CodeSnippet.findByIdAndDelete(req.params.id)

      res.json({ message: "Code snippet deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async likeSnippet(req: Request, res: Response) {
    try {
      const snippet = await CodeSnippet.findById(req.params.id)

      if (!snippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      const userIndex = snippet.likes.indexOf(req.user.userId)

      if (userIndex > -1) {
        // Unlike
        snippet.likes.splice(userIndex, 1)
      } else {
        // Like
        snippet.likes.push(req.user.userId)
      }

      await snippet.save()

      res.json({
        message: userIndex > -1 ? "Snippet unliked" : "Snippet liked",
        likes: snippet.likes.length,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async forkSnippet(req: Request, res: Response) {
    try {
      const originalSnippet = await CodeSnippet.findById(req.params.id)

      if (!originalSnippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      // Create a new snippet based on the original
      const forkedSnippet = new CodeSnippet({
        title: `${originalSnippet.title} (Fork)`,
        description: originalSnippet.description,
        author: req.user.userId,
        code: originalSnippet.code,
        language: originalSnippet.language,
        tags: originalSnippet.tags,
        category: originalSnippet.category,
        difficulty: originalSnippet.difficulty,
        isPublic: true,
      })

      await forkedSnippet.save()

      // Add fork record to original snippet
      originalSnippet.forks.push({
        user: req.user.userId,
        forkedAt: new Date(),
        changes: "Forked",
      })

      await originalSnippet.save()

      res.status(201).json({
        message: "Snippet forked successfully",
        snippet: forkedSnippet,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addComment(req: Request, res: Response) {
    try {
      const { content } = req.body
      const snippet = await CodeSnippet.findById(req.params.id)

      if (!snippet) {
        return res.status(404).json({ message: "Code snippet not found" })
      }

      const comment = {
        user: req.user.userId,
        content,
        createdAt: new Date(),
        likes: [],
      }

      snippet.comments.push(comment)
      await snippet.save()

      res.json({
        message: "Comment added successfully",
        comment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

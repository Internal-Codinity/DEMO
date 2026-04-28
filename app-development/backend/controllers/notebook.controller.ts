import type { Request, Response } from "express"
import { Notebook } from "../models/notebook.model"

export class NotebookController {
  static async createNotebook(req: Request, res: Response) {
    try {
      const notebookData = {
        ...req.body,
        author: req.user.userId,
      }

      const notebook = new Notebook(notebookData)
      await notebook.save()

      res.status(201).json({
        message: "Notebook created successfully",
        notebook,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllNotebooks(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, search, sortBy = "createdAt" } = req.query

      const filter: any = { isPublic: true }

      if (category) filter.category = category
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

      const notebooks = await Notebook.find(filter)
        .populate("author", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Notebook.countDocuments(filter)

      res.json({
        notebooks,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getNotebookById(req: Request, res: Response) {
    try {
      const notebook = await Notebook.findById(req.params.id)
        .populate("author", "name avatar bio")
        .populate("collaborators.user", "name avatar")
        .populate("comments.user", "name avatar")
        .populate("comments.replies.user", "name avatar")

      if (!notebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      // Increment view count
      notebook.views += 1
      await notebook.save()

      res.json({ notebook })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateNotebook(req: Request, res: Response) {
    try {
      const notebook = await Notebook.findById(req.params.id)

      if (!notebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      // Check if user is author or has editor role
      const isAuthor = notebook.author.toString() === req.user.userId
      const hasEditorRole = notebook.collaborators.some(
        (collab) => collab.user.toString() === req.user.userId && collab.role === "editor",
      )

      if (!isAuthor && !hasEditorRole) {
        return res.status(403).json({ message: "Not authorized to update this notebook" })
      }

      // Save to history before updating
      notebook.history.push({
        version: notebook.version,
        content: notebook.content,
        changes: req.body.changes || "Updated",
        updatedBy: req.user.userId,
        updatedAt: new Date(),
      })

      notebook.version += 1

      const updatedNotebook = await Notebook.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Notebook updated successfully",
        notebook: updatedNotebook,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteNotebook(req: Request, res: Response) {
    try {
      const notebook = await Notebook.findById(req.params.id)

      if (!notebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      // Check if user is the author
      if (notebook.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this notebook" })
      }

      await Notebook.findByIdAndDelete(req.params.id)

      res.json({ message: "Notebook deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addCollaborator(req: Request, res: Response) {
    try {
      const { userId, role = "viewer" } = req.body
      const notebook = await Notebook.findById(req.params.id)

      if (!notebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      // Check if user is the author
      if (notebook.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to add collaborators" })
      }

      // Check if user is already a collaborator
      const existingCollaborator = notebook.collaborators.find((collab) => collab.user.toString() === userId)

      if (existingCollaborator) {
        return res.status(400).json({ message: "User is already a collaborator" })
      }

      notebook.collaborators.push({
        user: userId,
        role,
        addedAt: new Date(),
      })

      await notebook.save()

      res.json({
        message: "Collaborator added successfully",
        notebook,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async forkNotebook(req: Request, res: Response) {
    try {
      const originalNotebook = await Notebook.findById(req.params.id)

      if (!originalNotebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      const forkedNotebook = new Notebook({
        title: `${originalNotebook.title} (Fork)`,
        description: originalNotebook.description,
        author: req.user.userId,
        content: originalNotebook.content,
        tags: originalNotebook.tags,
        category: originalNotebook.category,
        isPublic: true,
      })

      await forkedNotebook.save()

      // Add to original notebook's forks
      originalNotebook.forks.push({
        user: req.user.userId,
        forkedAt: new Date(),
      })

      await originalNotebook.save()

      res.status(201).json({
        message: "Notebook forked successfully",
        notebook: forkedNotebook,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addComment(req: Request, res: Response) {
    try {
      const { content, cellId } = req.body
      const notebook = await Notebook.findById(req.params.id)

      if (!notebook) {
        return res.status(404).json({ message: "Notebook not found" })
      }

      const comment = {
        user: req.user.userId,
        content,
        cellId,
        createdAt: new Date(),
        replies: [],
      }

      notebook.comments.push(comment)
      await notebook.save()

      res.json({
        message: "Comment added successfully",
        comment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

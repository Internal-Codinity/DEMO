import type { Request, Response } from "express"
import { Project } from "../models/project.model"

export class ProjectController {
  static async createProject(req: Request, res: Response) {
    try {
      const projectData = {
        ...req.body,
        owner: req.user.userId,
        collaborators: [
          {
            user: req.user.userId,
            role: "owner",
            joinedAt: new Date(),
          },
        ],
      }

      const project = new Project(projectData)
      await project.save()

      res.status(201).json({
        message: "Project created successfully",
        project,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllProjects(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, difficulty, status, search, techStack } = req.query

      const filter: any = { isPublic: true }

      if (category) filter.category = category
      if (difficulty) filter.difficulty = difficulty
      if (status) filter.status = status
      if (techStack) filter.techStack = { $in: [techStack] }
      if (search) {
        filter.$or = [{ title: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }

      const projects = await Project.find(filter)
        .populate("owner", "name avatar")
        .populate("collaborators.user", "name avatar")
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Project.countDocuments(filter)

      res.json({
        projects,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getProjectById(req: Request, res: Response) {
    try {
      const project = await Project.findById(req.params.id)
        .populate("owner", "name avatar bio")
        .populate("collaborators.user", "name avatar")
        .populate("tasks.assignee", "name avatar")
        .populate("milestones.assignees", "name avatar")

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      // Increment view count
      project.views += 1
      await project.save()

      res.json({ project })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateProject(req: Request, res: Response) {
    try {
      const project = await Project.findById(req.params.id)

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      // Check if user is owner or admin
      const userRole = project.collaborators.find((collab) => collab.user.toString() === req.user.userId)?.role

      if (!userRole || !["owner", "admin"].includes(userRole)) {
        return res.status(403).json({ message: "Not authorized to update this project" })
      }

      const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Project updated successfully",
        project: updatedProject,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteProject(req: Request, res: Response) {
    try {
      const project = await Project.findById(req.params.id)

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      // Check if user is the owner
      if (project.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this project" })
      }

      await Project.findByIdAndDelete(req.params.id)

      res.json({ message: "Project deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addCollaborator(req: Request, res: Response) {
    try {
      const { userId, role = "contributor" } = req.body
      const project = await Project.findById(req.params.id)

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      // Check if user is owner or admin
      const userRole = project.collaborators.find((collab) => collab.user.toString() === req.user.userId)?.role

      if (!userRole || !["owner", "admin"].includes(userRole)) {
        return res.status(403).json({ message: "Not authorized to add collaborators" })
      }

      // Check if user is already a collaborator
      const existingCollaborator = project.collaborators.find((collab) => collab.user.toString() === userId)

      if (existingCollaborator) {
        return res.status(400).json({ message: "User is already a collaborator" })
      }

      project.collaborators.push({
        user: userId,
        role,
        joinedAt: new Date(),
      })

      await project.save()

      res.json({
        message: "Collaborator added successfully",
        project,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async removeCollaborator(req: Request, res: Response) {
    try {
      const { userId } = req.params
      const project = await Project.findById(req.params.id)

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      // Check if user is owner
      if (project.owner.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Only owner can remove collaborators" })
      }

      project.collaborators = project.collaborators.filter((collab) => collab.user.toString() !== userId)

      await project.save()

      res.json({
        message: "Collaborator removed successfully",
        project,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async likeProject(req: Request, res: Response) {
    try {
      const project = await Project.findById(req.params.id)

      if (!project) {
        return res.status(404).json({ message: "Project not found" })
      }

      const userIndex = project.likes.indexOf(req.user.userId)

      if (userIndex > -1) {
        project.likes.splice(userIndex, 1)
      } else {
        project.likes.push(req.user.userId)
      }

      await project.save()

      res.json({
        message: userIndex > -1 ? "Project unliked" : "Project liked",
        likes: project.likes.length,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async forkProject(req: Request, res: Response) {
    try {
      const originalProject = await Project.findById(req.params.id)

      if (!originalProject) {
        return res.status(404).json({ message: "Project not found" })
      }

      const forkedProject = new Project({
        title: `${originalProject.title} (Fork)`,
        description: originalProject.description,
        owner: req.user.userId,
        collaborators: [
          {
            user: req.user.userId,
            role: "owner",
            joinedAt: new Date(),
          },
        ],
        techStack: originalProject.techStack,
        category: originalProject.category,
        tags: originalProject.tags,
        difficulty: originalProject.difficulty,
        status: "planning",
        progress: 0,
        isPublic: true,
      })

      await forkedProject.save()

      // Add to original project's forks
      originalProject.forks.push(req.user.userId)
      await originalProject.save()

      res.status(201).json({
        message: "Project forked successfully",
        project: forkedProject,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

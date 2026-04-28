import type { Request, Response } from "express"
import { Forum } from "../models/forum.model"

export class ForumController {
  static async createPost(req: Request, res: Response) {
    try {
      const postData = {
        ...req.body,
        author: req.user.userId,
      }

      const post = new Forum(postData)
      await post.save()

      res.status(201).json({
        message: "Forum post created successfully",
        post,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllPosts(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, search, sortBy = "lastActivity" } = req.query

      const filter: any = {}

      if (category) filter.category = category
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
          { tags: { $in: [new RegExp(search as string, "i")] } },
        ]
      }

      const sort: any = {}
      if (sortBy === "popular") {
        sort.likes = -1
      } else if (sortBy === "views") {
        sort.views = -1
      } else if (sortBy === "replies") {
        sort.replies = -1
      } else {
        sort[sortBy as string] = -1
      }

      const posts = await Forum.find(filter)
        .populate("author", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Forum.countDocuments(filter)

      res.json({
        posts,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getPostById(req: Request, res: Response) {
    try {
      const post = await Forum.findById(req.params.id)
        .populate("author", "name avatar bio")
        .populate("replies.author", "name avatar")
        .populate("replies.replies.author", "name avatar")

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      // Increment view count
      post.views += 1
      await post.save()

      res.json({ post })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updatePost(req: Request, res: Response) {
    try {
      const post = await Forum.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      if (post.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this post" })
      }

      if (post.isLocked) {
        return res.status(400).json({ message: "Cannot edit locked post" })
      }

      const updatedPost = await Forum.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      })

      res.json({
        message: "Post updated successfully",
        post: updatedPost,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deletePost(req: Request, res: Response) {
    try {
      const post = await Forum.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      if (post.author.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this post" })
      }

      await Forum.findByIdAndDelete(req.params.id)

      res.json({ message: "Post deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async likePost(req: Request, res: Response) {
    try {
      const post = await Forum.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      const userIndex = post.likes.indexOf(req.user.userId)

      if (userIndex > -1) {
        post.likes.splice(userIndex, 1)
      } else {
        post.likes.push(req.user.userId)
      }

      await post.save()

      res.json({
        message: userIndex > -1 ? "Post unliked" : "Post liked",
        likes: post.likes.length,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addReply(req: Request, res: Response) {
    try {
      const { content } = req.body
      const post = await Forum.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      if (post.isLocked) {
        return res.status(400).json({ message: "Cannot reply to locked post" })
      }

      const reply = {
        author: req.user.userId,
        content,
        likes: [],
        createdAt: new Date(),
        replies: [],
      }

      post.replies.push(reply)
      post.lastActivity = new Date()
      await post.save()

      res.json({
        message: "Reply added successfully",
        reply,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async addNestedReply(req: Request, res: Response) {
    try {
      const { content } = req.body
      const { replyId } = req.params
      const post = await Forum.findById(req.params.id)

      if (!post) {
        return res.status(404).json({ message: "Forum post not found" })
      }

      if (post.isLocked) {
        return res.status(400).json({ message: "Cannot reply to locked post" })
      }

      const parentReply = post.replies.id(replyId)

      if (!parentReply) {
        return res.status(404).json({ message: "Parent reply not found" })
      }

      const nestedReply = {
        author: req.user.userId,
        content,
        likes: [],
        createdAt: new Date(),
      }

      parentReply.replies.push(nestedReply)
      post.lastActivity = new Date()
      await post.save()

      res.json({
        message: "Nested reply added successfully",
        reply: nestedReply,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

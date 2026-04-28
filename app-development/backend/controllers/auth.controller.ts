import type { Request, Response } from "express"
import bcrypt from "bcryptjs"
import { User } from "../models/user.model"
import { generateToken } from "../config/jwt"

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body

      // Check if user already exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" })
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12)

      // Create user
      const user = new User({
        name,
        email,
        password: hashedPassword,
        role: role || "student",
      })

      await user.save()

      // Generate token
      const token = generateToken({ userId: user._id, email: user.email })

      res.status(201).json({
        message: "User created successfully",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body

      // Find user
      const user = await User.findOne({ email })
      if (!user) {
        return res.status(400).json({ message: "Invalid credentials" })
      }

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.password)
      if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid credentials" })
      }

      // Update last active
      user.lastActive = new Date()
      await user.save()

      // Generate token
      const token = generateToken({ userId: user._id, email: user.email })

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getProfile(req: Request, res: Response) {
    try {
      const user = await User.findById(req.user.userId)
        .populate("badges")
        .populate("coursesCreated")
        .populate("coursesEnrolled")
        .select("-password")

      if (!user) {
        return res.status(404).json({ message: "User not found" })
      }

      res.json({ user })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateProfile(req: Request, res: Response) {
    try {
      const updates = req.body
      delete updates.password // Don't allow password updates through this endpoint

      const user = await User.findByIdAndUpdate(req.user.userId, updates, { new: true, runValidators: true }).select(
        "-password",
      )

      if (!user) {
        return res.status(404).json({ message: "User not found" })
      }

      res.json({ message: "Profile updated successfully", user })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async changePassword(req: Request, res: Response) {
    try {
      const { currentPassword, newPassword } = req.body

      const user = await User.findById(req.user.userId)
      if (!user) {
        return res.status(404).json({ message: "User not found" })
      }

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password)
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ message: "Current password is incorrect" })
      }

      // Hash new password
      const hashedNewPassword = await bcrypt.hash(newPassword, 12)
      user.password = hashedNewPassword
      await user.save()

      res.json({ message: "Password changed successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

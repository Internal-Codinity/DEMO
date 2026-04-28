import jwt from "jsonwebtoken"
import type { Request, Response, NextFunction } from "express"
import { User } from "../models/user.model"

interface JwtPayload {
  userId: string
  email: string
  role?: string
}

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload

    // Verify user still exists
    const user = await User.findById(decoded.userId).select("-password")
    if (!user) {
      return res.status(401).json({ message: "Token is not valid" })
    }

    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ message: "Token is not valid" })
  }
}

export const optionalAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "")

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload
      const user = await User.findById(decoded.userId).select("-password")

      if (user) {
        req.user = decoded
      }
    }

    next()
  } catch (error) {
    // Continue without authentication
    next()
  }
}

export const requireRole = (roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await User.findById(req.user.userId)

      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ message: "Access denied. Insufficient permissions." })
      }

      next()
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

export const requireInstructor = requireRole(["instructor", "admin"])
export const requireAdmin = requireRole(["admin"])

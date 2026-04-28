import { body, param, query, validationResult } from "express-validator"
import type { Request, Response, NextFunction } from "express"

// Generic validation result handler
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    })
  }
  next()
}

// Auth validations
export const validateRegister = [
  body("name").trim().isLength({ min: 2, max: 50 }).withMessage("Name must be between 2 and 50 characters"),
  body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
    ),
  body("role").optional().isIn(["student", "instructor", "admin"]).withMessage("Invalid role"),
  handleValidationErrors,
]

export const validateLogin = [
  body("email").isEmail().normalizeEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidationErrors,
]

// Course validations
export const validateCreateCourse = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("category").notEmpty().withMessage("Category is required"),
  body("level").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid level"),
  body("price").optional().isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("duration").optional().isInt({ min: 1 }).withMessage("Duration must be a positive integer"),
  body("tags").optional().isArray().withMessage("Tags must be an array"),
  body("tags.*")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 30 })
    .withMessage("Each tag must be between 1 and 30 characters"),
  handleValidationErrors,
]

export const validateUpdateCourse = [
  param("id").isMongoId().withMessage("Invalid course ID"),
  body("title")
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("level").optional().isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid level"),
  body("price").optional().isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("duration").optional().isInt({ min: 1 }).withMessage("Duration must be a positive integer"),
  handleValidationErrors,
]

// Event validations
export const validateCreateEvent = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("type").isIn(["workshop", "webinar", "meetup", "conference", "hackathon"]).withMessage("Invalid event type"),
  body("category").notEmpty().withMessage("Category is required"),
  body("startDate").isISO8601().withMessage("Invalid start date format"),
  body("endDate").isISO8601().withMessage("Invalid end date format"),
  body("capacity").isInt({ min: 1 }).withMessage("Capacity must be a positive integer"),
  body("location.type").isIn(["online", "offline", "hybrid"]).withMessage("Invalid location type"),
  body("location.address")
    .optional()
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage("Address must be between 5 and 200 characters"),
  body("location.url").optional().isURL().withMessage("Invalid URL format"),
  handleValidationErrors,
]

// Code snippet validations
export const validateCreateSnippet = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage("Description must be between 10 and 500 characters"),
  body("code").trim().isLength({ min: 1, max: 10000 }).withMessage("Code must be between 1 and 10000 characters"),
  body("language").notEmpty().withMessage("Language is required"),
  body("category").notEmpty().withMessage("Category is required"),
  body("difficulty").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid difficulty level"),
  body("tags").optional().isArray().withMessage("Tags must be an array"),
  body("isPublic").optional().isBoolean().withMessage("isPublic must be a boolean"),
  handleValidationErrors,
]

// Project validations
export const validateCreateProject = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("category").notEmpty().withMessage("Category is required"),
  body("difficulty").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid difficulty level"),
  body("techStack").isArray({ min: 1 }).withMessage("Tech stack must be an array with at least one technology"),
  body("techStack.*").isString().trim().isLength({ min: 1 }).withMessage("Each technology must be a non-empty string"),
  body("estimatedDuration").optional().isInt({ min: 1 }).withMessage("Estimated duration must be a positive integer"),
  handleValidationErrors,
]

// Learning path validations
export const validateCreateLearningPath = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("category").notEmpty().withMessage("Category is required"),
  body("difficulty").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid difficulty level"),
  body("estimatedDuration").isInt({ min: 1 }).withMessage("Estimated duration must be a positive integer"),
  body("steps").isArray({ min: 1 }).withMessage("Steps must be an array with at least one step"),
  body("steps.*.title")
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Step title must be between 3 and 100 characters"),
  body("steps.*.type")
    .isIn(["course", "project", "reading", "video", "quiz", "practice"])
    .withMessage("Invalid step type"),
  body("steps.*.estimatedTime").isInt({ min: 1 }).withMessage("Step estimated time must be a positive integer"),
  handleValidationErrors,
]

// Teaching request validations
export const validateCreateTeachingRequest = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Description must be between 20 and 1000 characters"),
  body("category").notEmpty().withMessage("Category is required"),
  body("difficulty").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid difficulty level"),
  body("format").isIn(["one-on-one", "group", "workshop", "course"]).withMessage("Invalid format"),
  body("duration").isInt({ min: 1 }).withMessage("Duration must be a positive integer"),
  body("budget.min").isFloat({ min: 0 }).withMessage("Minimum budget must be a positive number"),
  body("budget.max").isFloat({ min: 0 }).withMessage("Maximum budget must be a positive number"),
  body("timeline.startDate").isISO8601().withMessage("Invalid start date format"),
  body("timeline.endDate").isISO8601().withMessage("Invalid end date format"),
  handleValidationErrors,
]

// Badge validations
export const validateCreateBadge = [
  body("name").trim().isLength({ min: 3, max: 50 }).withMessage("Name must be between 3 and 50 characters"),
  body("description")
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage("Description must be between 10 and 200 characters"),
  body("category").isIn(["achievement", "skill", "milestone", "special"]).withMessage("Invalid category"),
  body("rarity").isIn(["common", "rare", "epic", "legendary"]).withMessage("Invalid rarity"),
  body("criteria.type")
    .isIn(["course_completion", "project_submission", "streak", "community", "custom"])
    .withMessage("Invalid criteria type"),
  body("criteria.value").isInt({ min: 1 }).withMessage("Criteria value must be a positive integer"),
  body("points").optional().isInt({ min: 1 }).withMessage("Points must be a positive integer"),
  handleValidationErrors,
]

// Message validations
export const validateCreateMessage = [
  body("content").trim().isLength({ min: 1, max: 2000 }).withMessage("Content must be between 1 and 2000 characters"),
  body("type").optional().isIn(["text", "image", "file", "code", "system"]).withMessage("Invalid message type"),
  body("replyTo").optional().isMongoId().withMessage("Invalid reply message ID"),
  handleValidationErrors,
]

// Forum validations
export const validateCreateForum = [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be between 5 and 100 characters"),
  body("description")
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage("Description must be between 10 and 200 characters"),
  body("content").trim().isLength({ min: 20, max: 5000 }).withMessage("Content must be between 20 and 5000 characters"),
  body("category").notEmpty().withMessage("Category is required"),
  body("tags").optional().isArray().withMessage("Tags must be an array"),
  handleValidationErrors,
]

// Notification validations
export const validateCreateNotification = [
  body("recipient").isMongoId().withMessage("Invalid recipient ID"),
  body("type")
    .isIn(["course_enrollment", "new_message", "badge_earned", "project_update", "system", "reminder"])
    .withMessage("Invalid notification type"),
  body("title").trim().isLength({ min: 3, max: 100 }).withMessage("Title must be between 3 and 100 characters"),
  body("message").trim().isLength({ min: 5, max: 500 }).withMessage("Message must be between 5 and 500 characters"),
  body("priority").optional().isIn(["low", "medium", "high", "urgent"]).withMessage("Invalid priority"),
  body("category").isIn(["educational", "social", "system", "promotional"]).withMessage("Invalid category"),
  handleValidationErrors,
]

// Query parameter validations
export const validatePagination = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
  handleValidationErrors,
]

export const validateMongoId = [param("id").isMongoId().withMessage("Invalid ID format"), handleValidationErrors]

// File upload validations
export const validateFileUpload = (allowedTypes: string[], maxSize: number) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" })
    }

    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        message: `Invalid file type. Allowed types: ${allowedTypes.join(", ")}`,
      })
    }

    if (req.file.size > maxSize) {
      return res.status(400).json({
        message: `File too large. Maximum size: ${maxSize / (1024 * 1024)}MB`,
      })
    }

    next()
  }
}

// Custom validation for business logic
export const validateCourseOwnership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { Course } = await import("../models/course.model")
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    if (course.instructor.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized to modify this course" })
    }

    next()
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

export const validateProjectOwnership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { Project } = await import("../models/project.model")
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: "Project not found" })
    }

    const userRole = project.collaborators.find((collab) => collab.user.toString() === req.user.userId)?.role

    if (!userRole || !["owner", "admin"].includes(userRole)) {
      return res.status(403).json({ message: "Not authorized to modify this project" })
    }

    next()
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

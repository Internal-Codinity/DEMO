import type { Request, Response } from "express"
import { Course } from "../models/course.model"
import { User } from "../models/user.model"

export class CourseController {
  static async createCourse(req: Request, res: Response) {
    try {
      const courseData = {
        ...req.body,
        instructor: req.user.userId,
      }

      const course = new Course(courseData)
      await course.save()

      // Add course to instructor's created courses
      await User.findByIdAndUpdate(req.user.userId, { $push: { coursesCreated: course._id } })

      res.status(201).json({
        message: "Course created successfully",
        course,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getAllCourses(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, category, level, search, sortBy = "createdAt", sortOrder = "desc" } = req.query

      const filter: any = { status: "published" }

      if (category) filter.category = category
      if (level) filter.level = level
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { tags: { $in: [new RegExp(search as string, "i")] } },
        ]
      }

      const sort: any = {}
      sort[sortBy as string] = sortOrder === "desc" ? -1 : 1

      const courses = await Course.find(filter)
        .populate("instructor", "name avatar")
        .sort(sort)
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Course.countDocuments(filter)

      res.json({
        courses,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getCourseById(req: Request, res: Response) {
    try {
      const course = await Course.findById(req.params.id).populate("instructor", "name avatar bio")

      if (!course) {
        return res.status(404).json({ message: "Course not found" })
      }

      res.json({ course })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updateCourse(req: Request, res: Response) {
    try {
      const course = await Course.findById(req.params.id)

      if (!course) {
        return res.status(404).json({ message: "Course not found" })
      }

      // Check if user is the instructor
      if (course.instructor.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to update this course" })
      }

      const updatedCourse = await Course.findByIdAndUpdate(
        req.params.id,
        { ...req.body, lastUpdated: new Date() },
        { new: true, runValidators: true },
      )

      res.json({
        message: "Course updated successfully",
        course: updatedCourse,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async deleteCourse(req: Request, res: Response) {
    try {
      const course = await Course.findById(req.params.id)

      if (!course) {
        return res.status(404).json({ message: "Course not found" })
      }

      // Check if user is the instructor
      if (course.instructor.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to delete this course" })
      }

      await Course.findByIdAndDelete(req.params.id)

      // Remove course from instructor's created courses
      await User.findByIdAndUpdate(req.user.userId, { $pull: { coursesCreated: req.params.id } })

      res.json({ message: "Course deleted successfully" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async enrollInCourse(req: Request, res: Response) {
    try {
      const course = await Course.findById(req.params.id)

      if (!course) {
        return res.status(404).json({ message: "Course not found" })
      }

      // Check if already enrolled
      const user = await User.findById(req.user.userId)
      if (user.coursesEnrolled.includes(req.params.id)) {
        return res.status(400).json({ message: "Already enrolled in this course" })
      }

      // Add to user's enrolled courses
      await User.findByIdAndUpdate(req.user.userId, { $push: { coursesEnrolled: req.params.id } })

      // Increment enrollment count
      await Course.findByIdAndUpdate(req.params.id, { $inc: { enrollmentCount: 1 } })

      res.json({ message: "Successfully enrolled in course" })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getEnrolledCourses(req: Request, res: Response) {
    try {
      const user = await User.findById(req.user.userId).populate({
        path: "coursesEnrolled",
        populate: {
          path: "instructor",
          select: "name avatar",
        },
      })

      res.json({ courses: user.coursesEnrolled })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getInstructorCourses(req: Request, res: Response) {
    try {
      const courses = await Course.find({ instructor: req.user.userId }).sort({ createdAt: -1 })

      res.json({ courses })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}

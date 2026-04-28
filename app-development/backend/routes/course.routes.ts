import { Router } from "express"
import { CourseController } from "../controllers/course.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, CourseController.createCourse)
router.get("/", CourseController.getAllCourses)
router.get("/enrolled", authMiddleware, CourseController.getEnrolledCourses)
router.get("/instructor", authMiddleware, CourseController.getInstructorCourses)
router.get("/:id", CourseController.getCourseById)
router.put("/:id", authMiddleware, CourseController.updateCourse)
router.delete("/:id", authMiddleware, CourseController.deleteCourse)
router.post("/:id/enroll", authMiddleware, CourseController.enrollInCourse)

export default router

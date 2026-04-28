import { Router } from "express"
import { TeachLogController } from "../controllers/teach-log.controller"
import { authMiddleware, optionalAuth } from "../middleware/auth.middleware"
import { validateCreateTeachLog, validateMongoId, validatePagination } from "../middleware/validation.middleware"
import { commentLimiter } from "../middleware/rate-limit.middleware"

const router = Router()

router.post("/", authMiddleware, validateCreateTeachLog, TeachLogController.createTeachLog)
router.get("/", optionalAuth, validatePagination, TeachLogController.getAllTeachLogs)
router.get("/teacher/:teacherId", validateMongoId, validatePagination, TeachLogController.getTeacherLogs)
router.get("/:id", optionalAuth, validateMongoId, TeachLogController.getTeachLogById)
router.put("/:id", authMiddleware, validateMongoId, TeachLogController.updateTeachLog)
router.delete("/:id", authMiddleware, validateMongoId, TeachLogController.deleteTeachLog)
router.post("/:id/like", authMiddleware, validateMongoId, TeachLogController.likeTeachLog)
router.post("/:id/comments", authMiddleware, commentLimiter, validateMongoId, TeachLogController.addComment)
router.post("/:id/share", authMiddleware, validateMongoId, TeachLogController.shareTeachLog)

export default router

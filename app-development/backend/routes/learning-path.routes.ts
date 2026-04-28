import { Router } from "express"
import { LearningPathController } from "../controllers/learning-path.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, LearningPathController.createLearningPath)
router.get("/", LearningPathController.getAllLearningPaths)
router.get("/:id", LearningPathController.getLearningPathById)
router.put("/:id", authMiddleware, LearningPathController.updateLearningPath)
router.delete("/:id", authMiddleware, LearningPathController.deleteLearningPath)
router.post("/:id/enroll", authMiddleware, LearningPathController.enrollInLearningPath)
router.put("/:id/progress", authMiddleware, LearningPathController.updateProgress)

export default router

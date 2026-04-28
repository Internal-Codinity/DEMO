import { Router } from "express"
import { TeachingRequestController } from "../controllers/teaching-request.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, TeachingRequestController.createTeachingRequest)
router.get("/", TeachingRequestController.getAllTeachingRequests)
router.get("/:id", TeachingRequestController.getTeachingRequestById)
router.put("/:id", authMiddleware, TeachingRequestController.updateTeachingRequest)
router.delete("/:id", authMiddleware, TeachingRequestController.deleteTeachingRequest)
router.post("/:id/apply", authMiddleware, TeachingRequestController.applyToTeachingRequest)
router.post("/:id/accept", authMiddleware, TeachingRequestController.acceptApplication)
router.post("/:id/feedback", authMiddleware, TeachingRequestController.addFeedback)

export default router

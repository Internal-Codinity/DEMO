import { Router } from "express"
import { LivestreamController } from "../controllers/livestream.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, LivestreamController.createLivestream)
router.get("/", LivestreamController.getAllLivestreams)
router.get("/:id", LivestreamController.getLivestreamById)
router.put("/:id", authMiddleware, LivestreamController.updateLivestream)
router.post("/:id/start", authMiddleware, LivestreamController.startLivestream)
router.post("/:id/end", authMiddleware, LivestreamController.endLivestream)
router.post("/:id/chat", authMiddleware, LivestreamController.addChatMessage)

export default router

import { Router } from "express"
import { BadgeController } from "../controllers/badge.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, BadgeController.createBadge)
router.get("/", BadgeController.getAllBadges)
router.get("/:id", BadgeController.getBadgeById)
router.put("/:id", authMiddleware, BadgeController.updateBadge)
router.delete("/:id", authMiddleware, BadgeController.deleteBadge)
router.post("/:id/award", authMiddleware, BadgeController.awardBadge)
router.get("/user/:userId", BadgeController.getUserBadges)

export default router

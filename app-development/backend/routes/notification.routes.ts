import { Router } from "express"
import { NotificationController } from "../controllers/notification.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, NotificationController.createNotification)
router.get("/", authMiddleware, NotificationController.getUserNotifications)
router.get("/unread-count", authMiddleware, NotificationController.getUnreadCount)
router.put("/:id/read", authMiddleware, NotificationController.markAsRead)
router.put("/read-all", authMiddleware, NotificationController.markAllAsRead)
router.delete("/:id", authMiddleware, NotificationController.deleteNotification)

export default router

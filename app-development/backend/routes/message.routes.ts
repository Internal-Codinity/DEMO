import { Router } from "express"
import { MessageController } from "../controllers/message.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, MessageController.sendMessage)
router.get("/conversation/:conversationId", authMiddleware, MessageController.getConversationMessages)
router.put("/:id", authMiddleware, MessageController.editMessage)
router.delete("/:id", authMiddleware, MessageController.deleteMessage)
router.post("/:id/reaction", authMiddleware, MessageController.addReaction)
router.put("/conversation/:conversationId/read", authMiddleware, MessageController.markAsRead)

export default router

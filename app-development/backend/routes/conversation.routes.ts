import { Router } from "express"
import { ConversationController } from "../controllers/conversation.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, ConversationController.createConversation)
router.get("/", authMiddleware, ConversationController.getUserConversations)
router.get("/:id", authMiddleware, ConversationController.getConversationById)
router.put("/:id", authMiddleware, ConversationController.updateConversation)
router.post("/:id/participants", authMiddleware, ConversationController.addParticipant)
router.delete("/:id/participants/:userId", authMiddleware, ConversationController.removeParticipant)
router.delete("/:id/leave", authMiddleware, ConversationController.leaveConversation)

export default router

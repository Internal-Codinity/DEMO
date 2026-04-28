import { Router } from "express"
import { ForumController } from "../controllers/forum.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, ForumController.createPost)
router.get("/", ForumController.getAllPosts)
router.get("/:id", ForumController.getPostById)
router.put("/:id", authMiddleware, ForumController.updatePost)
router.delete("/:id", authMiddleware, ForumController.deletePost)
router.post("/:id/like", authMiddleware, ForumController.likePost)
router.post("/:id/replies", authMiddleware, ForumController.addReply)
router.post("/:id/replies/:replyId/replies", authMiddleware, ForumController.addNestedReply)

export default router

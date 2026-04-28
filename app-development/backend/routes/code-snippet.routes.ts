import { Router } from "express"
import { CodeSnippetController } from "../controllers/code-snippet.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, CodeSnippetController.createSnippet)
router.get("/", CodeSnippetController.getAllSnippets)
router.get("/:id", CodeSnippetController.getSnippetById)
router.put("/:id", authMiddleware, CodeSnippetController.updateSnippet)
router.delete("/:id", authMiddleware, CodeSnippetController.deleteSnippet)
router.post("/:id/like", authMiddleware, CodeSnippetController.likeSnippet)
router.post("/:id/fork", authMiddleware, CodeSnippetController.forkSnippet)
router.post("/:id/comments", authMiddleware, CodeSnippetController.addComment)

export default router

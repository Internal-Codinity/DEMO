import { Router } from "express"
import { NotebookController } from "../controllers/notebook.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, NotebookController.createNotebook)
router.get("/", NotebookController.getAllNotebooks)
router.get("/:id", NotebookController.getNotebookById)
router.put("/:id", authMiddleware, NotebookController.updateNotebook)
router.delete("/:id", authMiddleware, NotebookController.deleteNotebook)
router.post("/:id/collaborate", authMiddleware, NotebookController.addCollaborator)
router.post("/:id/fork", authMiddleware, NotebookController.forkNotebook)
router.post("/:id/comments", authMiddleware, NotebookController.addComment)

export default router

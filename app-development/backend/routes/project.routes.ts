import { Router } from "express"
import { ProjectController } from "../controllers/project.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, ProjectController.createProject)
router.get("/", ProjectController.getAllProjects)
router.get("/:id", ProjectController.getProjectById)
router.put("/:id", authMiddleware, ProjectController.updateProject)
router.delete("/:id", authMiddleware, ProjectController.deleteProject)
router.post("/:id/collaborate", authMiddleware, ProjectController.addCollaborator)
router.delete("/:id/collaborate/:userId", authMiddleware, ProjectController.removeCollaborator)
router.post("/:id/like", authMiddleware, ProjectController.likeProject)
router.post("/:id/fork", authMiddleware, ProjectController.forkProject)

export default router

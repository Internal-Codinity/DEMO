import { Router } from "express"
import { TechStackController } from "../controllers/tech-stack.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, TechStackController.createTechStack)
router.get("/", TechStackController.getAllTechStacks)
router.get("/popular", TechStackController.getPopularTechStacks)
router.get("/category/:category", TechStackController.getTechStacksByCategory)
router.get("/:id", TechStackController.getTechStackById)
router.put("/:id", authMiddleware, TechStackController.updateTechStack)
router.delete("/:id", authMiddleware, TechStackController.deleteTechStack)

export default router

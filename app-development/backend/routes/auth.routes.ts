import { Router } from "express"
import { AuthController } from "../controllers/auth.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/register", AuthController.register)
router.post("/login", AuthController.login)
router.get("/profile", authMiddleware, AuthController.getProfile)
router.put("/profile", authMiddleware, AuthController.updateProfile)
router.put("/change-password", authMiddleware, AuthController.changePassword)

export default router

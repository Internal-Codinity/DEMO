import { Router } from "express"
import { PaymentController } from "../controllers/payment.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, PaymentController.createPayment)
router.get("/", authMiddleware, PaymentController.getUserPayments)
router.get("/stats", authMiddleware, PaymentController.getPaymentStats)
router.get("/:id", authMiddleware, PaymentController.getPaymentById)
router.put("/:id/status", authMiddleware, PaymentController.updatePaymentStatus)
router.post("/:id/refund", authMiddleware, PaymentController.processRefund)

export default router

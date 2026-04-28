import { Router } from "express"
import { EventController } from "../controllers/event.controller"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

router.post("/", authMiddleware, EventController.createEvent)
router.get("/", EventController.getAllEvents)
router.get("/:id", EventController.getEventById)
router.put("/:id", authMiddleware, EventController.updateEvent)
router.delete("/:id", authMiddleware, EventController.deleteEvent)
router.post("/:id/register", authMiddleware, EventController.registerForEvent)
router.delete("/:id/unregister", authMiddleware, EventController.unregisterFromEvent)

export default router

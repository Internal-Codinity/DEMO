import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import { connectDatabase } from "./config/database"

// Import routes
import authRoutes from "./routes/auth.routes"
import courseRoutes from "./routes/course.routes"
import eventRoutes from "./routes/event.routes"
import livestreamRoutes from "./routes/livestream.routes"
import codeSnippetRoutes from "./routes/code-snippet.routes"
import projectRoutes from "./routes/project.routes"
import notebookRoutes from "./routes/notebook.routes"
import badgeRoutes from "./routes/badge.routes"
import techStackRoutes from "./routes/tech-stack.routes"
import learningPathRoutes from "./routes/learning-path.routes"
import teachLogRoutes from "./routes/teach-log.routes"
import teachingRequestRoutes from "./routes/teaching-request.routes"
import notificationRoutes from "./routes/notification.routes"
import messageRoutes from "./routes/message.routes"
import conversationRoutes from "./routes/conversation.routes"
import forumRoutes from "./routes/forum.routes"
import paymentRoutes from "./routes/payment.routes"

import { errorMiddleware } from "./middleware/error.middleware"

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet())
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  }),
)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Body parsing middleware
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))

// Connect to database
connectDatabase()

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/courses", courseRoutes)
app.use("/api/events", eventRoutes)
app.use("/api/livestreams", livestreamRoutes)
app.use("/api/code-snippets", codeSnippetRoutes)
app.use("/api/projects", projectRoutes)
app.use("/api/notebooks", notebookRoutes)
app.use("/api/badges", badgeRoutes)
app.use("/api/tech-stacks", techStackRoutes)
app.use("/api/learning-paths", learningPathRoutes)
app.use("/api/teach-logs", teachLogRoutes)
app.use("/api/teaching-requests", teachingRequestRoutes)
app.use("/api/notifications", notificationRoutes)
app.use("/api/messages", messageRoutes)
app.use("/api/conversations", conversationRoutes)
app.use("/api/forums", forumRoutes)
app.use("/api/payments", paymentRoutes)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Error handling middleware
app.use(errorMiddleware)

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app

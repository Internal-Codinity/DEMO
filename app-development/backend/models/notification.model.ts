import mongoose, { Schema, type Document } from "mongoose"

export interface INotification extends Document {
  recipient: mongoose.Types.ObjectId
  sender?: mongoose.Types.ObjectId
  type: "course_enrollment" | "new_message" | "badge_earned" | "project_update" | "system" | "reminder"
  title: string
  message: string
  data?: any
  isRead: boolean
  priority: "low" | "medium" | "high" | "urgent"
  category: "educational" | "social" | "system" | "promotional"
  actionUrl?: string
  expiresAt?: Date
  createdAt: Date
  readAt?: Date
}

const NotificationSchema = new Schema<INotification>(
  {
    recipient: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User" },
    type: {
      type: String,
      enum: ["course_enrollment", "new_message", "badge_earned", "project_update", "system", "reminder"],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    data: { type: Schema.Types.Mixed },
    isRead: { type: Boolean, default: false },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    category: {
      type: String,
      enum: ["educational", "social", "system", "promotional"],
      required: true,
    },
    actionUrl: { type: String },
    expiresAt: { type: Date },
    readAt: { type: Date },
  },
  { timestamps: true },
)

NotificationSchema.index({ recipient: 1, isRead: 1 })
NotificationSchema.index({ createdAt: -1 })
NotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const Notification = mongoose.model<INotification>("Notification", NotificationSchema)

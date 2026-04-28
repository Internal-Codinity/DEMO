import mongoose, { Schema, type Document } from "mongoose"

export interface IBadge extends Document {
  name: string
  description: string
  icon: string
  color: string
  category: "achievement" | "skill" | "milestone" | "special"
  rarity: "common" | "rare" | "epic" | "legendary"
  criteria: {
    type: "course_completion" | "project_submission" | "streak" | "community" | "custom"
    value: number
    description: string
  }
  points: number
  isActive: boolean
  createdBy: mongoose.Types.ObjectId
  recipients: Array<{
    user: mongoose.Types.ObjectId
    earnedAt: Date
    progress?: number
  }>
  createdAt: Date
  updatedAt: Date
}

const BadgeSchema = new Schema<IBadge>(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    color: { type: String, default: "#3B82F6" },
    category: {
      type: String,
      enum: ["achievement", "skill", "milestone", "special"],
      required: true,
    },
    rarity: {
      type: String,
      enum: ["common", "rare", "epic", "legendary"],
      default: "common",
    },
    criteria: {
      type: {
        type: String,
        enum: ["course_completion", "project_submission", "streak", "community", "custom"],
        required: true,
      },
      value: { type: Number, required: true },
      description: { type: String, required: true },
    },
    points: { type: Number, default: 10 },
    isActive: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    recipients: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        earnedAt: { type: Date, default: Date.now },
        progress: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true },
)

BadgeSchema.index({ name: 1 })
BadgeSchema.index({ category: 1, rarity: 1 })
BadgeSchema.index({ "recipients.user": 1 })

export const Badge = mongoose.model<IBadge>("Badge", BadgeSchema)

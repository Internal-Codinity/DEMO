import mongoose, { Schema, type Document } from "mongoose"

export interface ITeachingRequest extends Document {
  requester: mongoose.Types.ObjectId
  title: string
  description: string
  category: string
  techStack: string[]
  difficulty: "beginner" | "intermediate" | "advanced"
  format: "one-on-one" | "group" | "workshop" | "course"
  duration: number // in hours
  budget: {
    min: number
    max: number
    currency: string
  }
  timeline: {
    startDate: Date
    endDate: Date
    flexibility: "strict" | "flexible" | "very_flexible"
  }
  requirements: string[]
  preferredTeacher?: mongoose.Types.ObjectId
  applications: Array<{
    teacher: mongoose.Types.ObjectId
    proposal: string
    rate: number
    estimatedDuration: number
    availability: string
    appliedAt: Date
    status: "pending" | "accepted" | "rejected" | "withdrawn"
    message?: string
  }>
  status: "open" | "in_progress" | "completed" | "cancelled"
  selectedTeacher?: mongoose.Types.ObjectId
  feedback?: {
    rating: number
    comment: string
    createdAt: Date
  }
  createdAt: Date
  updatedAt: Date
}

const TeachingRequestSchema = new Schema<ITeachingRequest>(
  {
    requester: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    techStack: [{ type: String }],
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    format: {
      type: String,
      enum: ["one-on-one", "group", "workshop", "course"],
      required: true,
    },
    duration: { type: Number, required: true },
    budget: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: "USD" },
    },
    timeline: {
      startDate: { type: Date, required: true },
      endDate: { type: Date, required: true },
      flexibility: {
        type: String,
        enum: ["strict", "flexible", "very_flexible"],
        default: "flexible",
      },
    },
    requirements: [{ type: String }],
    preferredTeacher: { type: Schema.Types.ObjectId, ref: "User" },
    applications: [
      {
        teacher: { type: Schema.Types.ObjectId, ref: "User" },
        proposal: { type: String, required: true },
        rate: { type: Number, required: true },
        estimatedDuration: { type: Number, required: true },
        availability: { type: String, required: true },
        appliedAt: { type: Date, default: Date.now },
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected", "withdrawn"],
          default: "pending",
        },
        message: { type: String },
      },
    ],
    status: {
      type: String,
      enum: ["open", "in_progress", "completed", "cancelled"],
      default: "open",
    },
    selectedTeacher: { type: Schema.Types.ObjectId, ref: "User" },
    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String },
      createdAt: { type: Date, default: Date.now },
    },
  },
  { timestamps: true },
)

TeachingRequestSchema.index({ requester: 1 })
TeachingRequestSchema.index({ category: 1, difficulty: 1 })
TeachingRequestSchema.index({ techStack: 1 })
TeachingRequestSchema.index({ status: 1 })
TeachingRequestSchema.index({ "applications.teacher": 1 })

export const TeachingRequest = mongoose.model<ITeachingRequest>("TeachingRequest", TeachingRequestSchema)

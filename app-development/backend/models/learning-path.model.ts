import mongoose, { Schema, type Document } from "mongoose"

export interface ILearningPath extends Document {
  title: string
  description: string
  creator: mongoose.Types.ObjectId
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  estimatedDuration: number // in hours
  prerequisites: string[]
  learningObjectives: string[]
  steps: Array<{
    id: string
    title: string
    description: string
    type: "course" | "project" | "reading" | "video" | "quiz" | "practice"
    resourceId?: mongoose.Types.ObjectId
    resourceUrl?: string
    estimatedTime: number
    isRequired: boolean
    order: number
  }>
  tags: string[]
  isPublic: boolean
  enrolledUsers: Array<{
    user: mongoose.Types.ObjectId
    enrolledAt: Date
    progress: number
    completedSteps: string[]
    lastAccessedAt: Date
    certificateIssued?: boolean
    certificateIssuedAt?: Date
  }>
  rating: number
  reviews: Array<{
    user: mongoose.Types.ObjectId
    rating: number
    comment: string
    createdAt: Date
  }>
  createdAt: Date
  updatedAt: Date
}

const LearningPathSchema = new Schema<ILearningPath>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    creator: { type: Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    estimatedDuration: { type: Number, required: true },
    prerequisites: [{ type: String }],
    learningObjectives: [{ type: String }],
    steps: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        type: {
          type: String,
          enum: ["course", "project", "reading", "video", "quiz", "practice"],
          required: true,
        },
        resourceId: { type: Schema.Types.ObjectId },
        resourceUrl: { type: String },
        estimatedTime: { type: Number, required: true },
        isRequired: { type: Boolean, default: true },
        order: { type: Number, required: true },
      },
    ],
    tags: [{ type: String }],
    isPublic: { type: Boolean, default: true },
    enrolledUsers: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        enrolledAt: { type: Date, default: Date.now },
        progress: { type: Number, default: 0 },
        completedSteps: [{ type: String }],
        lastAccessedAt: { type: Date, default: Date.now },
        certificateIssued: { type: Boolean, default: false },
        certificateIssuedAt: { type: Date },
      },
    ],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
)

LearningPathSchema.index({ title: 1 })
LearningPathSchema.index({ creator: 1 })
LearningPathSchema.index({ category: 1, difficulty: 1 })
LearningPathSchema.index({ "enrolledUsers.user": 1 })
LearningPathSchema.index({ rating: -1 })

export const LearningPath = mongoose.model<ILearningPath>("LearningPath", LearningPathSchema)

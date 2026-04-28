import mongoose, { Schema, type Document } from "mongoose"

export interface ITeachLog extends Document {
  teacher: mongoose.Types.ObjectId
  title: string
  description: string
  category: string
  tags: string[]
  content: {
    type: "text" | "video" | "code" | "image" | "link"
    data: string
    metadata?: any
  }[]
  visibility: "public" | "private" | "followers"
  likes: mongoose.Types.ObjectId[]
  comments: Array<{
    user: mongoose.Types.ObjectId
    content: string
    createdAt: Date
    likes: mongoose.Types.ObjectId[]
    replies: Array<{
      user: mongoose.Types.ObjectId
      content: string
      createdAt: Date
      likes: mongoose.Types.ObjectId[]
    }>
  }>
  shares: Array<{
    user: mongoose.Types.ObjectId
    platform: string
    sharedAt: Date
  }>
  views: number
  engagement: {
    totalLikes: number
    totalComments: number
    totalShares: number
    totalViews: number
  }
  createdAt: Date
  updatedAt: Date
}

const TeachLogSchema = new Schema<ITeachLog>(
  {
    teacher: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    tags: [{ type: String }],
    content: [
      {
        type: {
          type: String,
          enum: ["text", "video", "code", "image", "link"],
          required: true,
        },
        data: { type: String, required: true },
        metadata: { type: Schema.Types.Mixed },
      },
    ],
    visibility: {
      type: String,
      enum: ["public", "private", "followers"],
      default: "public",
    },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    comments: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        replies: [
          {
            user: { type: Schema.Types.ObjectId, ref: "User" },
            content: { type: String, required: true },
            createdAt: { type: Date, default: Date.now },
            likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
          },
        ],
      },
    ],
    shares: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        platform: { type: String, required: true },
        sharedAt: { type: Date, default: Date.now },
      },
    ],
    views: { type: Number, default: 0 },
    engagement: {
      totalLikes: { type: Number, default: 0 },
      totalComments: { type: Number, default: 0 },
      totalShares: { type: Number, default: 0 },
      totalViews: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
)

TeachLogSchema.index({ teacher: 1 })
TeachLogSchema.index({ category: 1 })
TeachLogSchema.index({ tags: 1 })
TeachLogSchema.index({ createdAt: -1 })
TeachLogSchema.index({ "engagement.totalLikes": -1 })

export const TeachLog = mongoose.model<ITeachLog>("TeachLog", TeachLogSchema)

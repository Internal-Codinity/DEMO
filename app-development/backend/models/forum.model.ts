import mongoose, { Schema, type Document } from "mongoose"

export interface IForum extends Document {
  title: string
  description: string
  category: string
  author: mongoose.Types.ObjectId
  content: string
  tags: string[]
  isPinned: boolean
  isLocked: boolean
  views: number
  likes: mongoose.Types.ObjectId[]
  replies: Array<{
    author: mongoose.Types.ObjectId
    content: string
    likes: mongoose.Types.ObjectId[]
    isAccepted: boolean
    createdAt: Date
    updatedAt: Date
    replies: Array<{
      author: mongoose.Types.ObjectId
      content: string
      likes: mongoose.Types.ObjectId[]
      createdAt: Date
    }>
  }>
  lastActivity: Date
  lastReplyBy?: mongoose.Types.ObjectId
  replyCount: number
  acceptedReply?: string
  moderationStatus: "approved" | "pending" | "rejected"
  moderatedBy?: mongoose.Types.ObjectId
  moderatedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const ForumSchema = new Schema<IForum>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    isPinned: { type: Boolean, default: false },
    isLocked: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    replies: [
      {
        author: { type: Schema.Types.ObjectId, ref: "User", required: true },
        content: { type: String, required: true },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        isAccepted: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now },
        replies: [
          {
            author: { type: Schema.Types.ObjectId, ref: "User", required: true },
            content: { type: String, required: true },
            likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
            createdAt: { type: Date, default: Date.now },
          },
        ],
      },
    ],
    lastActivity: { type: Date, default: Date.now },
    lastReplyBy: { type: Schema.Types.ObjectId, ref: "User" },
    replyCount: { type: Number, default: 0 },
    acceptedReply: { type: String },
    moderationStatus: {
      type: String,
      enum: ["approved", "pending", "rejected"],
      default: "approved",
    },
    moderatedBy: { type: Schema.Types.ObjectId, ref: "User" },
    moderatedAt: { type: Date },
  },
  { timestamps: true },
)

ForumSchema.index({ category: 1, lastActivity: -1 })
ForumSchema.index({ author: 1 })
ForumSchema.index({ tags: 1 })
ForumSchema.index({ isPinned: -1, lastActivity: -1 })

export const Forum = mongoose.model<IForum>("Forum", ForumSchema)

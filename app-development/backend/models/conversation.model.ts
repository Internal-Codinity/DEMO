import mongoose, { Schema, type Document } from "mongoose"

export interface IConversation extends Document {
  participants: Array<{
    user: mongoose.Types.ObjectId
    role: "admin" | "member"
    joinedAt: Date
    lastReadAt: Date
    notifications: boolean
  }>
  type: "direct" | "group" | "channel"
  name?: string
  description?: string
  avatar?: string
  isPrivate: boolean
  lastMessage?: mongoose.Types.ObjectId
  lastActivity: Date
  messageCount: number
  settings: {
    allowFileSharing: boolean
    allowCodeSharing: boolean
    moderationEnabled: boolean
  }
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const ConversationSchema = new Schema<IConversation>(
  {
    participants: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        role: { type: String, enum: ["admin", "member"], default: "member" },
        joinedAt: { type: Date, default: Date.now },
        lastReadAt: { type: Date, default: Date.now },
        notifications: { type: Boolean, default: true },
      },
    ],
    type: {
      type: String,
      enum: ["direct", "group", "channel"],
      required: true,
    },
    name: { type: String },
    description: { type: String },
    avatar: { type: String },
    isPrivate: { type: Boolean, default: true },
    lastMessage: { type: Schema.Types.ObjectId, ref: "Message" },
    lastActivity: { type: Date, default: Date.now },
    messageCount: { type: Number, default: 0 },
    settings: {
      allowFileSharing: { type: Boolean, default: true },
      allowCodeSharing: { type: Boolean, default: true },
      moderationEnabled: { type: Boolean, default: false },
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
)

ConversationSchema.index({ "participants.user": 1 })
ConversationSchema.index({ type: 1, isPrivate: 1 })
ConversationSchema.index({ lastActivity: -1 })

export const Conversation = mongoose.model<IConversation>("Conversation", ConversationSchema)

import mongoose, { Schema, type Document } from "mongoose"

export interface IMessage extends Document {
  conversation: mongoose.Types.ObjectId
  sender: mongoose.Types.ObjectId
  content: string
  type: "text" | "image" | "file" | "code" | "system"
  attachments?: Array<{
    filename: string
    url: string
    size: number
    mimeType: string
  }>
  reactions: Array<{
    user: mongoose.Types.ObjectId
    emoji: string
    createdAt: Date
  }>
  replyTo?: mongoose.Types.ObjectId
  isEdited: boolean
  editHistory?: Array<{
    content: string
    editedAt: Date
  }>
  isDeleted: boolean
  deletedAt?: Date
  readBy: Array<{
    user: mongoose.Types.ObjectId
    readAt: Date
  }>
  createdAt: Date
  updatedAt: Date
}

const MessageSchema = new Schema<IMessage>(
  {
    conversation: { type: Schema.Types.ObjectId, ref: "Conversation", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    type: {
      type: String,
      enum: ["text", "image", "file", "code", "system"],
      default: "text",
    },
    attachments: [
      {
        filename: { type: String, required: true },
        url: { type: String, required: true },
        size: { type: Number, required: true },
        mimeType: { type: String, required: true },
      },
    ],
    reactions: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        emoji: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    replyTo: { type: Schema.Types.ObjectId, ref: "Message" },
    isEdited: { type: Boolean, default: false },
    editHistory: [
      {
        content: { type: String, required: true },
        editedAt: { type: Date, default: Date.now },
      },
    ],
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date },
    readBy: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        readAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
)

MessageSchema.index({ conversation: 1, createdAt: -1 })
MessageSchema.index({ sender: 1 })
MessageSchema.index({ "readBy.user": 1 })

export const Message = mongoose.model<IMessage>("Message", MessageSchema)

import mongoose, { Schema, type Document } from "mongoose"

export interface ILivestream extends Document {
  _id: string
  title: string
  description: string
  streamer: string
  thumbnail: string
  status: "scheduled" | "live" | "ended" | "cancelled"
  scheduledFor: Date
  startedAt?: Date
  endedAt?: Date
  streamUrl: string
  chatEnabled: boolean
  viewerCount: number
  maxViewers: number
  category: string
  tags: string[]
  language: string
  isRecorded: boolean
  recordingUrl?: string
  chat: Array<{
    user: string
    message: string
    timestamp: Date
    type: "message" | "system" | "moderator"
  }>
  moderators: string[]
  bannedUsers: string[]
  settings: {
    allowChat: boolean
    subscribersOnly: boolean
    slowMode: number
    autoModeration: boolean
  }
  analytics: {
    totalViews: number
    averageWatchTime: number
    peakViewers: number
    chatMessages: number
  }
  createdAt: Date
  updatedAt: Date
}

const LivestreamSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    streamer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    thumbnail: { type: String, default: "" },
    status: { type: String, enum: ["scheduled", "live", "ended", "cancelled"], default: "scheduled" },
    scheduledFor: { type: Date, required: true },
    startedAt: { type: Date },
    endedAt: { type: Date },
    streamUrl: { type: String, required: true },
    chatEnabled: { type: Boolean, default: true },
    viewerCount: { type: Number, default: 0 },
    maxViewers: { type: Number, default: 0 },
    category: { type: String, required: true },
    tags: [{ type: String }],
    language: { type: String, default: "en" },
    isRecorded: { type: Boolean, default: false },
    recordingUrl: { type: String },
    chat: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        message: { type: String },
        timestamp: { type: Date, default: Date.now },
        type: { type: String, enum: ["message", "system", "moderator"], default: "message" },
      },
    ],
    moderators: [{ type: Schema.Types.ObjectId, ref: "User" }],
    bannedUsers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    settings: {
      allowChat: { type: Boolean, default: true },
      subscribersOnly: { type: Boolean, default: false },
      slowMode: { type: Number, default: 0 },
      autoModeration: { type: Boolean, default: true },
    },
    analytics: {
      totalViews: { type: Number, default: 0 },
      averageWatchTime: { type: Number, default: 0 },
      peakViewers: { type: Number, default: 0 },
      chatMessages: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  },
)

export const Livestream = mongoose.model<ILivestream>("Livestream", LivestreamSchema)

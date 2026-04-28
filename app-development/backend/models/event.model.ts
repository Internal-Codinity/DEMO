import mongoose, { Schema, type Document } from "mongoose"

export interface IEvent extends Document {
  _id: string
  title: string
  description: string
  organizer: string
  type: "workshop" | "webinar" | "conference" | "meetup" | "hackathon"
  startDate: Date
  endDate: Date
  timezone: string
  location: {
    type: "online" | "offline" | "hybrid"
    address?: string
    city?: string
    country?: string
    meetingUrl?: string
  }
  capacity: number
  attendees: string[]
  waitlist: string[]
  price: number
  currency: string
  tags: string[]
  category: string
  level: "beginner" | "intermediate" | "advanced"
  status: "upcoming" | "live" | "completed" | "cancelled"
  thumbnail: string
  agenda: Array<{
    time: string
    title: string
    speaker: string
    duration: number
  }>
  speakers: Array<{
    name: string
    bio: string
    avatar: string
    social: {
      twitter?: string
      linkedin?: string
      github?: string
    }
  }>
  resources: Array<{
    title: string
    url: string
    type: string
  }>
  recording: {
    url?: string
    available: boolean
    duration?: number
  }
  createdAt: Date
  updatedAt: Date
}

const EventSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    organizer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["workshop", "webinar", "conference", "meetup", "hackathon"], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    timezone: { type: String, default: "UTC" },
    location: {
      type: { type: String, enum: ["online", "offline", "hybrid"], required: true },
      address: { type: String },
      city: { type: String },
      country: { type: String },
      meetingUrl: { type: String },
    },
    capacity: { type: Number, default: 100 },
    attendees: [{ type: Schema.Types.ObjectId, ref: "User" }],
    waitlist: [{ type: Schema.Types.ObjectId, ref: "User" }],
    price: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
    tags: [{ type: String }],
    category: { type: String, required: true },
    level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    status: { type: String, enum: ["upcoming", "live", "completed", "cancelled"], default: "upcoming" },
    thumbnail: { type: String, default: "" },
    agenda: [
      {
        time: { type: String },
        title: { type: String },
        speaker: { type: String },
        duration: { type: Number },
      },
    ],
    speakers: [
      {
        name: { type: String },
        bio: { type: String },
        avatar: { type: String },
        social: {
          twitter: { type: String },
          linkedin: { type: String },
          github: { type: String },
        },
      },
    ],
    resources: [
      {
        title: { type: String },
        url: { type: String },
        type: { type: String },
      },
    ],
    recording: {
      url: { type: String },
      available: { type: Boolean, default: false },
      duration: { type: Number },
    },
  },
  {
    timestamps: true,
  },
)

export const Event = mongoose.model<IEvent>("Event", EventSchema)

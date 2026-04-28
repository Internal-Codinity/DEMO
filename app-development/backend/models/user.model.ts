import mongoose, { Schema, type Document } from "mongoose"

export interface IUser extends Document {
  _id: string
  name: string
  email: string
  password: string
  avatar: string
  bio: string
  role: "student" | "instructor" | "admin"
  skills: string[]
  experience: string
  location: string
  github: string
  linkedin: string
  twitter: string
  website: string
  isVerified: boolean
  reputation: number
  badges: string[]
  coursesCreated: string[]
  coursesEnrolled: string[]
  followers: string[]
  following: string[]
  createdAt: Date
  updatedAt: Date
  lastActive: Date
  preferences: {
    notifications: boolean
    emailUpdates: boolean
    theme: "light" | "dark"
    language: string
  }
  subscription: {
    plan: "free" | "pro" | "enterprise"
    status: "active" | "inactive" | "cancelled"
    expiresAt: Date
  }
}

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, default: "" },
    bio: { type: String, default: "" },
    role: { type: String, enum: ["student", "instructor", "admin"], default: "student" },
    skills: [{ type: String }],
    experience: { type: String, default: "" },
    location: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    website: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    reputation: { type: Number, default: 0 },
    badges: [{ type: Schema.Types.ObjectId, ref: "Badge" }],
    coursesCreated: [{ type: Schema.Types.ObjectId, ref: "Course" }],
    coursesEnrolled: [{ type: Schema.Types.ObjectId, ref: "Course" }],
    followers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    following: [{ type: Schema.Types.ObjectId, ref: "User" }],
    lastActive: { type: Date, default: Date.now },
    preferences: {
      notifications: { type: Boolean, default: true },
      emailUpdates: { type: Boolean, default: true },
      theme: { type: String, enum: ["light", "dark"], default: "light" },
      language: { type: String, default: "en" },
    },
    subscription: {
      plan: { type: String, enum: ["free", "pro", "enterprise"], default: "free" },
      status: { type: String, enum: ["active", "inactive", "cancelled"], default: "active" },
      expiresAt: { type: Date },
    },
  },
  {
    timestamps: true,
  },
)

export const User = mongoose.model<IUser>("User", UserSchema)

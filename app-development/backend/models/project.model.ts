import mongoose, { Schema, type Document } from "mongoose"

export interface IProject extends Document {
  _id: string
  title: string
  description: string
  owner: string
  collaborators: Array<{
    user: string
    role: "owner" | "admin" | "contributor" | "viewer"
    joinedAt: Date
  }>
  repository: {
    url: string
    branch: string
    isPrivate: boolean
  }
  techStack: string[]
  category: string
  tags: string[]
  difficulty: "beginner" | "intermediate" | "advanced"
  status: "planning" | "in-progress" | "completed" | "on-hold" | "cancelled"
  progress: number
  milestones: Array<{
    title: string
    description: string
    dueDate: Date
    status: "pending" | "in-progress" | "completed"
    assignees: string[]
  }>
  tasks: Array<{
    title: string
    description: string
    assignee: string
    status: "todo" | "in-progress" | "review" | "done"
    priority: "low" | "medium" | "high" | "urgent"
    dueDate: Date
    createdAt: Date
  }>
  resources: Array<{
    title: string
    url: string
    type: string
  }>
  likes: string[]
  views: number
  forks: string[]
  isPublic: boolean
  license: string
  createdAt: Date
  updatedAt: Date
}

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    collaborators: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["owner", "admin", "contributor", "viewer"], default: "contributor" },
        joinedAt: { type: Date, default: Date.now },
      },
    ],
    repository: {
      url: { type: String },
      branch: { type: String, default: "main" },
      isPrivate: { type: Boolean, default: false },
    },
    techStack: [{ type: String }],
    category: { type: String, required: true },
    tags: [{ type: String }],
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    status: {
      type: String,
      enum: ["planning", "in-progress", "completed", "on-hold", "cancelled"],
      default: "planning",
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    milestones: [
      {
        title: { type: String },
        description: { type: String },
        dueDate: { type: Date },
        status: { type: String, enum: ["pending", "in-progress", "completed"], default: "pending" },
        assignees: [{ type: Schema.Types.ObjectId, ref: "User" }],
      },
    ],
    tasks: [
      {
        title: { type: String },
        description: { type: String },
        assignee: { type: Schema.Types.ObjectId, ref: "User" },
        status: { type: String, enum: ["todo", "in-progress", "review", "done"], default: "todo" },
        priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
        dueDate: { type: Date },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    resources: [
      {
        title: { type: String },
        url: { type: String },
        type: { type: String },
      },
    ],
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    views: { type: Number, default: 0 },
    forks: [{ type: Schema.Types.ObjectId, ref: "User" }],
    isPublic: { type: Boolean, default: true },
    license: { type: String, default: "MIT" },
  },
  {
    timestamps: true,
  },
)

export const Project = mongoose.model<IProject>("Project", ProjectSchema)

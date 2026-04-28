import mongoose, { Schema, type Document } from "mongoose"

export interface ICodeSnippet extends Document {
  _id: string
  title: string
  description: string
  author: string
  code: string
  language: string
  tags: string[]
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  isPublic: boolean
  likes: string[]
  bookmarks: string[]
  views: number
  forks: Array<{
    user: string
    forkedAt: Date
    changes: string
  }>
  comments: Array<{
    user: string
    content: string
    createdAt: Date
    likes: string[]
  }>
  version: number
  history: Array<{
    version: number
    code: string
    changes: string
    updatedAt: Date
  }>
  dependencies: string[]
  output?: string
  executionTime?: number
  memoryUsage?: number
  createdAt: Date
  updatedAt: Date
}

const CodeSnippetSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    code: { type: String, required: true },
    language: { type: String, required: true },
    tags: [{ type: String }],
    category: { type: String, required: true },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    isPublic: { type: Boolean, default: true },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    bookmarks: [{ type: Schema.Types.ObjectId, ref: "User" }],
    views: { type: Number, default: 0 },
    forks: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        forkedAt: { type: Date, default: Date.now },
        changes: { type: String },
      },
    ],
    comments: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        content: { type: String },
        createdAt: { type: Date, default: Date.now },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
      },
    ],
    version: { type: Number, default: 1 },
    history: [
      {
        version: { type: Number },
        code: { type: String },
        changes: { type: String },
        updatedAt: { type: Date },
      },
    ],
    dependencies: [{ type: String }],
    output: { type: String },
    executionTime: { type: Number },
    memoryUsage: { type: Number },
  },
  {
    timestamps: true,
  },
)

export const CodeSnippet = mongoose.model<ICodeSnippet>("CodeSnippet", CodeSnippetSchema)

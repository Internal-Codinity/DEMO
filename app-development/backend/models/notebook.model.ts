import mongoose, { Schema, type Document } from "mongoose"

export interface INotebook extends Document {
  _id: string
  title: string
  description: string
  author: string
  content: Array<{
    id: string
    type: "markdown" | "code" | "output" | "image" | "video"
    content: string
    language?: string
    output?: string
    metadata?: any
  }>
  tags: string[]
  category: string
  isPublic: boolean
  collaborators: Array<{
    user: string
    role: "editor" | "viewer"
    addedAt: Date
  }>
  version: number
  history: Array<{
    version: number
    content: any
    changes: string
    updatedBy: string
    updatedAt: Date
  }>
  likes: string[]
  bookmarks: string[]
  views: number
  forks: Array<{
    user: string
    forkedAt: Date
  }>
  comments: Array<{
    user: string
    content: string
    cellId?: string
    createdAt: Date
    replies: Array<{
      user: string
      content: string
      createdAt: Date
    }>
  }>
  createdAt: Date
  updatedAt: Date
}

const NotebookSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: [
      {
        id: { type: String, required: true },
        type: { type: String, enum: ["markdown", "code", "output", "image", "video"], required: true },
        content: { type: String, required: true },
        language: { type: String },
        output: { type: String },
        metadata: { type: Schema.Types.Mixed },
      },
    ],
    tags: [{ type: String }],
    category: { type: String, required: true },
    isPublic: { type: Boolean, default: true },
    collaborators: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["editor", "viewer"], default: "viewer" },
        addedAt: { type: Date, default: Date.now },
      },
    ],
    version: { type: Number, default: 1 },
    history: [
      {
        version: { type: Number },
        content: { type: Schema.Types.Mixed },
        changes: { type: String },
        updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
        updatedAt: { type: Date },
      },
    ],
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    bookmarks: [{ type: Schema.Types.ObjectId, ref: "User" }],
    views: { type: Number, default: 0 },
    forks: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        forkedAt: { type: Date, default: Date.now },
      },
    ],
    comments: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        content: { type: String },
        cellId: { type: String },
        createdAt: { type: Date, default: Date.now },
        replies: [
          {
            user: { type: Schema.Types.ObjectId, ref: "User" },
            content: { type: String },
            createdAt: { type: Date, default: Date.now },
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  },
)

export const Notebook = mongoose.model<INotebook>("Notebook", NotebookSchema)

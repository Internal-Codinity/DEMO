import mongoose, { Schema, type Document } from "mongoose"

export interface ICourse extends Document {
  _id: string
  title: string
  description: string
  instructor: string
  thumbnail: string
  price: number
  currency: string
  level: "beginner" | "intermediate" | "advanced"
  category: string
  tags: string[]
  duration: number
  language: string
  status: "draft" | "published" | "archived"
  enrollmentCount: number
  rating: number
  reviewCount: number
  chapters: Array<{
    id: string
    title: string
    description: string
    duration: number
    videoUrl: string
    resources: Array<{
      title: string
      url: string
      type: string
    }>
    quiz: Array<{
      question: string
      options: string[]
      correctAnswer: number
    }>
  }>
  requirements: string[]
  learningOutcomes: string[]
  targetAudience: string[]
  createdAt: Date
  updatedAt: Date
  publishedAt: Date
  lastUpdated: Date
}

const CourseSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: Schema.Types.ObjectId, ref: "User", required: true },
    thumbnail: { type: String, default: "" },
    price: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
    level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    category: { type: String, required: true },
    tags: [{ type: String }],
    duration: { type: Number, default: 0 },
    language: { type: String, default: "en" },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    enrollmentCount: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    chapters: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String },
        duration: { type: Number, default: 0 },
        videoUrl: { type: String },
        resources: [
          {
            title: { type: String },
            url: { type: String },
            type: { type: String },
          },
        ],
        quiz: [
          {
            question: { type: String },
            options: [{ type: String }],
            correctAnswer: { type: Number },
          },
        ],
      },
    ],
    requirements: [{ type: String }],
    learningOutcomes: [{ type: String }],
    targetAudience: [{ type: String }],
    publishedAt: { type: Date },
    lastUpdated: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  },
)

export const Course = mongoose.model<ICourse>("Course", CourseSchema)

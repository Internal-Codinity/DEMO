import mongoose, { Schema, type Document } from "mongoose"

export interface ITechStack extends Document {
  name: string
  description: string
  category: "frontend" | "backend" | "database" | "devops" | "mobile" | "ai_ml" | "blockchain" | "other"
  icon: string
  color: string
  difficulty: "beginner" | "intermediate" | "advanced" | "expert"
  popularity: number
  jobMarketDemand: number
  averageSalary: number
  learningResources: Array<{
    title: string
    url: string
    type: "documentation" | "tutorial" | "course" | "book" | "video"
    difficulty: "beginner" | "intermediate" | "advanced"
    isFree: boolean
  }>
  relatedTechnologies: mongoose.Types.ObjectId[]
  prerequisites: mongoose.Types.ObjectId[]
  tags: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const TechStackSchema = new Schema<ITechStack>(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["frontend", "backend", "database", "devops", "mobile", "ai_ml", "blockchain", "other"],
      required: true,
    },
    icon: { type: String, required: true },
    color: { type: String, default: "#3B82F6" },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      default: "beginner",
    },
    popularity: { type: Number, default: 0, min: 0, max: 100 },
    jobMarketDemand: { type: Number, default: 0, min: 0, max: 100 },
    averageSalary: { type: Number, default: 0 },
    learningResources: [
      {
        title: { type: String, required: true },
        url: { type: String, required: true },
        type: {
          type: String,
          enum: ["documentation", "tutorial", "course", "book", "video"],
          required: true,
        },
        difficulty: {
          type: String,
          enum: ["beginner", "intermediate", "advanced"],
          default: "beginner",
        },
        isFree: { type: Boolean, default: true },
      },
    ],
    relatedTechnologies: [{ type: Schema.Types.ObjectId, ref: "TechStack" }],
    prerequisites: [{ type: Schema.Types.ObjectId, ref: "TechStack" }],
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

TechStackSchema.index({ name: 1 })
TechStackSchema.index({ category: 1, difficulty: 1 })
TechStackSchema.index({ popularity: -1 })
TechStackSchema.index({ tags: 1 })

export const TechStack = mongoose.model<ITechStack>("TechStack", TechStackSchema)

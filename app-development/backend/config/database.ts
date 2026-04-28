import mongoose from "mongoose"

export const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/teach_in_public")
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error("Database connection error:", error)
    process.exit(1)
  }
}

export const dbConfig = {
  uri: process.env.MONGODB_URI || "mongodb://localhost:27017/teach_in_public",
  options: {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
}

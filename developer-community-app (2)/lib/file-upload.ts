export interface FileUploadConfig {
  maxSize: number // in MB
  allowedTypes: string[]
  maxFiles: number
}

export interface UploadResult {
  success: boolean
  url?: string
  error?: string
}

export const defaultConfig: FileUploadConfig = {
  maxSize: 10,
  allowedTypes: ["image/*", "video/*", "application/pdf", "text/*"],
  maxFiles: 5,
}

export const validateFile = (file: File, config: FileUploadConfig = defaultConfig): boolean => {
  // Check file size
  if (file.size > config.maxSize * 1024 * 1024) {
    throw new Error(`File size exceeds ${config.maxSize}MB limit`)
  }

  // Check file type
  const isAllowed = config.allowedTypes.some((type) => {
    if (type.endsWith("/*")) {
      const baseType = type.replace("/*", "")
      return file.type.startsWith(baseType)
    }
    return file.type === type
  })

  if (!isAllowed) {
    throw new Error("File type not allowed")
  }

  return true
}

export const uploadFile = async (file: File): Promise<UploadResult> => {
  try {
    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real implementation, you would upload to your storage service
    const url = URL.createObjectURL(file)

    return {
      success: true,
      url,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Upload failed",
    }
  }
}

export const uploadMultipleFiles = async (files: File[]): Promise<UploadResult[]> => {
  const uploadPromises = files.map((file) => uploadFile(file))
  return Promise.all(uploadPromises)
}

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes"

  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export const getFileType = (file: File): "image" | "video" | "document" | "other" => {
  if (file.type.startsWith("image/")) return "image"
  if (file.type.startsWith("video/")) return "video"
  if (file.type.includes("pdf") || file.type.includes("document") || file.type.includes("text")) {
    return "document"
  }
  return "other"
}

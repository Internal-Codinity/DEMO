import { toast } from "@/components/ui/use-toast"

type NotificationType = "default" | "success" | "error" | "warning" | "info"

interface NotificationOptions {
  title?: string
  description: string
  type?: NotificationType
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
  id?: string
}

/**
 * Utility function to show notifications throughout the application
 * Can be used from anywhere in the frontend or backend (in Server Actions)
 */
export const showNotification = ({
  title,
  description,
  type = "default",
  duration = 5000,
  action,
  id,
}: NotificationOptions) => {
  // Map type to variant
  const variantMap: Record<NotificationType, "default" | "destructive" | "success" | "warning" | "info"> = {
    default: "default",
    success: "success",
    error: "destructive",
    warning: "warning",
    info: "info",
  }

  // Show the toast notification
  toast({
    title,
    description,
    variant: variantMap[type],
    duration,
    action: action
      ? {
          label: action.label,
          onClick: action.onClick,
        }
      : undefined,
    id,
  })

  // If we're in a server context, also store the notification for retrieval later
  if (typeof window === "undefined") {
    // In a real app, you might store this in a database or cache
    // For now, we'll just log it
    console.log("Server notification:", { title, description, type })
  }
}

/**
 * Add a notification to the user's notification center
 * This would typically be stored in a database
 */
export const addNotificationToCenter = async (
  userId: string,
  notification: {
    title: string
    body: string
    link?: string
    type?: "like" | "comment" | "follow" | "mention" | "system"
  },
) => {
  // In a real app, this would be an API call or database operation
  console.log(`Adding notification for user ${userId}:`, notification)

  // Example implementation with fetch to an API route
  // const response = await fetch('/api/notifications', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     userId,
  //     notification,
  //   }),
  // })
  // return response.json()

  // For now, just return a mock success response
  return {
    success: true,
    notification: {
      id: `notification-${Date.now()}`,
      createdAt: new Date().toISOString(),
      read: false,
      ...notification,
    },
  }
}

/**
 * Send an email notification
 */
export const sendEmailNotification = async (email: string, subject: string, body: string) => {
  // In a real app, this would call your email service
  console.log(`Sending email to ${email}:`, { subject, body })

  // Example implementation
  // const response = await fetch('/api/email', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     email,
  //     subject,
  //     body,
  //   }),
  // })
  // return response.json()

  // For now, just return a mock success response
  return {
    success: true,
    messageId: `email-${Date.now()}`,
  }
}

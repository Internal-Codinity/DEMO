export interface Notification {
  id: string
  type: "comment" | "like" | "follow" | "mention" | "event" | "code" | "system"
  title: string
  message: string
  read: boolean
  createdAt: Date
  actionUrl?: string
  avatar?: string
  metadata?: Record<string, any>
}

// Mock data for notifications
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "comment",
    title: "New comment on your post",
    message: "John Doe commented on 'Building a React Component Library'",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    actionUrl: "/community/1/posts/123",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "2",
    type: "like",
    title: "Your post was liked",
    message: "Sarah Wilson and 5 others liked your post",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    actionUrl: "/community/1/posts/124",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "3",
    type: "follow",
    title: "New follower",
    message: "Mike Johnson started following you",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    actionUrl: "/profile/mike-johnson",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "4",
    type: "mention",
    title: "You were mentioned",
    message: "Alex mentioned you in a discussion about TypeScript",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    actionUrl: "/community/2/discussions/456",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "5",
    type: "event",
    title: "Upcoming event reminder",
    message: "React Workshop starts in 1 hour",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    actionUrl: "/events/react-workshop",
  },
]

export async function getNotifications(): Promise<Notification[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockNotifications
}

export async function markAsRead(id: string): Promise<void> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 200))
  const notification = mockNotifications.find((n) => n.id === id)
  if (notification) {
    notification.read = true
  }
}

export async function markAllAsRead(): Promise<void> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 300))
  mockNotifications.forEach((n) => (n.read = true))
}

export async function deleteNotification(id: string): Promise<void> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 200))
  const index = mockNotifications.findIndex((n) => n.id === id)
  if (index > -1) {
    mockNotifications.splice(index, 1)
  }
}

export async function createNotification(notification: Omit<Notification, "id" | "createdAt">): Promise<Notification> {
  const newNotification: Notification = {
    ...notification,
    id: Date.now().toString(),
    createdAt: new Date(),
  }
  mockNotifications.unshift(newNotification)
  return newNotification
}

export function getUnreadCount(): number {
  return mockNotifications.filter((n) => !n.read).length
}

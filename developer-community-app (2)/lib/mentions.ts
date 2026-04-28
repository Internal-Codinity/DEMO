export interface User {
  id: string
  name: string
  username: string
  avatar?: string
  role?: string
  email?: string
}

export interface Mention {
  id: string
  userId: string
  username: string
  position: number
  length: number
}

export const extractMentions = (text: string): Mention[] => {
  const mentionRegex = /@(\w+)/g
  const mentions: Mention[] = []
  let match

  while ((match = mentionRegex.exec(text)) !== null) {
    mentions.push({
      id: Math.random().toString(36).substring(2, 9),
      userId: "", // This would be resolved from username
      username: match[1],
      position: match.index,
      length: match[0].length,
    })
  }

  return mentions
}

export const resolveMentions = (mentions: Mention[], users: User[]): Mention[] => {
  return mentions
    .map((mention) => {
      const user = users.find((u) => u.username === mention.username)
      return {
        ...mention,
        userId: user?.id || "",
      }
    })
    .filter((mention) => mention.userId !== "")
}

export const formatTextWithMentions = (text: string, users: User[]): string => {
  const mentions = extractMentions(text)
  const resolvedMentions = resolveMentions(mentions, users)

  let formattedText = text

  // Replace mentions with formatted versions (from end to start to maintain positions)
  resolvedMentions.reverse().forEach((mention) => {
    const user = users.find((u) => u.id === mention.userId)
    if (user) {
      const replacement = `<span class="mention" data-user-id="${user.id}">@${user.username}</span>`
      formattedText =
        formattedText.substring(0, mention.position) +
        replacement +
        formattedText.substring(mention.position + mention.length)
    }
  })

  return formattedText
}

export const getMentionedUsers = (text: string, users: User[]): User[] => {
  const mentions = extractMentions(text)
  const mentionedUsers: User[] = []

  mentions.forEach((mention) => {
    const user = users.find((u) => u.username === mention.username)
    if (user && !mentionedUsers.find((u) => u.id === user.id)) {
      mentionedUsers.push(user)
    }
  })

  return mentionedUsers
}

export const validateMention = (username: string, users: User[]): boolean => {
  return users.some((user) => user.username === username)
}

export const searchUsers = (query: string, users: User[]): User[] => {
  const lowercaseQuery = query.toLowerCase()

  return users
    .filter(
      (user) =>
        user.name.toLowerCase().includes(lowercaseQuery) ||
        user.username.toLowerCase().includes(lowercaseQuery) ||
        user.email?.toLowerCase().includes(lowercaseQuery),
    )
    .sort((a, b) => {
      // Prioritize exact username matches
      if (a.username.toLowerCase() === lowercaseQuery) return -1
      if (b.username.toLowerCase() === lowercaseQuery) return 1

      // Then prioritize username starts with query
      if (a.username.toLowerCase().startsWith(lowercaseQuery)) return -1
      if (b.username.toLowerCase().startsWith(lowercaseQuery)) return 1

      // Then prioritize name starts with query
      if (a.name.toLowerCase().startsWith(lowercaseQuery)) return -1
      if (b.name.toLowerCase().startsWith(lowercaseQuery)) return 1

      // Finally sort alphabetically
      return a.name.localeCompare(b.name)
    })
}

export const createMentionNotification = (
  mentionedUser: User,
  mentioningUser: User,
  content: string,
  context: {
    type: "post" | "comment" | "message"
    id: string
    url: string
  },
) => {
  return {
    id: Math.random().toString(36).substring(2, 9),
    type: "mention" as const,
    userId: mentionedUser.id,
    title: `${mentioningUser.name} mentioned you`,
    message: content.length > 100 ? content.substring(0, 100) + "..." : content,
    data: {
      mentioningUserId: mentioningUser.id,
      mentioningUserName: mentioningUser.name,
      contextType: context.type,
      contextId: context.id,
      contextUrl: context.url,
    },
    createdAt: new Date().toISOString(),
    read: false,
  }
}

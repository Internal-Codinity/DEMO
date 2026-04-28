export interface SearchResult {
  id: string
  type: "post" | "comment" | "community" | "user" | "code"
  title: string
  excerpt: string
  content?: string
  url: string
  author?: {
    id: string
    name: string
    avatar?: string
  }
  community?: string
  createdAt?: Date
  stats?: {
    likes?: number
    comments?: number
    members?: number
    views?: number
  }
  tags?: string[]
  highlighted?: string[]
}

export interface SearchResponse {
  results: SearchResult[]
  total: number
  page: number
  hasMore: boolean
}

// Mock search data
const mockSearchResults: SearchResult[] = [
  {
    id: "1",
    type: "post",
    title: "Building a React Component Library with TypeScript",
    excerpt: "Learn how to create reusable components with proper TypeScript definitions and documentation.",
    url: "/community/react-developers/posts/1",
    author: {
      id: "user1",
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    community: "React Developers",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    stats: {
      likes: 45,
      comments: 12,
      views: 234,
    },
    tags: ["react", "typescript", "components"],
  },
  {
    id: "2",
    type: "community",
    title: "TypeScript Hub",
    excerpt:
      "A community for TypeScript developers to share knowledge, best practices, and discuss the latest features.",
    url: "/community/typescript-hub",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    stats: {
      members: 1250,
      views: 5600,
    },
    tags: ["typescript", "javascript", "programming"],
  },
  {
    id: "3",
    type: "user",
    title: "Sarah Wilson",
    excerpt: "Full-stack developer specializing in React and Node.js. Open source contributor.",
    url: "/profile/sarah-wilson",
    author: {
      id: "user2",
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    stats: {
      views: 890,
    },
  },
  {
    id: "4",
    type: "code",
    title: "Custom React Hook for API Calls",
    excerpt: "A reusable hook that handles loading states, error handling, and caching for API requests.",
    url: "/community/react-developers/code/4",
    author: {
      id: "user3",
      name: "Mike Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    community: "React Developers",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
    stats: {
      likes: 23,
      comments: 8,
    },
    tags: ["react", "hooks", "api"],
  },
  {
    id: "5",
    type: "post",
    title: "TypeScript 5.0 New Features Overview",
    excerpt: "Exploring the latest features in TypeScript 5.0 including decorators, const assertions, and more.",
    url: "/community/typescript-hub/posts/5",
    author: {
      id: "user4",
      name: "Alex Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    community: "TypeScript Hub",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
    stats: {
      likes: 67,
      comments: 19,
      views: 456,
    },
    tags: ["typescript", "features", "update"],
  },
]

export async function searchContent(
  query: string,
  type = "all",
  community = "",
  page = 1,
  limit = 20,
): Promise<SearchResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  let filteredResults = mockSearchResults

  // Filter by search query
  if (query.trim()) {
    const searchTerm = query.toLowerCase()
    filteredResults = filteredResults.filter(
      (result) =>
        result.title.toLowerCase().includes(searchTerm) ||
        result.excerpt.toLowerCase().includes(searchTerm) ||
        result.content?.toLowerCase().includes(searchTerm) ||
        result.tags?.some((tag) => tag.toLowerCase().includes(searchTerm)) ||
        result.author?.name.toLowerCase().includes(searchTerm),
    )
  }

  // Filter by type
  if (type !== "all") {
    filteredResults = filteredResults.filter((result) => result.type === type)
  }

  // Filter by community
  if (community) {
    filteredResults = filteredResults.filter(
      (result) => result.community?.toLowerCase().replace(/\s+/g, "-") === community,
    )
  }

  // Sort by relevance (mock scoring)
  filteredResults.sort((a, b) => {
    const aScore = calculateRelevanceScore(a, query)
    const bScore = calculateRelevanceScore(b, query)
    return bScore - aScore
  })

  // Pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedResults = filteredResults.slice(startIndex, endIndex)

  return {
    results: paginatedResults,
    total: filteredResults.length,
    page,
    hasMore: endIndex < filteredResults.length,
  }
}

function calculateRelevanceScore(result: SearchResult, query: string): number {
  if (!query.trim()) return 0

  const searchTerm = query.toLowerCase()
  let score = 0

  // Title match (highest weight)
  if (result.title.toLowerCase().includes(searchTerm)) {
    score += 10
  }

  // Exact title match
  if (result.title.toLowerCase() === searchTerm) {
    score += 20
  }

  // Excerpt match
  if (result.excerpt.toLowerCase().includes(searchTerm)) {
    score += 5
  }

  // Tag match
  if (result.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))) {
    score += 7
  }

  // Author match
  if (result.author?.name.toLowerCase().includes(searchTerm)) {
    score += 3
  }

  // Boost based on engagement
  if (result.stats?.likes) {
    score += Math.min(result.stats.likes / 10, 5)
  }

  if (result.stats?.comments) {
    score += Math.min(result.stats.comments / 5, 3)
  }

  // Recency boost
  if (result.createdAt) {
    const daysSinceCreation = (Date.now() - result.createdAt.getTime()) / (1000 * 60 * 60 * 24)
    if (daysSinceCreation < 7) {
      score += 2
    } else if (daysSinceCreation < 30) {
      score += 1
    }
  }

  return score
}

export async function getSearchSuggestions(query: string): Promise<string[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  const suggestions = [
    "react hooks",
    "typescript interfaces",
    "javascript async await",
    "css grid layout",
    "node.js express",
    "python django",
    "vue.js components",
    "angular services",
    "database design",
    "api development",
  ]

  if (!query.trim()) return suggestions.slice(0, 5)

  const filtered = suggestions.filter((suggestion) => suggestion.toLowerCase().includes(query.toLowerCase()))

  return filtered.slice(0, 5)
}

export function highlightSearchTerm(text: string, searchTerm: string): string {
  if (!searchTerm.trim()) return text

  const regex = new RegExp(`(${searchTerm})`, "gi")
  return text.replace(regex, "<mark>$1</mark>")
}

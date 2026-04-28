import { Code2, Terminal, Trophy, Layers, Rocket, Zap, Cpu, Database, Globe } from "lucide-react"

export interface Community {
  id: string
  name: string
  description: string
  avatar: string
  members: number
  posts: number
  tags: string[]
  icon: any
  components?: string[]
}

export const yourCommunities: Community[] = [
  {
    id: "rust-visualizations",
    name: "Rust Visualizations",
    description: "Learn Rust programming through interactive visualizations and animations",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 1243,
    posts: 567,
    tags: ["rust", "visualization", "learning"],
    icon: Code2,
    components: ["chat", "code-playground", "visualization"],
  },
  {
    id: "daily-cli-coding",
    name: "Daily CLI Coding",
    description: "Daily challenges for command-line interface coding and automation",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 876,
    posts: 1432,
    tags: ["cli", "bash", "automation", "daily-challenge"],
    icon: Terminal,
    components: ["chat", "terminal-simulator", "leaderboard"],
  },
  {
    id: "cp-hard-questions",
    name: "CP Hard Questions",
    description: "Tackle the hardest competitive programming questions with a supportive community",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 2145,
    posts: 987,
    tags: ["competitive-programming", "algorithms", "problem-solving"],
    icon: Trophy,
    components: ["code-playground", "leaderboard", "problem-tracker"],
  },
]

export const featuredCommunities: Community[] = [
  {
    id: "web3-developers",
    name: "Web3 Developers",
    description: "Blockchain and decentralized application development community",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 3421,
    posts: 2134,
    tags: ["blockchain", "web3", "smart-contracts", "dapps"],
    icon: Globe,
  },
  {
    id: "ai-ml-enthusiasts",
    name: "AI/ML Enthusiasts",
    description: "Explore artificial intelligence and machine learning concepts and applications",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 5678,
    posts: 3456,
    tags: ["ai", "machine-learning", "data-science", "neural-networks"],
    icon: Cpu,
  },
  {
    id: "devops-masters",
    name: "DevOps Masters",
    description: "Best practices for CI/CD, infrastructure as code, and cloud deployment",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 2987,
    posts: 1876,
    tags: ["devops", "ci-cd", "kubernetes", "cloud"],
    icon: Database,
  },
]

export const trendingCommunities: Community[] = [
  {
    id: "nextjs-wizards",
    name: "Next.js Wizards",
    description: "Advanced Next.js techniques, patterns, and optimizations",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 1876,
    posts: 987,
    tags: ["nextjs", "react", "frontend", "performance"],
    icon: Rocket,
  },
  {
    id: "system-design-patterns",
    name: "System Design Patterns",
    description: "Learn and discuss scalable system design patterns and architectures",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 3245,
    posts: 1543,
    tags: ["system-design", "architecture", "scalability", "distributed-systems"],
    icon: Layers,
  },
  {
    id: "typescript-ninjas",
    name: "TypeScript Ninjas",
    description: "Advanced TypeScript patterns, type-level programming, and best practices",
    avatar: "/placeholder.svg?height=40&width=40",
    members: 2134,
    posts: 1432,
    tags: ["typescript", "type-safety", "functional-programming"],
    icon: Zap,
  },
]

export const allCommunities = [...yourCommunities, ...featuredCommunities, ...trendingCommunities]

export function getCommunityById(id: string): Community | undefined {
  return allCommunities.find((community) => community.id === id)
}

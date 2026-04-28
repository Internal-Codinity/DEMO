import { MessageSquare, GitPullRequest, Trophy, Layers, FileText, Terminal } from "lucide-react"

export interface Template {
  id: string
  name: string
  description: string
  category: "chat" | "project" | "learning"
  features: string[]
  icon: any
}

export const templateLibrary: Template[] = [
  {
    id: "whatsapp-style",
    name: "WhatsApp Style Chat",
    description: "Simple group chat with messaging and media sharing",
    category: "chat",
    features: [
      "Real-time messaging",
      "Media sharing",
      "User profiles",
      "Online status indicators",
      "Message reactions",
    ],
    icon: MessageSquare,
  },
  {
    id: "github-issues",
    name: "GitHub-style Issue Tracker",
    description: "Project management with issues, labels, and assignments",
    category: "project",
    features: [
      "Issue creation and tracking",
      "Label and milestone management",
      "Assignees and reviewers",
      "Comment threads",
      "Status tracking",
    ],
    icon: GitPullRequest,
  },
  {
    id: "cp-dojo",
    name: "Competitive Programming Dojo",
    description: "Practice environment for competitive programming with leaderboards",
    category: "learning",
    features: [
      "Problem sets with difficulty levels",
      "Code playground with multiple languages",
      "Leaderboard and rankings",
      "Solution discussions",
      "Contest scheduling",
    ],
    icon: Trophy,
  },
  {
    id: "study-planner",
    name: "Study Planner",
    description: "Kanban-style study planner with goals and progress tracking",
    category: "learning",
    features: [
      "Kanban board for study tasks",
      "Daily goals and streaks",
      "Progress visualization",
      "Resource linking",
      "Study timer with Pomodoro technique",
    ],
    icon: Layers,
  },
  {
    id: "cli-workshop",
    name: "CLI Workshop",
    description: "Terminal-based learning environment for command-line skills",
    category: "learning",
    features: [
      "Terminal simulator",
      "Step-by-step tutorials",
      "Challenge exercises",
      "Automated verification",
      "Cheat sheet reference",
    ],
    icon: Terminal,
  },
  {
    id: "podcast-blog",
    name: "Podcast + Blog Hybrid",
    description: "Content platform combining audio episodes with written articles",
    category: "chat",
    features: [
      "Episode/post publishing",
      "Comments and discussions",
      "Content categorization",
      "Subscription management",
      "Analytics dashboard",
    ],
    icon: FileText,
  },
]

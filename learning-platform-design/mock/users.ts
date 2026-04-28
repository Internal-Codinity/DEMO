import type { User } from "@/types"
import { Code, Coffee, FileCode, Github } from "lucide-react"

export const users: User[] = [
  {
    id: "user1",
    name: "Alex Johnson",
    email: "alex@example.com",
    title: "Frontend Developer",
    bio: "Passionate developer focused on creating intuitive user experiences with modern web technologies.",
    website: "https://alexjohnson.dev",
    github: "https://github.com/alexjdev",
    settings: {
      publicPortfolio: true,
      emailNotifications: true,
      darkMode: true,
    },
    recentActivity: [
      {
        id: "act1",
        title: "Completed React Hooks module",
        time: "2 hours ago",
        icon: Code,
      },
      {
        id: "act2",
        title: "Added new project to portfolio",
        time: "Yesterday",
        icon: FileCode,
      },
      {
        id: "act3",
        title: "45 minute focus session",
        time: "Yesterday",
        icon: Coffee,
      },
      {
        id: "act4",
        title: "Pushed 5 commits to GitHub",
        time: "2 days ago",
        icon: Github,
      },
    ],
  },
  {
    id: "user2",
    name: "Sarah Designer",
    email: "sarah@example.com",
    title: "UI/UX Designer & Developer",
    bio: "Designer with a passion for creating beautiful and functional interfaces.",
    website: "https://sarahdesigner.com",
    github: "https://github.com/sarahdesign",
    settings: {
      publicPortfolio: true,
      emailNotifications: false,
      darkMode: true,
    },
    recentActivity: [
      {
        id: "act5",
        title: "Created new design system",
        time: "3 days ago",
        icon: FileCode,
      },
      {
        id: "act6",
        title: "Completed Figma course",
        time: "1 week ago",
        icon: Code,
      },
    ],
  },
]

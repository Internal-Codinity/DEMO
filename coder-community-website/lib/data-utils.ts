import { Github, Linkedin, Code, BookOpen, Award, MessageSquare, Twitter, Database, PenTool } from "lucide-react"

// Helper function to get user profile data
export function getUserProfile() {
  return {
    name: "John Doe",
    title: "Full Stack Developer",
    location: "San Francisco, CA",
    bio: "Passionate developer with 5+ years of experience building web applications. Focused on React, Node.js, and cloud technologies.",
    avatarUrl: "/placeholder.svg?height=96&width=96",
    bannerUrl: "/placeholder.svg?height=128&width=1000",
    socialLinks: {
      github: "https://github.com/johndoe",
      twitter: "https://twitter.com/johndoe",
      linkedin: "https://linkedin.com/in/johndoe",
      website: "https://johndoe.dev",
    },
  }
}

// Helper function to get user stats
export function getUserStats() {
  return {
    totalContributions: 1243,
    currentStreak: 14,
    longestStreak: 28,
    contributionData: [
      { month: "Jan", contributions: 45 },
      { month: "Feb", contributions: 78 },
      { month: "Mar", contributions: 123 },
      { month: "Apr", contributions: 92 },
      { month: "May", contributions: 65 },
      { month: "Jun", contributions: 87 },
    ],
    platforms: [
      { name: "GitHub", value: "842 contributions", icon: <Github className="h-4 w-4" /> },
      { name: "LeetCode", value: "156 problems", icon: <Code className="h-4 w-4" /> },
      { name: "Stack Overflow", value: "1.2k reputation", icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Medium", value: "12 articles", icon: <PenTool className="h-4 w-4" /> },
    ],
  }
}

// Helper function to get integrations data
export function getIntegrations() {
  return {
    connected: [
      {
        id: "github",
        name: "GitHub",
        username: "@johndoe",
        color: "#2DA44E",
        icon: <Github className="h-5 w-5" />,
        stats: [
          { label: "Repositories", value: "32" },
          { label: "Contributions", value: "842" },
          { label: "Stars", value: "156" },
          { label: "Followers", value: "48" },
        ],
      },
      {
        id: "leetcode",
        name: "LeetCode",
        username: "johndoe213",
        color: "#FFA116",
        icon: <Code className="h-5 w-5" />,
        stats: [
          { label: "Problems Solved", value: "156" },
          { label: "Contest Rating", value: "1842" },
          { label: "Global Rank", value: "#12,456" },
          { label: "Badges", value: "5" },
        ],
      },
      {
        id: "stackoverflow",
        name: "Stack Overflow",
        username: "john.doe",
        color: "#F48024",
        icon: <MessageSquare className="h-5 w-5" />,
        stats: [
          { label: "Reputation", value: "1.2k" },
          { label: "Answers", value: "48" },
          { label: "Questions", value: "12" },
          { label: "Badges", value: "9" },
        ],
      },
      {
        id: "linkedin",
        name: "LinkedIn",
        username: "johndoe",
        color: "#0A66C2",
        icon: <Linkedin className="h-5 w-5" />,
        stats: [
          { label: "Connections", value: "512" },
          { label: "Endorsements", value: "24" },
          { label: "Posts", value: "18" },
          { label: "Profile Views", value: "142" },
        ],
      },
    ],
    available: [
      {
        id: "medium",
        name: "Medium",
        description: "Connect your articles and publications",
        color: "#000000",
        icon: <PenTool className="h-5 w-5" />,
      },
      {
        id: "codeforces",
        name: "CodeForces",
        description: "Sync your competitive programming stats",
        color: "#1F8ACB",
        icon: <Award className="h-5 w-5" />,
      },
      {
        id: "hashnode",
        name: "Hashnode",
        description: "Import your blog posts and engagement",
        color: "#2962FF",
        icon: <BookOpen className="h-5 w-5" />,
      },
      {
        id: "kaggle",
        name: "Kaggle",
        description: "Show off your data science projects",
        color: "#20BEFF",
        icon: <Database className="h-5 w-5" />,
      },
      {
        id: "twitter",
        name: "Twitter/X",
        description: "Connect your social presence",
        color: "#1DA1F2",
        icon: <Twitter className="h-5 w-5" />,
      },
    ],
  }
}

// Helper function to get user activity
export function getUserActivity() {
  return [
    {
      platform: "GitHub",
      type: "contribution",
      description: "Merged a pull request in react-dashboard-ui",
      date: "2023-05-12T10:30:00",
      link: "#",
      color: "#2DA44E",
      icon: <Github className="h-5 w-5" />,
    },
    {
      platform: "LeetCode",
      type: "achievement",
      description: "Solved 'Two Sum' problem in O(n) time complexity",
      date: "2023-05-11T15:45:00",
      color: "#FFA116",
      icon: <Code className="h-5 w-5" />,
    },
    {
      platform: "Medium",
      type: "social",
      description: "Published an article 'Building Scalable React Applications'",
      date: "2023-05-10T09:15:00",
      link: "#",
      color: "#000000",
      icon: <PenTool className="h-5 w-5" />,
      comments: [
        {
          author: "Jane Smith",
          text: "Great article! I learned a lot about React architecture.",
          date: "2023-05-10T10:30:00",
          avatarUrl: "/placeholder.svg?height=24&width=24",
        },
        {
          author: "Mike Johnson",
          text: "Would love to see a follow-up on state management patterns!",
          date: "2023-05-10T11:45:00",
          avatarUrl: "/placeholder.svg?height=24&width=24",
        },
      ],
    },
    {
      platform: "Stack Overflow",
      type: "contribution",
      description: "Answered a question about React hooks with 15 upvotes",
      date: "2023-05-09T14:20:00",
      link: "#",
      color: "#F48024",
      icon: <MessageSquare className="h-5 w-5" />,
    },
    {
      platform: "GitHub",
      type: "contribution",
      description: "Created a new repository 'next-auth-template'",
      date: "2023-05-08T11:10:00",
      link: "#",
      color: "#2DA44E",
      icon: <Github className="h-5 w-5" />,
    },
  ]
}

// Helper function to get user skills
export function getUserSkills() {
  return {
    topSkills: [
      { name: "JavaScript", level: 9 },
      { name: "React", level: 8 },
      { name: "Node.js", level: 7 },
      { name: "TypeScript", level: 8 },
      { name: "Next.js", level: 7 },
    ],
    otherSkills: [
      "HTML/CSS",
      "GraphQL",
      "MongoDB",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Git",
      "Redux",
      "Express",
      "Jest",
      "Tailwind CSS",
      "Firebase",
    ],
  }
}

// Helper function to get user projects
export function getUserProjects() {
  return [
    {
      id: 1,
      name: "React Dashboard UI",
      description: "A modern dashboard UI kit built with React and Tailwind CSS",
      image: "/placeholder.svg?height=160&width=320",
      technologies: ["React", "Tailwind CSS", "Chart.js", "TypeScript"],
      stars: 156,
      views: 2.4 + "k",
      githubUrl: "#",
    },
    {
      id: 2,
      name: "Next.js Auth Template",
      description: "Authentication starter template for Next.js applications",
      image: "/placeholder.svg?height=160&width=320",
      technologies: ["Next.js", "NextAuth.js", "Prisma", "TypeScript"],
      stars: 89,
      views: 1.2 + "k",
      githubUrl: "#",
    },
    {
      id: 3,
      name: "API Gateway Service",
      description: "Microservice API gateway with rate limiting and caching",
      image: "/placeholder.svg?height=160&width=320",
      technologies: ["Node.js", "Express", "Redis", "Docker"],
      stars: 42,
      views: 876,
      githubUrl: "#",
    },
    {
      id: 4,
      name: "DevProfile",
      description: "Developer profile aggregator and portfolio generator",
      image: "/placeholder.svg?height=160&width=320",
      technologies: ["React", "GraphQL", "Node.js", "MongoDB"],
      stars: 124,
      views: 1.8 + "k",
      githubUrl: "#",
    },
  ]
}

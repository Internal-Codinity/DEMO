import type { User, Roadmap, Goal, Project, Skill, TimelineItem, StreakData, FocusData } from "@/types"
import { Code, Coffee, FileCode, Github, BookOpen, Target, Trophy, Zap } from "lucide-react"

// Mock data for the current user
const currentUser: User = {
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
}

// Mock data for roadmaps
const roadmaps: Roadmap[] = [
  {
    id: "roadmap1",
    title: "Frontend Developer Path",
    description: "Complete roadmap to become a professional frontend developer",
    type: "frontend",
    progress: 65,
    modules: [
      {
        id: "module1",
        title: "HTML & CSS Fundamentals",
        status: "completed",
        type: "skill",
      },
      {
        id: "module2",
        title: "JavaScript Basics",
        status: "completed",
        type: "skill",
      },
      {
        id: "module3",
        title: "React Fundamentals",
        status: "in-progress",
        type: "skill",
      },
      {
        id: "module4",
        title: "Build a Portfolio Website",
        status: "not-started",
        type: "project",
      },
      {
        id: "module5",
        title: "Advanced React Patterns",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module6",
        title: "Build a Full-Stack App",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Next.js"],
  },
  {
    id: "roadmap2",
    title: "Full-Stack Developer",
    description: "Become proficient in both frontend and backend technologies",
    type: "fullstack",
    progress: 30,
    modules: [
      {
        id: "module7",
        title: "Frontend Basics",
        status: "completed",
        type: "skill",
      },
      {
        id: "module8",
        title: "Node.js Fundamentals",
        status: "in-progress",
        type: "skill",
      },
      {
        id: "module9",
        title: "Database Design",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module10",
        title: "RESTful API Development",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["JavaScript", "Node.js", "Express", "MongoDB", "SQL", "API Design"],
  },
  {
    id: "roadmap3",
    title: "UI/UX Design for Developers",
    description: "Learn design principles to create better user interfaces",
    type: "design",
    modules: [
      {
        id: "module11",
        title: "Design Fundamentals",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module12",
        title: "User Research",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module13",
        title: "Wireframing & Prototyping",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["UI Design", "UX Research", "Figma", "Design Systems", "Accessibility"],
    creator: {
      id: "user2",
      name: "Sarah Designer",
    },
    createdAt: "2 weeks ago",
  },
]

// Mock data for goals
const goals: Goal[] = [
  {
    id: "goal1",
    text: "Complete React Hooks tutorial",
    status: "completed",
    priority: "high",
    completedAt: "Today, 10:30 AM",
    moduleRef: {
      id: "module3",
      title: "React Fundamentals",
    },
    estimatedTime: 60,
  },
  {
    id: "goal2",
    text: "Build a todo app with React",
    status: "in-progress",
    priority: "medium",
    moduleRef: {
      id: "module3",
      title: "React Fundamentals",
    },
    estimatedTime: 120,
  },
  {
    id: "goal3",
    text: "Read article on React performance",
    status: "not-started",
    priority: "low",
    moduleRef: {
      id: "module3",
      title: "React Fundamentals",
    },
    estimatedTime: 30,
  },
  {
    id: "goal4",
    text: "Complete TypeScript course",
    status: "not-started",
    priority: "medium",
    dueDate: "Next Friday",
    roadmapRef: {
      id: "roadmap1",
      title: "Frontend Developer Path",
    },
  },
  {
    id: "goal5",
    text: "Build an e-commerce site with Next.js",
    status: "not-started",
    priority: "high",
    dueDate: "End of month",
    roadmapRef: {
      id: "roadmap1",
      title: "Frontend Developer Path",
    },
  },
  {
    id: "goal6",
    text: "Learn Node.js basics",
    status: "completed",
    completedAt: "Yesterday, 3:45 PM",
    moduleRef: {
      id: "module8",
      title: "Node.js Fundamentals",
    },
  },
  {
    id: "goal7",
    text: "Create Express.js REST API",
    status: "completed",
    completedAt: "Last week",
    moduleRef: {
      id: "module8",
      title: "Node.js Fundamentals",
    },
  },
  {
    id: "goal8",
    text: "Study MongoDB aggregation",
    status: "completed",
    completedAt: "2 weeks ago",
    roadmapRef: {
      id: "roadmap2",
      title: "Full-Stack Developer",
    },
  },
]

// Mock data for projects
const projects: Project[] = [
  {
    id: "project1",
    title: "Personal Portfolio",
    description: "A responsive portfolio website showcasing my projects and skills",
    technologies: ["React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/alexjdev/portfolio",
    liveUrl: "https://alexjohnson.dev",
    completedAt: "2 months ago",
  },
  {
    id: "project2",
    title: "Task Manager App",
    description: "A full-stack application for managing tasks and projects",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/alexjdev/task-manager",
    liveUrl: "https://taskmanager-demo.vercel.app",
    completedAt: "3 months ago",
  },
  {
    id: "project3",
    title: "Weather Dashboard",
    description: "A weather application that displays current and forecasted weather data",
    technologies: ["JavaScript", "HTML", "CSS", "Weather API"],
    github: "https://github.com/alexjdev/weather-app",
    completedAt: "5 months ago",
  },
  {
    id: "project4",
    title: "E-commerce Store",
    description: "An online store with product listings, cart, and checkout functionality",
    technologies: ["React", "Redux", "Stripe", "Firebase"],
    github: "https://github.com/alexjdev/ecommerce",
    completedAt: "7 months ago",
  },
]

// Mock data for skills
const skills: Skill[] = [
  { name: "HTML", level: 95, category: "Frontend" },
  { name: "CSS", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 85, category: "Frontend" },
  { name: "React", level: 80, category: "Frontend" },
  { name: "TypeScript", level: 70, category: "Frontend" },
  { name: "Next.js", level: 75, category: "Frontend" },
  { name: "Tailwind CSS", level: 85, category: "Frontend" },
  { name: "Node.js", level: 60, category: "Backend" },
  { name: "Express", level: 55, category: "Backend" },
  { name: "MongoDB", level: 50, category: "Backend" },
  { name: "SQL", level: 40, category: "Backend" },
  { name: "Git", level: 80, category: "Tools" },
  { name: "GitHub", level: 85, category: "Tools" },
  { name: "VS Code", level: 90, category: "Tools" },
  { name: "Figma", level: 60, category: "Design" },
]

// Mock data for timeline
const timeline: TimelineItem[] = [
  {
    id: "timeline1",
    date: "May 2023",
    title: "Started Full-Stack Developer Roadmap",
    description: "Began learning backend technologies to complement frontend skills",
    link: "/roadmaps/roadmap2",
  },
  {
    id: "timeline2",
    date: "March 2023",
    title: "Completed React Advanced Course",
    description: "Learned advanced React patterns and performance optimization",
    link: "https://certificate.example.com/react-advanced",
  },
  {
    id: "timeline3",
    date: "February 2023",
    title: "Built E-commerce Project",
    description: "Created a full-featured online store with React and Firebase",
    link: "https://github.com/alexjdev/ecommerce",
  },
  {
    id: "timeline4",
    date: "December 2022",
    title: "Learned TypeScript",
    description: "Completed TypeScript course and implemented it in projects",
    link: "https://certificate.example.com/typescript",
  },
  {
    id: "timeline5",
    date: "October 2022",
    title: "Started Frontend Developer Roadmap",
    description: "Began structured learning path for frontend development",
    link: "/roadmaps/roadmap1",
  },
]

// Mock data for streak
const streakData: StreakData = {
  currentStreak: 12,
  longestStreak: 21,
  lastActive: "Today",
}

// Mock data for focus
const focusData: FocusData = {
  totalFocusTime: 128, // hours
  weeklyAverage: 18.5, // hours
  achievements: [
    {
      id: "achievement1",
      name: "Focus Master",
      icon: Zap,
    },
    {
      id: "achievement2",
      name: "Code Streak",
      icon: Trophy,
    },
    {
      id: "achievement3",
      name: "Project Completer",
      icon: Target,
    },
    {
      id: "achievement4",
      name: "Learning Machine",
      icon: BookOpen,
    },
  ],
}

// Helper functions to get data
export function getUserData() {
  return {
    currentUser,
    activeRoadmap: roadmaps[0],
    dailyGoals: goals.filter((goal) => goal.status !== "completed").slice(0, 3),
    weeklyGoals: goals.filter((goal) => goal.status !== "completed"),
    streakData,
    focusData,
  }
}

export function getAllRoadmaps() {
  return {
    featuredRoadmaps: roadmaps.slice(0, 3),
    userRoadmaps: roadmaps.slice(0, 2),
    communityRoadmaps: [roadmaps[2]],
  }
}

export function getAllGoals() {
  return {
    dailyGoals: goals.filter((goal) => goal.status !== "completed").slice(0, 3),
    weeklyGoals: goals.filter((goal) => goal.status !== "completed"),
    monthlyGoals: goals.filter((goal) => goal.status !== "completed" && goal.priority === "high"),
    completedGoals: goals.filter((goal) => goal.status === "completed"),
  }
}

export function getUserPortfolio() {
  return {
    user: currentUser,
    projects,
    skills,
    timeline,
  }
}

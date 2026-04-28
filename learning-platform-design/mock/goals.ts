import type { Goal } from "@/types"

export const goals: Goal[] = [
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
  {
    id: "goal9",
    text: "Learn about React Server Components",
    status: "not-started",
    priority: "medium",
    dueDate: "Next month",
    roadmapRef: {
      id: "roadmap1",
      title: "Frontend Developer Path",
    },
  },
  {
    id: "goal10",
    text: "Practice CSS Grid layouts",
    status: "not-started",
    priority: "low",
    moduleRef: {
      id: "module1",
      title: "HTML & CSS Fundamentals",
    },
    estimatedTime: 45,
  },
]

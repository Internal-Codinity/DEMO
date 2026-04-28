export const devSessions = [
  {
    id: "session1",
    title: "Building a Real-time Chat App with React and Firebase",
    description: "Join me as I build a complete chat application from scratch using React, Firebase, and TailwindCSS.",
    streamer: {
      name: "David Kim",
      username: "daviddev",
      avatar: "/placeholder.svg?height=40&width=40&text=DK",
    },
    scheduled: false,
    isLive: true,
    startedAt: "2024-05-13T15:30:00Z",
    scheduledFor: null,
    endedAt: null,
    duration: 75, // minutes
    viewers: 328,
    thumbnail: "/placeholder.svg?height=300&width=600&text=Live+Coding+Session",
    tags: ["react", "firebase", "tailwind"],
    codeRepository: "https://github.com/daviddev/realtime-chat",
    highlights: [
      {
        timestamp: "00:15:30",
        title: "Firebase setup and configuration",
        description: "Setting up Firebase project and connecting to React app",
      },
      {
        timestamp: "00:32:45",
        title: "Authentication with Firebase",
        description: "Implementing user sign-up and login with Firebase Auth",
      },
      {
        timestamp: "00:58:20",
        title: "Real-time message updates",
        description: "Using Firebase Firestore to handle real-time messages",
      },
    ],
  },
  {
    id: "session2",
    title: "Debugging Performance Issues in a Production Next.js App",
    description: "Watch as I diagnose and fix performance bottlenecks in a real-world Next.js application.",
    streamer: {
      name: "Sophia Martinez",
      username: "sophiatech",
      avatar: "/placeholder.svg?height=40&width=40&text=SM",
    },
    scheduled: false,
    isLive: true,
    startedAt: "2024-05-13T14:15:00Z",
    scheduledFor: null,
    endedAt: null,
    duration: 120, // minutes
    viewers: 156,
    thumbnail: "/placeholder.svg?height=300&width=600&text=Debug+Session",
    tags: ["nextjs", "performance", "debugging"],
    codeRepository: "https://github.com/sophiatech/nextjs-perf-demo",
    highlights: [
      {
        timestamp: "00:12:20",
        title: "Identifying render performance issues",
        description: "Using React Profiler to find components that re-render too often",
      },
      {
        timestamp: "00:45:10",
        title: "Fixing API data fetching",
        description: "Optimizing data fetching with SWR and proper caching",
      },
      {
        timestamp: "01:08:35",
        title: "Image optimization",
        description: "Implementing Next.js Image component properly",
      },
    ],
  },
  {
    id: "session3",
    title: "TypeScript Deep Dive: Advanced Types and Patterns",
    description:
      "A deep dive into advanced TypeScript features including generics, conditional types, and mapped types.",
    streamer: {
      name: "Michael Chen",
      username: "michaelts",
      avatar: "/placeholder.svg?height=40&width=40&text=MC",
    },
    scheduled: true,
    isLive: false,
    startedAt: null,
    scheduledFor: "2024-05-15T18:00:00Z",
    endedAt: null,
    duration: 90, // minutes
    viewers: null,
    thumbnail: "/placeholder.svg?height=300&width=600&text=TypeScript+Deep+Dive",
    tags: ["typescript", "advanced", "generics"],
    codeRepository: "https://github.com/michaelts/typescript-patterns",
    highlights: [],
  },
  {
    id: "session4",
    title: "Building an E-commerce API with Node.js and MongoDB",
    description:
      "Watch me build a complete e-commerce API with product catalog, cart, checkout, and payment processing.",
    streamer: {
      name: "Jamal Thompson",
      username: "jamaldev",
      avatar: "/placeholder.svg?height=40&width=40&text=JT",
    },
    scheduled: true,
    isLive: false,
    startedAt: null,
    scheduledFor: "2024-05-16T20:00:00Z",
    endedAt: null,
    duration: 120, // minutes
    viewers: null,
    thumbnail: "/placeholder.svg?height=300&width=600&text=E-commerce+API",
    tags: ["nodejs", "mongodb", "ecommerce"],
    codeRepository: "https://github.com/jamaldev/ecommerce-api",
    highlights: [],
  },
  {
    id: "session5",
    title: "Refactoring a Legacy React Application",
    description: "Join me as I refactor a class-based React app to functional components with hooks and context.",
    streamer: {
      name: "Emily Wong",
      username: "emilyreact",
      avatar: "/placeholder.svg?height=40&width=40&text=EW",
    },
    scheduled: false,
    isLive: false,
    startedAt: "2024-05-10T16:00:00Z",
    scheduledFor: null,
    endedAt: "2024-05-10T18:15:00Z",
    duration: 135, // minutes
    viewers: 203,
    thumbnail: "/placeholder.svg?height=300&width=600&text=React+Refactoring",
    tags: ["react", "refactoring", "hooks"],
    codeRepository: "https://github.com/emilyreact/legacy-to-hooks",
    highlights: [
      {
        timestamp: "00:18:45",
        title: "Converting class components to functional",
        description: "Step-by-step process for converting class components to hooks",
      },
      {
        timestamp: "00:47:30",
        title: "Replacing Redux with Context API",
        description: "Implementing a more modern state management approach",
      },
      {
        timestamp: "01:23:15",
        title: "Performance optimizations",
        description: "Using useMemo and useCallback to avoid unnecessary re-renders",
      },
    ],
  },
]

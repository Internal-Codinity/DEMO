export const mediumData = {
  userId: "johndoe",
  username: "johndoe",
  displayName: "John Doe",
  bio: "Full Stack Developer | Writing about React, Node.js, and modern web development | Building useful things",
  imageUrl: "/placeholder.svg?height=96&width=96",
  followers: 342,
  following: 156,

  // Stats
  stats: {
    totalArticles: 12,
    totalViews: 24500,
    totalReads: 18300,
    totalClaps: 3650,
    readRatio: 74.7, // percentage of views that resulted in reads
  },

  // Articles
  articles: [
    {
      id: "art1",
      title: "Building Scalable React Applications: Architecture Patterns",
      subtitle: "Best practices for structuring large React applications",
      publishDate: "2023-04-15T10:30:00Z",
      lastUpdated: "2023-04-16T14:20:00Z",
      url: "#",
      canonicalUrl: "https://johndoe.dev/blog/building-scalable-react-applications",
      tags: ["React", "JavaScript", "Architecture", "Web Development"],
      claps: 850,
      responses: 12,
      views: 4200,
      reads: 3100,
      readingTime: 8, // in minutes
      isPublished: true,
      isLocked: false, // premium content
    },
    {
      id: "art2",
      title: "Understanding TypeScript Generics: A Practical Guide",
      subtitle: "How to leverage TypeScript generics to write more flexible and reusable code",
      publishDate: "2023-03-20T09:15:00Z",
      lastUpdated: "2023-03-21T11:45:00Z",
      url: "#",
      canonicalUrl: "https://johndoe.dev/blog/typescript-generics-guide",
      tags: ["TypeScript", "JavaScript", "Web Development", "Programming"],
      claps: 720,
      responses: 8,
      views: 3800,
      reads: 2900,
      readingTime: 10, // in minutes
      isPublished: true,
      isLocked: false,
    },
    {
      id: "art3",
      title: "Next.js 13: App Router vs Pages Router",
      subtitle: "A comprehensive comparison of the two routing systems in Next.js",
      publishDate: "2023-02-10T14:45:00Z",
      lastUpdated: "2023-02-12T16:30:00Z",
      url: "#",
      canonicalUrl: "https://johndoe.dev/blog/nextjs-13-routing-comparison",
      tags: ["Next.js", "React", "Web Development", "JavaScript"],
      claps: 680,
      responses: 15,
      views: 4500,
      reads: 3400,
      readingTime: 12, // in minutes
      isPublished: true,
      isLocked: false,
    },
    {
      id: "art4",
      title: "Building a Real-time Chat Application with Socket.io and React",
      subtitle: "Step-by-step guide to creating a modern chat app",
      publishDate: "2023-01-05T11:20:00Z",
      lastUpdated: "2023-01-06T13:10:00Z",
      url: "#",
      canonicalUrl: "https://johndoe.dev/blog/realtime-chat-socketio-react",
      tags: ["Socket.io", "React", "Node.js", "Real-time", "Web Development"],
      claps: 540,
      responses: 6,
      views: 3200,
      reads: 2400,
      readingTime: 15, // in minutes
      isPublished: true,
      isLocked: false,
    },
    {
      id: "art5",
      title: "Advanced State Management in React with Context API and useReducer",
      subtitle: "How to build a Redux-like state management system without external libraries",
      publishDate: "2022-12-12T08:30:00Z",
      lastUpdated: "2022-12-14T10:15:00Z",
      url: "#",
      canonicalUrl: "https://johndoe.dev/blog/react-state-management-context-usereducer",
      tags: ["React", "JavaScript", "State Management", "Web Development"],
      claps: 490,
      responses: 9,
      views: 2800,
      reads: 2100,
      readingTime: 9, // in minutes
      isPublished: true,
      isLocked: false,
    },
  ],

  // Publications
  publications: [
    {
      id: "pub1",
      name: "JavaScript in Plain English",
      description: "JavaScript, React, Node.js, and Web Development explained in plain English",
      imageUrl: "/placeholder.svg?height=48&width=48",
      followers: 125000,
      url: "#",
      role: "Writer",
      articlesCount: 3,
    },
    {
      id: "pub2",
      name: "Better Programming",
      description: "Advice for programmers",
      imageUrl: "/placeholder.svg?height=48&width=48",
      followers: 210000,
      url: "#",
      role: "Writer",
      articlesCount: 2,
    },
  ],

  // Reading list
  readingList: [
    {
      id: "read1",
      title: "Microservices vs Monoliths: Making the Right Choice",
      author: "Jane Smith",
      publicationName: "Better Programming",
      addedDate: "2023-04-28T15:40:00Z",
      url: "#",
    },
    {
      id: "read2",
      title: "The Future of Web Development: WASM and Beyond",
      author: "Michael Johnson",
      publicationName: "Level Up Coding",
      addedDate: "2023-04-25T09:20:00Z",
      url: "#",
    },
    {
      id: "read3",
      title: "10 VS Code Extensions Every Developer Should Use",
      author: "Sarah Williams",
      publicationName: "JavaScript in Plain English",
      addedDate: "2023-04-20T14:15:00Z",
      url: "#",
    },
  ],

  // Highlights
  highlights: [
    {
      id: "high1",
      text: "React's component-based architecture makes it easier to build and maintain large-scale applications by breaking the UI into smaller, reusable pieces.",
      articleTitle: "Why React is Still Relevant in 2023",
      author: "Emily Chen",
      highlightedDate: "2023-04-27T11:30:00Z",
    },
    {
      id: "high2",
      text: "TypeScript doesn't just help catch errors during development—it also serves as living documentation for your codebase.",
      articleTitle: "TypeScript: Beyond Type Checking",
      author: "David Lee",
      highlightedDate: "2023-04-22T16:45:00Z",
    },
  ],
}

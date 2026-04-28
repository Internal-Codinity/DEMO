export type TeachLogType = "livestream" | "course" | "project" | "article" | "snippet" | "milestone"

export type TeachLog = {
  id: string
  userId: string
  type: TeachLogType
  title: string
  description: string
  date: string
  relatedItemId?: string // ID of related course, livestream, etc.
  relatedItemType?: string // Type of related item
  metrics?: {
    views?: number
    likes?: number
    comments?: number
    students?: number
    earnings?: number
  }
  tags: string[]
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export const mockTeachLogs: TeachLog[] = [
  {
    id: "tl1",
    userId: "u1", // Sarah Johnson
    type: "course",
    title: "Launched Modern React Development with TypeScript course",
    description:
      "After months of preparation, I've launched my comprehensive React course covering hooks, TypeScript integration, and modern best practices.",
    date: "2023-01-20",
    relatedItemId: "c1", // Course ID
    relatedItemType: "course",
    metrics: {
      views: 1250,
      students: 856,
      earnings: 17120,
    },
    tags: ["React", "TypeScript", "Course Launch"],
    isPublic: true,
    createdAt: "2023-01-20",
    updatedAt: "2023-01-20",
  },
  {
    id: "tl2",
    userId: "u1", // Sarah Johnson
    type: "livestream",
    title: "Live coding session: Building a custom React hook",
    description:
      "Hosted a live coding session where I built a custom React hook for handling form validation. Great engagement and questions from the audience!",
    date: "2023-02-05",
    relatedItemId: "ls1", // Livestream ID
    relatedItemType: "livestream",
    metrics: {
      views: 450,
      likes: 128,
      comments: 75,
    },
    tags: ["React", "Hooks", "Live Coding"],
    isPublic: true,
    createdAt: "2023-02-05",
    updatedAt: "2023-02-05",
  },
  {
    id: "tl3",
    userId: "u1", // Sarah Johnson
    type: "milestone",
    title: "Reached 1000 students across all courses!",
    description:
      "A major milestone in my teaching journey - 1000 students have now enrolled in my courses. Grateful for the opportunity to help so many developers level up their skills.",
    date: "2023-03-15",
    metrics: {
      students: 1000,
    },
    tags: ["Milestone", "Teaching"],
    isPublic: true,
    createdAt: "2023-03-15",
    updatedAt: "2023-03-15",
  },
  {
    id: "tl4",
    userId: "u1", // Sarah Johnson
    type: "project",
    title: "Released React Dashboard project template",
    description:
      "Created and shared a project template for building modern React dashboards. Includes starter code, documentation, and step-by-step instructions.",
    date: "2023-04-10",
    relatedItemId: "p1", // Project ID
    relatedItemType: "project",
    metrics: {
      views: 780,
      likes: 215,
    },
    tags: ["React", "Dashboard", "Project Template"],
    isPublic: true,
    createdAt: "2023-04-10",
    updatedAt: "2023-04-10",
  },
  {
    id: "tl5",
    userId: "u1", // Sarah Johnson
    type: "article",
    title: "Published article: React Performance Optimization Techniques",
    description:
      "Wrote a comprehensive guide on optimizing React applications for performance, covering memoization, code splitting, and rendering optimizations.",
    date: "2023-05-02",
    relatedItemId: "a1", // Article ID
    relatedItemType: "article",
    metrics: {
      views: 3200,
      likes: 450,
      comments: 85,
    },
    tags: ["React", "Performance", "Optimization"],
    isPublic: true,
    createdAt: "2023-05-02",
    updatedAt: "2023-05-02",
  },
  {
    id: "tl6",
    userId: "u2", // David Chen
    type: "course",
    title: "Launched Backend Development with Node.js and Express course",
    description:
      "Just released my comprehensive course on building robust backend systems with Node.js and Express. Covers RESTful APIs, authentication, databases, and more.",
    date: "2023-02-10",
    relatedItemId: "c2", // Course ID
    relatedItemType: "course",
    metrics: {
      views: 980,
      students: 723,
      earnings: 10772,
    },
    tags: ["Node.js", "Express", "Backend", "Course Launch"],
    isPublic: true,
    createdAt: "2023-02-10",
    updatedAt: "2023-02-10",
  },
  {
    id: "tl7",
    userId: "u2", // David Chen
    type: "livestream",
    title: "Live coding: Building a real-time chat application",
    description:
      "Hosted a live session where I built a real-time chat application using Socket.io and Express. Demonstrated authentication, message persistence, and real-time updates.",
    date: "2023-03-05",
    relatedItemId: "ls2", // Livestream ID
    relatedItemType: "livestream",
    metrics: {
      views: 520,
      likes: 165,
      comments: 92,
    },
    tags: ["Node.js", "Socket.io", "Real-time", "Live Coding"],
    isPublic: true,
    createdAt: "2023-03-05",
    updatedAt: "2023-03-05",
  },
  {
    id: "tl8",
    userId: "u2", // David Chen
    type: "snippet",
    title: "Shared code snippet: Express.js Error Handling Middleware",
    description:
      "Created and shared a robust error handling middleware for Express.js applications. Includes handling for validation errors, JWT errors, and database errors.",
    date: "2023-03-20",
    relatedItemId: "cs2", // Code Snippet ID
    relatedItemType: "snippet",
    metrics: {
      views: 1250,
      likes: 278,
      comments: 35,
    },
    tags: ["Node.js", "Express", "Error Handling", "Middleware"],
    isPublic: true,
    createdAt: "2023-03-20",
    updatedAt: "2023-03-25",
  },
  {
    id: "tl9",
    userId: "u3", // Maya Patel
    type: "course",
    title: "Launched Cloud Infrastructure with AWS course",
    description:
      "Just released my comprehensive AWS course covering EC2, S3, Lambda, CloudFormation, and more. Designed for developers looking to expand their cloud skills.",
    date: "2023-03-15",
    relatedItemId: "c3", // Course ID
    relatedItemType: "course",
    metrics: {
      views: 850,
      students: 412,
      earnings: 10258,
    },
    tags: ["AWS", "Cloud", "DevOps", "Course Launch"],
    isPublic: true,
    createdAt: "2023-03-15",
    updatedAt: "2023-03-15",
  },
  {
    id: "tl10",
    userId: "u3", // Maya Patel
    type: "project",
    title: "Released Serverless E-commerce API project template",
    description:
      "Created a comprehensive project template for building serverless e-commerce APIs with AWS Lambda, API Gateway, and DynamoDB.",
    date: "2023-03-15",
    relatedItemId: "p2", // Project ID
    relatedItemType: "project",
    metrics: {
      views: 620,
      likes: 185,
    },
    tags: ["AWS", "Serverless", "E-commerce", "Project Template"],
    isPublic: true,
    createdAt: "2023-03-15",
    updatedAt: "2023-03-15",
  },
  {
    id: "tl11",
    userId: "u5", // Emma Wilson
    type: "course",
    title: "Launched Machine Learning for Developers course",
    description:
      "Just released my practical machine learning course designed specifically for developers. Focuses on implementation rather than theory.",
    date: "2023-01-10",
    relatedItemId: "c4", // Course ID
    relatedItemType: "course",
    metrics: {
      views: 1850,
      students: 1250,
      earnings: 24875,
    },
    tags: ["Machine Learning", "Python", "TensorFlow", "Course Launch"],
    isPublic: true,
    createdAt: "2023-01-10",
    updatedAt: "2023-01-10",
  },
  {
    id: "tl12",
    userId: "u5", // Emma Wilson
    type: "livestream",
    title: "Live coding: Building an AI-powered image generator",
    description:
      "Hosted a live session where I built a web application that generates images using machine learning models. Demonstrated integration with Hugging Face's API.",
    date: "2023-06-05",
    relatedItemId: "ls4", // Livestream ID
    relatedItemType: "livestream",
    metrics: {
      views: 876,
      likes: 312,
      comments: 145,
    },
    tags: ["AI", "Machine Learning", "Image Generation", "Live Coding"],
    isPublic: true,
    createdAt: "2023-06-05",
    updatedAt: "2023-06-05",
  },
  {
    id: "tl13",
    userId: "u5", // Emma Wilson
    type: "project",
    title: "Released AI Image Generation Web App project template",
    description:
      "Created a project template for building web applications that generate images using AI models. Includes integration with Hugging Face's API and a clean UI.",
    date: "2023-04-20",
    relatedItemId: "p3", // Project ID
    relatedItemType: "project",
    metrics: {
      views: 950,
      likes: 275,
    },
    tags: ["AI", "Machine Learning", "Image Generation", "Project Template"],
    isPublic: true,
    createdAt: "2023-04-20",
    updatedAt: "2023-04-20",
  },
  {
    id: "tl14",
    userId: "u5", // Emma Wilson
    type: "milestone",
    title: "Reached 2000 students across all courses!",
    description:
      "A major milestone in my teaching journey - 2000 students have now enrolled in my courses. Grateful for the opportunity to help so many developers learn AI and machine learning.",
    date: "2023-05-15",
    metrics: {
      students: 2000,
    },
    tags: ["Milestone", "Teaching", "AI"],
    isPublic: true,
    createdAt: "2023-05-15",
    updatedAt: "2023-05-15",
  },
  {
    id: "tl15",
    userId: "u5", // Emma Wilson
    type: "snippet",
    title: "Shared code snippet: TensorFlow.js Image Classification",
    description:
      "Created and shared a code snippet for image classification using TensorFlow.js and MobileNet. Includes examples for classifying images from URLs and HTML elements.",
    date: "2023-01-25",
    relatedItemId: "cs4", // Code Snippet ID
    relatedItemType: "snippet",
    metrics: {
      views: 2100,
      likes: 523,
      comments: 62,
    },
    tags: ["TensorFlow.js", "Machine Learning", "Image Classification", "AI"],
    isPublic: true,
    createdAt: "2023-01-25",
    updatedAt: "2023-01-30",
  },
]

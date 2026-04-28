export type TeachingRequestStatus = "open" | "assigned" | "completed" | "canceled"

export type TeachingRequestType = "course" | "livestream" | "mentorship" | "article" | "snippet"

export type TeachingRequestBid = {
  id: string
  teacherId: string // User ID
  message: string
  price?: number
  estimatedDelivery?: string // Date string
  status: "pending" | "accepted" | "rejected"
  createdAt: string
}

export type TeachingRequest = {
  id: string
  title: string
  description: string
  type: TeachingRequestType
  status: TeachingRequestStatus
  requester: string // User ID
  assignedTeacher?: string // User ID
  techStacks: string[] // Tech Stack IDs
  budget?: {
    min: number
    max: number
    currency: string
  }
  deadline?: string // Date string
  visibility: "public" | "private"
  bids: TeachingRequestBid[]
  views: number
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export const mockTeachingRequests: TeachingRequest[] = [
  {
    id: "tr1",
    title: "Need a comprehensive course on GraphQL with Node.js",
    description:
      "I'm looking for an experienced instructor to create a comprehensive course on GraphQL with Node.js. The course should cover schema design, resolvers, authentication, error handling, and best practices. Ideally, it would include a real-world project that students can build along with the instructor.",
    type: "course",
    status: "open",
    requester: "u4", // Alex Rodriguez
    techStacks: ["ts3", "ts8"], // Node.js, GraphQL
    budget: {
      min: 500,
      max: 1500,
      currency: "USD",
    },
    deadline: "2023-08-30",
    visibility: "public",
    bids: [
      {
        id: "b1",
        teacherId: "u2", // David Chen
        message:
          "I've been working with GraphQL and Node.js for over 5 years and have created several courses on related topics. I can deliver a comprehensive course covering all the requested topics plus additional sections on performance optimization and testing.",
        price: 1200,
        estimatedDelivery: "2023-08-15",
        status: "pending",
        createdAt: "2023-06-05",
      },
    ],
    views: 156,
    createdAt: "2023-06-01",
    updatedAt: "2023-06-05",
  },
  {
    id: "tr2",
    title: "Looking for a mentor to help with React Native development",
    description:
      "I'm a web developer transitioning to mobile development with React Native. I'm looking for a mentor who can provide guidance, code reviews, and help me overcome challenges in my learning journey. Ideally, we would have weekly 1-hour sessions for the next 2-3 months.",
    type: "mentorship",
    status: "assigned",
    requester: "u4", // Alex Rodriguez
    assignedTeacher: "u1", // Sarah Johnson
    techStacks: ["ts1"], // React
    budget: {
      min: 50,
      max: 100,
      currency: "USD",
    },
    visibility: "public",
    bids: [
      {
        id: "b1",
        teacherId: "u1", // Sarah Johnson
        message:
          "I've been developing with React Native for 4 years and have mentored several developers in transitioning from web to mobile. I'd be happy to help you with weekly sessions, code reviews, and on-demand support via chat.",
        price: 75,
        status: "accepted",
        createdAt: "2023-05-12",
      },
      {
        id: "b2",
        teacherId: "u5", // Emma Wilson
        message:
          "I specialize in React and React Native development and have experience mentoring junior developers. I can offer weekly sessions, personalized learning plans, and hands-on projects to accelerate your learning.",
        price: 90,
        status: "rejected",
        createdAt: "2023-05-13",
      },
    ],
    views: 98,
    createdAt: "2023-05-10",
    updatedAt: "2023-05-15",
  },
  {
    id: "tr3",
    title: "Need a livestream on AWS Lambda and Serverless Architecture",
    description:
      "I'm organizing a virtual meetup for my developer community and looking for someone to host a 2-hour livestream on AWS Lambda and serverless architecture. The session should include a live demo of building and deploying a serverless application, best practices, and common pitfalls to avoid.",
    type: "livestream",
    status: "completed",
    requester: "u2", // David Chen
    assignedTeacher: "u3", // Maya Patel
    techStacks: ["ts12"], // AWS
    budget: {
      min: 200,
      max: 400,
      currency: "USD",
    },
    deadline: "2023-04-30",
    visibility: "public",
    bids: [
      {
        id: "b1",
        teacherId: "u3", // Maya Patel
        message:
          "I'm an AWS certified solutions architect with extensive experience in serverless architecture. I can deliver an engaging livestream with practical examples and a live demo of building a complete serverless application.",
        price: 350,
        status: "accepted",
        createdAt: "2023-04-05",
      },
    ],
    views: 210,
    createdAt: "2023-04-01",
    updatedAt: "2023-05-01",
    completedAt: "2023-04-28",
  },
  {
    id: "tr4",
    title: "Looking for a comprehensive article on TensorFlow.js",
    description:
      "I need someone to write a detailed article on using TensorFlow.js for web applications. The article should cover the basics, model loading, training in the browser, and practical examples. It should be beginner-friendly but also include advanced concepts for experienced developers.",
    type: "article",
    status: "open",
    requester: "u1", // Sarah Johnson
    techStacks: ["ts14"], // TensorFlow
    budget: {
      min: 150,
      max: 300,
      currency: "USD",
    },
    deadline: "2023-07-15",
    visibility: "public",
    bids: [
      {
        id: "b1",
        teacherId: "u5", // Emma Wilson
        message:
          "I've been working with TensorFlow.js since its release and have published several articles on machine learning for web developers. I can create a comprehensive guide that's accessible to beginners while providing value to experienced developers.",
        price: 250,
        estimatedDelivery: "2023-07-10",
        status: "pending",
        createdAt: "2023-06-10",
      },
    ],
    views: 87,
    createdAt: "2023-06-05",
    updatedAt: "2023-06-10",
  },
  {
    id: "tr5",
    title: "Need code snippets for common Docker patterns",
    description:
      "I'm looking for someone to create a collection of reusable code snippets for common Docker patterns and workflows. This should include multi-container applications, volume management, networking, and CI/CD integration. Each snippet should be well-documented with explanations and usage examples.",
    type: "snippet",
    status: "open",
    requester: "u3", // Maya Patel
    techStacks: ["ts9"], // Docker
    budget: {
      min: 100,
      max: 200,
      currency: "USD",
    },
    visibility: "public",
    bids: [],
    views: 65,
    createdAt: "2023-06-08",
    updatedAt: "2023-06-08",
  },
]

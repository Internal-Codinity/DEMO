export type LivestreamStatus = "scheduled" | "live" | "ended" | "canceled"

export type Livestream = {
  id: string
  title: string
  description: string
  thumbnail: string
  instructor: string // User ID
  status: LivestreamStatus
  scheduledStartTime: string
  scheduledEndTime: string
  actualStartTime?: string
  actualEndTime?: string
  streamUrl?: string
  recordingUrl?: string
  viewers: {
    peak: number
    current?: number
  }
  chat: {
    enabled: boolean
    moderated: boolean
  }
  tags: string[]
  codeRepository?: string
  resources?: {
    title: string
    url: string
    type: "article" | "code" | "slides" | "other"
  }[]
  polls?: {
    id: string
    question: string
    options: string[]
    results?: number[] // Number of votes for each option
  }[]
  createdAt: string
  updatedAt: string
}

export const mockLivestreams: Livestream[] = [
  {
    id: "ls1",
    title: "Building a Real-time Chat App with React and Firebase",
    description:
      "Join me as I build a complete real-time chat application from scratch using React and Firebase. We'll implement authentication, real-time database, and deploy to production.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u1", // Sarah Johnson
    status: "scheduled",
    scheduledStartTime: "2023-06-10T18:00:00Z",
    scheduledEndTime: "2023-06-10T20:00:00Z",
    streamUrl: "https://youtube.com/live/example1",
    viewers: {
      peak: 0,
      current: 0,
    },
    chat: {
      enabled: true,
      moderated: true,
    },
    tags: ["React", "Firebase", "Real-time", "Web Development"],
    codeRepository: "https://github.com/sarahcodes/react-firebase-chat",
    resources: [
      {
        title: "Project Starter Files",
        url: "https://github.com/sarahcodes/react-firebase-chat/tree/starter",
        type: "code",
      },
      {
        title: "Firebase Documentation",
        url: "https://firebase.google.com/docs",
        type: "article",
      },
    ],
    polls: [
      {
        id: "p1",
        question: "What feature should we implement next?",
        options: ["File sharing", "User profiles", "Message reactions", "Voice messages"],
      },
      {
        id: "p2",
        question: "Have you used Firebase before?",
        options: ["Yes, extensively", "Yes, a little", "No, but familiar with it", "No, completely new"],
      },
    ],
    createdAt: "2023-05-25",
    updatedAt: "2023-05-25",
  },
  {
    id: "ls2",
    title: "Advanced Node.js: Building a Scalable API",
    description:
      "In this live coding session, I'll show you how to build a production-ready API with Node.js, Express, and MongoDB. We'll focus on architecture, performance, and security best practices.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u2", // David Chen
    status: "scheduled",
    scheduledStartTime: "2023-06-12T17:00:00Z",
    scheduledEndTime: "2023-06-12T19:30:00Z",
    streamUrl: "https://youtube.com/live/example2",
    viewers: {
      peak: 0,
      current: 0,
    },
    chat: {
      enabled: true,
      moderated: true,
    },
    tags: ["Node.js", "Express", "API", "Backend", "MongoDB"],
    codeRepository: "https://github.com/davidchen/scalable-nodejs-api",
    resources: [
      {
        title: "API Design Slides",
        url: "https://speakerdeck.com/davidchen/api-design",
        type: "slides",
      },
      {
        title: "Performance Optimization Guide",
        url: "https://davidchen.dev/nodejs-performance",
        type: "article",
      },
    ],
    polls: [
      {
        id: "p1",
        question: "What's your experience level with Node.js?",
        options: ["Beginner", "Intermediate", "Advanced", "Expert"],
      },
      {
        id: "p2",
        question: "Which authentication method do you prefer?",
        options: ["JWT", "Sessions", "OAuth", "Other"],
      },
    ],
    createdAt: "2023-05-28",
    updatedAt: "2023-05-28",
  },
  {
    id: "ls3",
    title: "Deploying Microservices on Kubernetes",
    description:
      "Learn how to containerize your applications and deploy them on Kubernetes. We'll cover Docker, Kubernetes basics, and advanced deployment strategies.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u3", // Maya Patel
    status: "scheduled",
    scheduledStartTime: "2023-06-15T16:00:00Z",
    scheduledEndTime: "2023-06-15T18:30:00Z",
    streamUrl: "https://youtube.com/live/example3",
    viewers: {
      peak: 0,
      current: 0,
    },
    chat: {
      enabled: true,
      moderated: true,
    },
    tags: ["Kubernetes", "Docker", "DevOps", "Microservices", "Cloud"],
    codeRepository: "https://github.com/mayapatel/k8s-microservices-demo",
    resources: [
      {
        title: "Kubernetes Cheat Sheet",
        url: "https://mayacloud.tech/k8s-cheatsheet",
        type: "article",
      },
      {
        title: "Demo Application Code",
        url: "https://github.com/mayapatel/k8s-microservices-demo",
        type: "code",
      },
    ],
    polls: [
      {
        id: "p1",
        question: "Which cloud provider do you use for Kubernetes?",
        options: ["AWS (EKS)", "Google Cloud (GKE)", "Azure (AKS)", "Self-hosted", "Other/None"],
      },
    ],
    createdAt: "2023-05-30",
    updatedAt: "2023-05-30",
  },
  {
    id: "ls4",
    title: "Building an AI-powered Image Generator",
    description:
      "In this livestream, I'll show you how to create a web application that generates images using machine learning models. We'll use TensorFlow.js and integrate with Hugging Face's API.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u5", // Emma Wilson
    status: "live", // Currently live!
    scheduledStartTime: "2023-06-05T19:00:00Z",
    scheduledEndTime: "2023-06-05T21:00:00Z",
    actualStartTime: "2023-06-05T19:02:00Z",
    streamUrl: "https://youtube.com/live/example4",
    viewers: {
      peak: 876,
      current: 754,
    },
    chat: {
      enabled: true,
      moderated: true,
    },
    tags: ["AI", "Machine Learning", "TensorFlow.js", "Image Generation", "Web Development"],
    codeRepository: "https://github.com/emmawilson/ai-image-generator",
    resources: [
      {
        title: "TensorFlow.js Documentation",
        url: "https://www.tensorflow.org/js",
        type: "article",
      },
      {
        title: "Hugging Face API Guide",
        url: "https://huggingface.co/docs/api-inference/index",
        type: "article",
      },
    ],
    polls: [
      {
        id: "p1",
        question: "What type of images would you like to generate?",
        options: ["Landscapes", "Portraits", "Abstract art", "Animals", "Other"],
        results: [120, 85, 210, 95, 45],
      },
      {
        id: "p2",
        question: "Have you used image generation AI before?",
        options: ["Yes, frequently", "Yes, occasionally", "No, but interested", "No, not interested"],
        results: [156, 203, 312, 24],
      },
    ],
    createdAt: "2023-05-20",
    updatedAt: "2023-06-05",
  },
]

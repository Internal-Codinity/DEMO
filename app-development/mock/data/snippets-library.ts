export type SnippetLibraryItem = {
  id: string
  title: string
  description: string
  videoUrl: string
  thumbnailUrl: string
  duration: number // in seconds
  author: string // User ID
  tags: string[]
  techStacks: string[] // Tech Stack IDs
  transcript?: string
  views: number
  likes: number
  shares: number
  createdAt: string
  updatedAt: string
}

export const mockSnippetsLibrary: SnippetLibraryItem[] = [
  {
    id: "sl1",
    title: "How to use React useEffect Hook in 2 minutes",
    description: "A quick explanation of React's useEffect hook and its common use cases",
    videoUrl: "https://example.com/videos/react-useeffect",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 120, // 2 minutes
    author: "u1", // Sarah Johnson
    tags: ["React", "Hooks", "useEffect", "Frontend"],
    techStacks: ["ts1"], // React
    transcript:
      "Today I'm going to explain React's useEffect hook in just 2 minutes. The useEffect hook lets you perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount in React classes, but unified into a single API. Let me show you a basic example...",
    views: 12500,
    likes: 875,
    shares: 230,
    createdAt: "2023-03-10",
    updatedAt: "2023-03-10",
  },
  {
    id: "sl2",
    title: "Understanding JavaScript Promises in 3 minutes",
    description: "A concise explanation of JavaScript Promises and async/await syntax",
    videoUrl: "https://example.com/videos/js-promises",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u2", // David Chen
    tags: ["JavaScript", "Promises", "async/await", "ES6"],
    techStacks: ["ts2"], // TypeScript (JavaScript)
    transcript:
      "In this short video, I'll explain JavaScript Promises and the async/await syntax. Promises are objects that represent the eventual completion or failure of an asynchronous operation. They allow you to write asynchronous code in a more manageable way compared to callbacks. Let's look at a simple example...",
    views: 18700,
    likes: 1250,
    shares: 420,
    createdAt: "2023-02-15",
    updatedAt: "2023-02-15",
  },
  {
    id: "sl3",
    title: "Docker Compose in 3 minutes",
    description: "Learn how to use Docker Compose to define and run multi-container applications",
    videoUrl: "https://example.com/videos/docker-compose",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u3", // Maya Patel
    tags: ["Docker", "Docker Compose", "DevOps", "Containers"],
    techStacks: ["ts9"], // Docker
    transcript:
      "Today I'll explain Docker Compose in just 3 minutes. Docker Compose is a tool for defining and running multi-container Docker applications. With Compose, you use a YAML file to configure your application's services, networks, and volumes. Then, with a single command, you create and start all the services from your configuration. Let me show you how it works...",
    views: 9800,
    likes: 720,
    shares: 185,
    createdAt: "2023-04-05",
    updatedAt: "2023-04-05",
  },
  {
    id: "sl4",
    title: "AWS Lambda Functions Explained in 3 minutes",
    description: "A quick introduction to serverless computing with AWS Lambda",
    videoUrl: "https://example.com/videos/aws-lambda",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u3", // Maya Patel
    tags: ["AWS", "Lambda", "Serverless", "Cloud"],
    techStacks: ["ts12"], // AWS
    transcript:
      "In this video, I'll explain AWS Lambda in just 3 minutes. AWS Lambda is a serverless compute service that lets you run code without provisioning or managing servers. You pay only for the compute time you consume - there is no charge when your code is not running. Let me show you how to create and deploy a simple Lambda function...",
    views: 11200,
    likes: 830,
    shares: 275,
    createdAt: "2023-03-20",
    updatedAt: "2023-03-20",
  },
  {
    id: "sl5",
    title: "TensorFlow.js Image Classification in 3 minutes",
    description: "Learn how to use TensorFlow.js for image classification in the browser",
    videoUrl: "https://example.com/videos/tensorflowjs-image",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u5", // Emma Wilson
    tags: ["TensorFlow.js", "Machine Learning", "Image Classification", "AI"],
    techStacks: ["ts14"], // TensorFlow
    transcript:
      "Today I'll show you how to implement image classification in the browser using TensorFlow.js in just 3 minutes. TensorFlow.js is a library that allows you to run machine learning models directly in the browser. We'll use a pre-trained MobileNet model to classify images. Let me show you the code...",
    views: 15600,
    likes: 1120,
    shares: 340,
    createdAt: "2023-05-12",
    updatedAt: "2023-05-12",
  },
  {
    id: "sl6",
    title: "CSS Grid in 2 minutes",
    description: "A quick introduction to CSS Grid layout system",
    videoUrl: "https://example.com/videos/css-grid",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 120, // 2 minutes
    author: "u1", // Sarah Johnson
    tags: ["CSS", "CSS Grid", "Web Design", "Frontend"],
    techStacks: ["ts1"], // React (Frontend)
    transcript:
      "In this video, I'll explain CSS Grid in just 2 minutes. CSS Grid is a two-dimensional layout system designed for the web. It lets you lay out items in rows and columns, and has many features that make building complex layouts straightforward. Let me show you the basics...",
    views: 21300,
    likes: 1580,
    shares: 490,
    createdAt: "2023-01-25",
    updatedAt: "2023-01-25",
  },
  {
    id: "sl7",
    title: "MongoDB Aggregation Pipeline in 3 minutes",
    description: "Learn how to use MongoDB's powerful aggregation framework",
    videoUrl: "https://example.com/videos/mongodb-aggregation",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u2", // David Chen
    tags: ["MongoDB", "Database", "Aggregation", "Backend"],
    techStacks: ["ts7"], // MongoDB
    transcript:
      "Today I'll explain MongoDB's Aggregation Pipeline in just 3 minutes. The aggregation pipeline is a framework for data aggregation, modeled on the concept of data processing pipelines. Documents enter a multi-stage pipeline that transforms them into aggregated results. Let me show you some common use cases...",
    views: 8900,
    likes: 650,
    shares: 210,
    createdAt: "2023-04-18",
    updatedAt: "2023-04-18",
  },
  {
    id: "sl8",
    title: "React Context API in 2 minutes",
    description: "A quick guide to using React's Context API for state management",
    videoUrl: "https://example.com/videos/react-context",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 120, // 2 minutes
    author: "u1", // Sarah Johnson
    tags: ["React", "Context API", "State Management", "Frontend"],
    techStacks: ["ts1"], // React
    transcript:
      "In this video, I'll explain React's Context API in just 2 minutes. The Context API provides a way to share values like themes, user data, or any other global state between components without explicitly passing props through every level of the component tree. Let me show you how to use it...",
    views: 14200,
    likes: 980,
    shares: 320,
    createdAt: "2023-05-05",
    updatedAt: "2023-05-05",
  },
  {
    id: "sl9",
    title: "Kubernetes Pods Explained in 3 minutes",
    description: "A concise explanation of Kubernetes Pods and their role in container orchestration",
    videoUrl: "https://example.com/videos/kubernetes-pods",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 180, // 3 minutes
    author: "u3", // Maya Patel
    tags: ["Kubernetes", "Pods", "Container Orchestration", "DevOps"],
    techStacks: ["ts11"], // Kubernetes
    transcript:
      "Today I'll explain Kubernetes Pods in just 3 minutes. Pods are the smallest deployable units in Kubernetes. A Pod represents a single instance of a running process in your cluster and can contain one or more containers. Let me show you how to define and deploy Pods...",
    views: 10500,
    likes: 780,
    shares: 250,
    createdAt: "2023-05-20",
    updatedAt: "2023-05-20",
  },
  {
    id: "sl10",
    title: "Python Decorators in 2 minutes",
    description: "A quick explanation of Python decorators and their practical applications",
    videoUrl: "https://example.com/videos/python-decorators",
    thumbnailUrl: "/placeholder.svg?height=400&width=600",
    duration: 120, // 2 minutes
    author: "u5", // Emma Wilson
    tags: ["Python", "Decorators", "Functional Programming"],
    techStacks: ["ts13"], // Python
    transcript:
      "In this video, I'll explain Python decorators in just 2 minutes. Decorators are a powerful and expressive feature in Python that allow you to modify the behavior of functions or classes without permanently modifying the function or class itself. Let me show you how they work...",
    views: 13800,
    likes: 920,
    shares: 280,
    createdAt: "2023-02-28",
    updatedAt: "2023-02-28",
  },
]

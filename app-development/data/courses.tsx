"use client"

import type { User } from "./users"

export type CourseType = "self-paced" | "cohort"

export type CourseStatus = "draft" | "published" | "archived"

export type CourseModule = {
  id: string
  title: string
  description: string
  lessons: CourseLesson[]
  duration: number // in minutes
}

export type CourseLesson = {
  id: string
  title: string
  description: string
  videoUrl?: string
  codeSnippets?: string[]
  resources?: {
    title: string
    url: string
    type: "article" | "video" | "github" | "other"
  }[]
  assignment?: {
    description: string
    dueDate?: string
    submissionType: "github" | "text" | "file" | "link"
  }
  duration: number // in minutes
}

export type Course = {
  id: string
  title: string
  slug: string
  description: string
  longDescription: string
  thumbnail: string
  instructor: string // User ID
  instructorDetails?: User
  type: CourseType
  status: CourseStatus
  price: number | null // null means free
  tags: string[]
  level: "beginner" | "intermediate" | "advanced"
  prerequisites: string[]
  modules: CourseModule[]
  totalDuration: number // in minutes
  enrolledStudents: number
  rating: number
  reviews: number
  createdAt: string
  updatedAt: string
  startDate?: string // for cohort courses
  endDate?: string // for cohort courses
  maxStudents?: number // for cohort courses
  features: string[]
  discordChannel?: string
  githubRepo?: string
}

export const mockCourses: Course[] = [
  {
    id: "c1",
    title: "Modern React Development with TypeScript",
    slug: "modern-react-typescript",
    description: "Master React 18 with TypeScript, hooks, and modern best practices",
    longDescription:
      "This comprehensive course takes you from React basics to advanced patterns. You'll learn how to build scalable, type-safe applications with React 18 and TypeScript. We'll cover hooks in depth, state management solutions, performance optimization, and how to architect large React applications.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u1", // Sarah Johnson
    type: "cohort",
    status: "published",
    price: 199,
    tags: ["React", "TypeScript", "Frontend", "Web Development"],
    level: "intermediate",
    prerequisites: ["Basic JavaScript knowledge", "HTML & CSS fundamentals"],
    modules: [
      {
        id: "m1",
        title: "React Fundamentals",
        description: "Core concepts of React and component-based architecture",
        duration: 180,
        lessons: [
          {
            id: "l1",
            title: "Introduction to React",
            description: "Overview of React and its core principles",
            videoUrl: "https://example.com/videos/intro-react",
            duration: 45,
            resources: [
              {
                title: "React Documentation",
                url: "https://reactjs.org/docs/getting-started.html",
                type: "article",
              },
            ],
          },
          {
            id: "l2",
            title: "Components and Props",
            description: "Creating and composing React components",
            videoUrl: "https://example.com/videos/components",
            duration: 60,
            codeSnippets: ["function Welcome(props) {\n  return <h1>Hello, {props.name}</h1>;\n}"],
            assignment: {
              description: "Create a profile card component that accepts name, title, and avatar as props",
              submissionType: "github",
            },
          },
          {
            id: "l3",
            title: "State and Lifecycle",
            description: "Managing state and component lifecycle",
            videoUrl: "https://example.com/videos/state-lifecycle",
            duration: 75,
            codeSnippets: [
              "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>Click me</button>\n    </div>\n  );\n}",
            ],
          },
        ],
      },
      {
        id: "m2",
        title: "TypeScript Integration",
        description: "Adding type safety to your React applications",
        duration: 240,
        lessons: [
          {
            id: "l4",
            title: "TypeScript Basics for React",
            description: "Essential TypeScript concepts for React development",
            videoUrl: "https://example.com/videos/ts-basics",
            duration: 60,
          },
          {
            id: "l5",
            title: "Typing Props and State",
            description: "How to properly type component props and state",
            videoUrl: "https://example.com/videos/typing-props-state",
            duration: 90,
            codeSnippets: [
              "type UserProps = {\n  name: string;\n  age: number;\n  isAdmin?: boolean;\n};\n\nfunction User({ name, age, isAdmin = false }: UserProps) {\n  return (\n    <div>\n      <h2>{name} ({age})</h2>\n      {isAdmin && <span>Admin User</span>}\n    </div>\n  );\n}",
            ],
            assignment: {
              description: "Convert your profile card component to TypeScript with proper typing",
              submissionType: "github",
            },
          },
          {
            id: "l6",
            title: "Advanced TypeScript Patterns",
            description: "Generic components, utility types, and advanced patterns",
            videoUrl: "https://example.com/videos/advanced-ts",
            duration: 90,
          },
        ],
      },
    ],
    totalDuration: 420, // 7 hours
    enrolledStudents: 856,
    rating: 4.8,
    reviews: 124,
    createdAt: "2023-01-20",
    updatedAt: "2023-05-15",
    startDate: "2023-06-01",
    endDate: "2023-07-15",
    maxStudents: 100,
    features: [
      "Weekly live coding sessions",
      "Private Discord community",
      "Code reviews",
      "Capstone project",
      "Certificate of completion",
    ],
    discordChannel: "https://discord.gg/react-ts-cohort",
    githubRepo: "https://github.com/sarahcodes/react-ts-course",
  },
  {
    id: "c2",
    title: "Backend Development with Node.js and Express",
    slug: "backend-nodejs-express",
    description: "Build scalable and robust backend systems with Node.js",
    longDescription:
      "Learn how to create production-ready backend applications using Node.js, Express, and MongoDB. This course covers RESTful API design, authentication, database modeling, error handling, testing, and deployment. By the end, you'll be able to build complete backend systems that can power modern web and mobile applications.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u2", // David Chen
    type: "self-paced",
    status: "published",
    price: 149,
    tags: ["Node.js", "Express", "Backend", "MongoDB"],
    level: "intermediate",
    prerequisites: ["JavaScript fundamentals", "Basic understanding of HTTP"],
    modules: [
      {
        id: "m1",
        title: "Node.js Fundamentals",
        description: "Core concepts of Node.js and server-side JavaScript",
        duration: 180,
        lessons: [
          {
            id: "l1",
            title: "Introduction to Node.js",
            description: "Understanding Node.js architecture and event loop",
            videoUrl: "https://example.com/videos/intro-nodejs",
            duration: 60,
          },
          {
            id: "l2",
            title: "Modules and Package Management",
            description: "Working with npm and creating modular applications",
            videoUrl: "https://example.com/videos/npm-modules",
            duration: 45,
          },
          {
            id: "l3",
            title: "Asynchronous Programming",
            description: "Callbacks, Promises, and async/await",
            videoUrl: "https://example.com/videos/async-nodejs",
            duration: 75,
            codeSnippets: [
              "async function fetchData() {\n  try {\n    const response = await fetch('https://api.example.com/data');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Error fetching data:', error);\n  }\n}",
            ],
            assignment: {
              description: "Create a utility that reads multiple files asynchronously and combines their contents",
              submissionType: "github",
            },
          },
        ],
      },
      {
        id: "m2",
        title: "Building APIs with Express",
        description: "Creating RESTful APIs using Express.js",
        duration: 210,
        lessons: [
          {
            id: "l4",
            title: "Express.js Basics",
            description: "Setting up Express and creating routes",
            videoUrl: "https://example.com/videos/express-basics",
            duration: 60,
            codeSnippets: [
              "const express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.send('Hello World!');\n});\n\napp.listen(3000, () => {\n  console.log('Server running on port 3000');\n});",
            ],
          },
          {
            id: "l5",
            title: "Middleware and Error Handling",
            description: "Using middleware for authentication, logging, and error handling",
            videoUrl: "https://example.com/videos/express-middleware",
            duration: 75,
          },
          {
            id: "l6",
            title: "RESTful API Design",
            description: "Best practices for designing RESTful APIs",
            videoUrl: "https://example.com/videos/rest-api-design",
            duration: 75,
            assignment: {
              description: "Design and implement a RESTful API for a blog with posts and comments",
              submissionType: "github",
            },
          },
        ],
      },
    ],
    totalDuration: 390, // 6.5 hours
    enrolledStudents: 723,
    rating: 4.7,
    reviews: 98,
    createdAt: "2023-02-10",
    updatedAt: "2023-04-20",
    features: [
      "Comprehensive video lessons",
      "Practical exercises",
      "Downloadable source code",
      "Q&A support",
      "Certificate of completion",
    ],
    githubRepo: "https://github.com/davidchen/nodejs-express-course",
  },
  {
    id: "c3",
    title: "Cloud Infrastructure with AWS",
    slug: "cloud-infrastructure-aws",
    description: "Master AWS services and build scalable cloud infrastructure",
    longDescription:
      "This course provides a deep dive into Amazon Web Services (AWS) for developers and DevOps engineers. You'll learn how to design, deploy, and manage applications on AWS, implement infrastructure as code, set up CI/CD pipelines, and optimize for performance and cost. Perfect for developers looking to expand their cloud skills.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u3", // Maya Patel
    type: "cohort",
    status: "published",
    price: 249,
    tags: ["AWS", "Cloud", "DevOps", "Infrastructure"],
    level: "advanced",
    prerequisites: ["Basic Linux knowledge", "Command line familiarity", "Some programming experience"],
    modules: [
      {
        id: "m1",
        title: "AWS Fundamentals",
        description: "Core AWS services and concepts",
        duration: 240,
        lessons: [
          {
            id: "l1",
            title: "AWS Account Setup and IAM",
            description: "Setting up your AWS account and managing access",
            videoUrl: "https://example.com/videos/aws-setup",
            duration: 60,
          },
          {
            id: "l2",
            title: "Compute Services: EC2 and Lambda",
            description: "Understanding AWS compute options",
            videoUrl: "https://example.com/videos/aws-compute",
            duration: 90,
            assignment: {
              description: "Deploy a simple web application on EC2",
              submissionType: "link",
            },
          },
          {
            id: "l3",
            title: "Storage Services: S3 and EBS",
            description: "Managing data in AWS",
            videoUrl: "https://example.com/videos/aws-storage",
            duration: 90,
          },
        ],
      },
      {
        id: "m2",
        title: "Infrastructure as Code",
        description: "Automating infrastructure with CloudFormation and Terraform",
        duration: 270,
        lessons: [
          {
            id: "l4",
            title: "Introduction to IaC",
            description: "Benefits and approaches to Infrastructure as Code",
            videoUrl: "https://example.com/videos/intro-iac",
            duration: 60,
          },
          {
            id: "l5",
            title: "CloudFormation Basics",
            description: "Creating and managing AWS resources with CloudFormation",
            videoUrl: "https://example.com/videos/cloudformation",
            duration: 90,
            codeSnippets: [
              "Resources:\n  MyS3Bucket:\n    Type: 'AWS::S3::Bucket'\n    Properties:\n      BucketName: my-unique-bucket-name\n      AccessControl: Private\n      VersioningConfiguration:\n        Status: Enabled",
            ],
          },
          {
            id: "l6",
            title: "Terraform with AWS",
            description: "Using Terraform to provision AWS infrastructure",
            videoUrl: "https://example.com/videos/terraform-aws",
            duration: 120,
            assignment: {
              description: "Create a Terraform configuration to deploy a multi-tier application",
              submissionType: "github",
            },
          },
        ],
      },
    ],
    totalDuration: 510, // 8.5 hours
    enrolledStudents: 412,
    rating: 4.9,
    reviews: 67,
    createdAt: "2023-03-15",
    updatedAt: "2023-05-10",
    startDate: "2023-06-15",
    endDate: "2023-08-15",
    maxStudents: 50,
    features: [
      "Bi-weekly live workshops",
      "Hands-on labs with AWS credits",
      "Real-world projects",
      "1:1 architecture review session",
      "AWS certification preparation",
    ],
    discordChannel: "https://discord.gg/aws-cloud-cohort",
    githubRepo: "https://github.com/mayapatel/aws-cloud-course",
  },
  {
    id: "c4",
    title: "Machine Learning for Developers",
    slug: "machine-learning-developers",
    description: "Practical machine learning with Python and TensorFlow",
    longDescription:
      "This course bridges the gap between software development and machine learning. Designed specifically for developers, it focuses on practical implementation rather than theoretical concepts. You'll learn how to integrate ML models into your applications, work with popular frameworks like TensorFlow and PyTorch, and deploy models to production.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    instructor: "u5", // Emma Wilson
    type: "self-paced",
    status: "published",
    price: 199,
    tags: ["Machine Learning", "Python", "TensorFlow", "AI"],
    level: "intermediate",
    prerequisites: ["Python basics", "Some programming experience"],
    modules: [
      {
        id: "m1",
        title: "ML Fundamentals for Developers",
        description: "Essential machine learning concepts from a developer's perspective",
        duration: 180,
        lessons: [
          {
            id: "l1",
            title: "Machine Learning Workflow",
            description: "Understanding the ML development lifecycle",
            videoUrl: "https://example.com/videos/ml-workflow",
            duration: 45,
          },
          {
            id: "l2",
            title: "Data Preparation and Feature Engineering",
            description: "Preparing data for machine learning models",
            videoUrl: "https://example.com/videos/data-prep",
            duration: 60,
            codeSnippets: [
              "import pandas as pd\nfrom sklearn.preprocessing import StandardScaler\n\n# Load data\ndf = pd.read_csv('data.csv')\n\n# Handle missing values\ndf.fillna(df.mean(), inplace=True)\n\n# Normalize features\nscaler = StandardScaler()\ndf_scaled = scaler.fit_transform(df)",
            ],
          },
          {
            id: "l3",
            title: "Model Selection and Evaluation",
            description: "Choosing and evaluating the right ML models",
            videoUrl: "https://example.com/videos/model-selection",
            duration: 75,
            assignment: {
              description: "Compare performance of different models on a classification task",
              submissionType: "github",
            },
          },
        ],
      },
      {
        id: "m2",
        title: "Deep Learning with TensorFlow",
        description: "Building neural networks with TensorFlow",
        duration: 240,
        lessons: [
          {
            id: "l4",
            title: "TensorFlow Basics",
            description: "Getting started with TensorFlow",
            videoUrl: "https://example.com/videos/tensorflow-basics",
            duration: 60,
          },
          {
            id: "l5",
            title: "Building Neural Networks",
            description: "Creating and training neural networks",
            videoUrl: "https://example.com/videos/neural-networks",
            duration: 90,
            codeSnippets: [
              "import tensorflow as tf\n\nmodel = tf.keras.Sequential([\n  tf.keras.layers.Dense(128, activation='relu', input_shape=(784,)),\n  tf.keras.layers.Dropout(0.2),\n  tf.keras.layers.Dense(10, activation='softmax')\n])\n\nmodel.compile(\n  optimizer='adam',\n  loss='sparse_categorical_crossentropy',\n  metrics=['accuracy']\n)",
            ],
          },
          {
            id: "l6",
            title: "Computer Vision Applications",
            description: "Image classification and object detection",
            videoUrl: "https://example.com/videos/computer-vision",
            duration: 90,
            assignment: {
              description: "Build an image classifier for a custom dataset",
              submissionType: "github",
            },
          },
        ],
      },
    ],
    totalDuration: 420, // 7 hours
    enrolledStudents: 1250,
    rating: 4.8,
    reviews: 215,
    createdAt: "2023-01-10",
    updatedAt: "2023-04-25",
    features: [
      "Hands-on coding exercises",
      "Real-world datasets",
      "Model deployment tutorials",
      "Jupyter notebooks",
      "Certificate of completion",
    ],
    githubRepo: "https://github.com/emmawilson/ml-for-devs",
  },
]

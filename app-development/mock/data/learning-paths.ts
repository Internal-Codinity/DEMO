export type LearningPathLevel = "beginner" | "intermediate" | "advanced" | "all-levels"

export type LearningPathMilestone = {
  id: string
  title: string
  description: string
  courses: string[] // Course IDs
  projects?: string[] // Project IDs
  quizzes?: string[] // Quiz IDs
  estimatedHours: number
  order: number
}

export type LearningPath = {
  id: string
  title: string
  slug: string
  description: string
  longDescription?: string
  thumbnail: string
  level: LearningPathLevel
  duration: {
    weeks: number
    hoursPerWeek: number
  }
  techStacks: string[] // Tech Stack IDs
  milestones: LearningPathMilestone[]
  enrolledStudents: number
  rating: number
  reviews: number
  creator: string // User ID
  featured: boolean
  certificate: boolean
  createdAt: string
  updatedAt: string
}

export const mockLearningPaths: LearningPath[] = [
  {
    id: "lp1",
    title: "Become a Frontend Developer in 8 Weeks",
    slug: "frontend-developer-8-weeks",
    description: "Master modern frontend development with React, TypeScript, and Next.js",
    longDescription:
      "This comprehensive learning path will take you from the basics of HTML, CSS, and JavaScript to building complex, production-ready applications with React, TypeScript, and Next.js. You'll learn modern frontend development practices, state management, responsive design, and how to build performant web applications. By the end of this path, you'll have the skills and portfolio to apply for frontend developer positions.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    level: "beginner",
    duration: {
      weeks: 8,
      hoursPerWeek: 15,
    },
    techStacks: ["ts1", "ts2", "ts5", "ts6", "ts10"], // React, TypeScript, Next.js, Tailwind, Redux
    milestones: [
      {
        id: "m1",
        title: "Web Development Fundamentals",
        description: "Learn the basics of HTML, CSS, and JavaScript",
        courses: ["c1"], // Placeholder course IDs
        estimatedHours: 20,
        order: 1,
      },
      {
        id: "m2",
        title: "JavaScript Deep Dive",
        description: "Master modern JavaScript concepts and ES6+ features",
        courses: ["c2"],
        estimatedHours: 25,
        order: 2,
      },
      {
        id: "m3",
        title: "React Fundamentals",
        description: "Learn component-based architecture with React",
        courses: ["c3"],
        projects: ["p1"],
        estimatedHours: 30,
        order: 3,
      },
      {
        id: "m4",
        title: "TypeScript for React Developers",
        description: "Add type safety to your React applications",
        courses: ["c4"],
        quizzes: ["q1"],
        estimatedHours: 20,
        order: 4,
      },
      {
        id: "m5",
        title: "State Management with Redux",
        description: "Learn global state management patterns",
        courses: ["c5"],
        estimatedHours: 15,
        order: 5,
      },
      {
        id: "m6",
        title: "Next.js and Server-Side Rendering",
        description: "Build production-ready applications with Next.js",
        courses: ["c6"],
        projects: ["p2"],
        estimatedHours: 25,
        order: 6,
      },
      {
        id: "m7",
        title: "Modern CSS and Tailwind",
        description: "Master responsive design and utility-first CSS",
        courses: ["c7"],
        estimatedHours: 15,
        order: 7,
      },
      {
        id: "m8",
        title: "Capstone Project",
        description: "Build a complete frontend application from scratch",
        projects: ["p3"],
        estimatedHours: 30,
        order: 8,
      },
    ],
    enrolledStudents: 1250,
    rating: 4.8,
    reviews: 156,
    creator: "u1", // Sarah Johnson
    featured: true,
    certificate: true,
    createdAt: "2023-01-15",
    updatedAt: "2023-05-10",
  },
  {
    id: "lp2",
    title: "Master DevOps with AWS in 10 Weeks",
    slug: "devops-aws-10-weeks",
    description: "Learn cloud infrastructure, CI/CD, and containerization with AWS",
    longDescription:
      "This learning path will teach you the essential skills needed to become a DevOps engineer specializing in AWS. You'll learn infrastructure as code, containerization with Docker, orchestration with Kubernetes, CI/CD pipelines, monitoring, and security best practices. By the end of this path, you'll be able to design, deploy, and manage scalable cloud infrastructure on AWS.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    level: "intermediate",
    duration: {
      weeks: 10,
      hoursPerWeek: 12,
    },
    techStacks: ["ts9", "ts11", "ts12"], // Docker, Kubernetes, AWS
    milestones: [
      {
        id: "m1",
        title: "DevOps Fundamentals",
        description: "Understand DevOps principles and practices",
        courses: ["c8"],
        estimatedHours: 15,
        order: 1,
      },
      {
        id: "m2",
        title: "AWS Essentials",
        description: "Learn core AWS services and concepts",
        courses: ["c9"],
        quizzes: ["q2"],
        estimatedHours: 25,
        order: 2,
      },
      {
        id: "m3",
        title: "Infrastructure as Code with Terraform",
        description: "Automate infrastructure provisioning",
        courses: ["c10"],
        projects: ["p4"],
        estimatedHours: 20,
        order: 3,
      },
      {
        id: "m4",
        title: "Containerization with Docker",
        description: "Build, ship, and run applications in containers",
        courses: ["c11"],
        estimatedHours: 15,
        order: 4,
      },
      {
        id: "m5",
        title: "Container Orchestration with Kubernetes",
        description: "Manage containerized applications at scale",
        courses: ["c12"],
        projects: ["p5"],
        estimatedHours: 25,
        order: 5,
      },
      {
        id: "m6",
        title: "CI/CD Pipelines",
        description: "Implement continuous integration and deployment",
        courses: ["c13"],
        estimatedHours: 20,
        order: 6,
      },
      {
        id: "m7",
        title: "Monitoring and Logging",
        description: "Set up monitoring, alerting, and logging systems",
        courses: ["c14"],
        estimatedHours: 15,
        order: 7,
      },
      {
        id: "m8",
        title: "Security Best Practices",
        description: "Implement security controls and compliance",
        courses: ["c15"],
        quizzes: ["q3"],
        estimatedHours: 15,
        order: 8,
      },
      {
        id: "m9",
        title: "Serverless Architecture",
        description: "Build applications using AWS Lambda and serverless services",
        courses: ["c16"],
        estimatedHours: 20,
        order: 9,
      },
      {
        id: "m10",
        title: "Capstone Project",
        description: "Design and implement a complete DevOps pipeline for a real application",
        projects: ["p6"],
        estimatedHours: 30,
        order: 10,
      },
    ],
    enrolledStudents: 850,
    rating: 4.7,
    reviews: 92,
    creator: "u3", // Maya Patel
    featured: true,
    certificate: true,
    createdAt: "2023-02-10",
    updatedAt: "2023-05-15",
  },
  {
    id: "lp3",
    title: "AI and Machine Learning Fundamentals",
    slug: "ai-ml-fundamentals",
    description: "Learn the basics of AI and machine learning with Python",
    longDescription:
      "This learning path introduces you to the world of artificial intelligence and machine learning using Python. You'll learn the mathematical foundations, popular libraries like TensorFlow and PyTorch, and how to build and deploy machine learning models. Perfect for developers looking to add AI capabilities to their skillset.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    level: "intermediate",
    duration: {
      weeks: 12,
      hoursPerWeek: 10,
    },
    techStacks: ["ts13", "ts14", "ts15"], // Python, TensorFlow, PyTorch
    milestones: [
      {
        id: "m1",
        title: "Python for Data Science",
        description: "Learn Python fundamentals for data science",
        courses: ["c17"],
        estimatedHours: 20,
        order: 1,
      },
      {
        id: "m2",
        title: "Mathematics for Machine Learning",
        description: "Understand the math behind ML algorithms",
        courses: ["c18"],
        quizzes: ["q4"],
        estimatedHours: 25,
        order: 2,
      },
      {
        id: "m3",
        title: "Data Preprocessing and Visualization",
        description: "Learn to clean, transform, and visualize data",
        courses: ["c19"],
        projects: ["p7"],
        estimatedHours: 20,
        order: 3,
      },
      {
        id: "m4",
        title: "Machine Learning Algorithms",
        description: "Understand supervised and unsupervised learning",
        courses: ["c20"],
        quizzes: ["q5"],
        estimatedHours: 30,
        order: 4,
      },
      {
        id: "m5",
        title: "Deep Learning Fundamentals",
        description: "Learn neural networks and deep learning concepts",
        courses: ["c21"],
        estimatedHours: 25,
        order: 5,
      },
      {
        id: "m6",
        title: "TensorFlow in Practice",
        description: "Build models with TensorFlow and Keras",
        courses: ["c22"],
        projects: ["p8"],
        estimatedHours: 25,
        order: 6,
      },
      {
        id: "m7",
        title: "Computer Vision",
        description: "Image classification and object detection",
        courses: ["c23"],
        estimatedHours: 20,
        order: 7,
      },
      {
        id: "m8",
        title: "Natural Language Processing",
        description: "Text analysis and language models",
        courses: ["c24"],
        estimatedHours: 20,
        order: 8,
      },
      {
        id: "m9",
        title: "Model Deployment",
        description: "Deploy ML models to production",
        courses: ["c25"],
        estimatedHours: 15,
        order: 9,
      },
      {
        id: "m10",
        title: "Capstone Project",
        description: "Build and deploy a complete ML solution",
        projects: ["p9"],
        estimatedHours: 30,
        order: 10,
      },
    ],
    enrolledStudents: 1050,
    rating: 4.9,
    reviews: 128,
    creator: "u5", // Emma Wilson
    featured: true,
    certificate: true,
    createdAt: "2023-03-05",
    updatedAt: "2023-05-20",
  },
]

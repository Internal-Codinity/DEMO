export type ProjectDifficulty = "beginner" | "intermediate" | "advanced"

export type ProjectResource = {
  title: string
  url: string
  type: "article" | "video" | "documentation" | "github" | "other"
}

export type ProjectMilestone = {
  id: string
  title: string
  description: string
  tasks: {
    id: string
    description: string
    hints?: string[]
  }[]
  order: number
}

export type ProjectSubmission = {
  id: string
  userId: string
  projectId: string
  repositoryUrl: string
  demoUrl?: string
  feedback?: {
    rating: number
    comment: string
    reviewerId: string
    createdAt: string
  }[]
  status: "submitted" | "reviewed" | "featured"
  createdAt: string
}

export type Project = {
  id: string
  title: string
  slug: string
  description: string
  longDescription: string
  thumbnail: string
  difficulty: ProjectDifficulty
  techStacks: string[] // Tech Stack IDs
  estimatedHours: number
  creator: string // User ID
  resources: ProjectResource[]
  milestones: ProjectMilestone[]
  starterRepo?: string
  submissions: ProjectSubmission[]
  featured: boolean
  createdAt: string
  updatedAt: string
}

export const mockProjects: Project[] = [
  {
    id: "p1",
    title: "Build a Modern React Dashboard",
    slug: "modern-react-dashboard",
    description: "Create a responsive admin dashboard with React, TypeScript, and Tailwind CSS",
    longDescription:
      "In this project, you'll build a complete admin dashboard application with React, TypeScript, and Tailwind CSS. You'll implement features like data visualization with charts, responsive layouts, dark mode, authentication, and data tables. This project will help you practice component composition, state management, and responsive design patterns.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    difficulty: "intermediate",
    techStacks: ["ts1", "ts2", "ts6", "ts10"], // React, TypeScript, Tailwind, Redux
    estimatedHours: 25,
    creator: "u1", // Sarah Johnson
    resources: [
      {
        title: "React Dashboard Design Principles",
        url: "https://example.com/dashboard-design",
        type: "article",
      },
      {
        title: "Data Visualization Best Practices",
        url: "https://example.com/data-viz",
        type: "article",
      },
      {
        title: "Tailwind CSS Documentation",
        url: "https://tailwindcss.com/docs",
        type: "documentation",
      },
    ],
    milestones: [
      {
        id: "m1",
        title: "Project Setup and Layout",
        description: "Set up the project and create the basic layout structure",
        tasks: [
          {
            id: "t1",
            description: "Initialize a new React project with TypeScript",
            hints: ["Use Create React App or Vite with TypeScript template"],
          },
          {
            id: "t2",
            description: "Set up Tailwind CSS",
            hints: ["Follow the official Tailwind CSS installation guide"],
          },
          {
            id: "t3",
            description: "Create the main layout components (Sidebar, Header, Content area)",
            hints: ["Use flexbox or grid for the layout structure"],
          },
        ],
        order: 1,
      },
      {
        id: "m2",
        title: "Authentication and User Management",
        description: "Implement user authentication and profile management",
        tasks: [
          {
            id: "t4",
            description: "Create login and registration forms",
            hints: ["Use form validation libraries like Formik or React Hook Form"],
          },
          {
            id: "t5",
            description: "Implement authentication state management",
            hints: ["Use Context API or Redux for global auth state"],
          },
          {
            id: "t6",
            description: "Add protected routes",
            hints: ["Create a higher-order component or custom hook for route protection"],
          },
        ],
        order: 2,
      },
      {
        id: "m3",
        title: "Dashboard Widgets and Charts",
        description: "Create various dashboard widgets and data visualizations",
        tasks: [
          {
            id: "t7",
            description: "Implement summary cards for key metrics",
            hints: ["Use Tailwind CSS for styling the cards"],
          },
          {
            id: "t8",
            description: "Add line and bar charts for data visualization",
            hints: ["Use libraries like Chart.js, Recharts, or D3.js"],
          },
          {
            id: "t9",
            description: "Create a responsive data table component",
            hints: ["Implement sorting, filtering, and pagination features"],
          },
        ],
        order: 3,
      },
      {
        id: "m4",
        title: "Theme Switching and Final Touches",
        description: "Add dark mode support and finalize the project",
        tasks: [
          {
            id: "t10",
            description: "Implement dark mode toggle",
            hints: ["Use CSS variables or Tailwind's dark mode feature"],
          },
          {
            id: "t11",
            description: "Add responsive design for mobile devices",
            hints: ["Test on different screen sizes and implement mobile navigation"],
          },
          {
            id: "t12",
            description: "Optimize performance and add loading states",
            hints: ["Use React.memo, useMemo, and useCallback for optimization"],
          },
        ],
        order: 4,
      },
    ],
    starterRepo: "https://github.com/sarahcodes/react-dashboard-starter",
    submissions: [
      {
        id: "s1",
        userId: "u4", // Alex Rodriguez
        projectId: "p1",
        repositoryUrl: "https://github.com/alexrodriguez/react-dashboard",
        demoUrl: "https://react-dashboard-alex.vercel.app",
        feedback: [
          {
            rating: 4,
            comment:
              "Great implementation! The code is clean and well-organized. Consider adding more comments for better readability.",
            reviewerId: "u1", // Sarah Johnson
            createdAt: "2023-05-20",
          },
        ],
        status: "reviewed",
        createdAt: "2023-05-15",
      },
    ],
    featured: true,
    createdAt: "2023-04-10",
    updatedAt: "2023-05-05",
  },
  {
    id: "p2",
    title: "Serverless E-commerce API",
    slug: "serverless-ecommerce-api",
    description: "Build a complete e-commerce backend with AWS Lambda and DynamoDB",
    longDescription:
      "In this project, you'll create a serverless e-commerce API using AWS Lambda, API Gateway, and DynamoDB. You'll implement features like product catalog, shopping cart, user authentication, order processing, and payment integration. This project will help you understand serverless architecture, NoSQL database design, and cloud infrastructure.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    difficulty: "advanced",
    techStacks: ["ts3", "ts12"], // Node.js, AWS
    estimatedHours: 35,
    creator: "u3", // Maya Patel
    resources: [
      {
        title: "Serverless Architecture Patterns",
        url: "https://example.com/serverless-patterns",
        type: "article",
      },
      {
        title: "DynamoDB Data Modeling",
        url: "https://example.com/dynamodb-modeling",
        type: "article",
      },
      {
        title: "AWS Lambda Documentation",
        url: "https://docs.aws.amazon.com/lambda/",
        type: "documentation",
      },
    ],
    milestones: [
      {
        id: "m1",
        title: "Project Setup and Infrastructure",
        description: "Set up the serverless project and infrastructure",
        tasks: [
          {
            id: "t1",
            description: "Initialize a new Serverless Framework project",
            hints: ["Use the Serverless Framework or AWS CDK"],
          },
          {
            id: "t2",
            description: "Configure AWS services and permissions",
            hints: ["Set up IAM roles and policies for Lambda functions"],
          },
          {
            id: "t3",
            description: "Design and create DynamoDB tables",
            hints: ["Consider access patterns when designing the schema"],
          },
        ],
        order: 1,
      },
      {
        id: "m2",
        title: "Product Catalog and User Authentication",
        description: "Implement product management and user authentication",
        tasks: [
          {
            id: "t4",
            description: "Create CRUD endpoints for products",
            hints: ["Implement filtering, sorting, and pagination"],
          },
          {
            id: "t5",
            description: "Set up user authentication with Cognito or JWT",
            hints: ["Implement registration, login, and token validation"],
          },
          {
            id: "t6",
            description: "Add role-based access control",
            hints: ["Create admin and customer roles with different permissions"],
          },
        ],
        order: 2,
      },
      {
        id: "m3",
        title: "Shopping Cart and Order Processing",
        description: "Implement shopping cart and order management",
        tasks: [
          {
            id: "t7",
            description: "Create shopping cart endpoints",
            hints: ["Implement add, update, remove, and get cart items"],
          },
          {
            id: "t8",
            description: "Build order creation and management",
            hints: ["Handle order status transitions and notifications"],
          },
          {
            id: "t9",
            description: "Implement inventory management",
            hints: ["Update product stock when orders are placed"],
          },
        ],
        order: 3,
      },
      {
        id: "m4",
        title: "Payment Integration and Deployment",
        description: "Add payment processing and deploy the API",
        tasks: [
          {
            id: "t10",
            description: "Integrate with a payment gateway (Stripe or PayPal)",
            hints: ["Implement payment intent creation and webhook handling"],
          },
          {
            id: "t11",
            description: "Add API documentation with Swagger or OpenAPI",
            hints: ["Document all endpoints, parameters, and responses"],
          },
          {
            id: "t12",
            description: "Deploy to production and set up monitoring",
            hints: ["Configure CloudWatch alarms and logs"],
          },
        ],
        order: 4,
      },
    ],
    starterRepo: "https://github.com/mayapatel/serverless-ecommerce-starter",
    submissions: [
      {
        id: "s1",
        userId: "u2", // David Chen
        projectId: "p2",
        repositoryUrl: "https://github.com/davidchen/serverless-ecommerce",
        demoUrl: "https://api.serverless-ecommerce-david.com",
        feedback: [
          {
            rating: 5,
            comment:
              "Excellent implementation! The architecture is well-designed and the code is very clean. Great job on the documentation too.",
            reviewerId: "u3", // Maya Patel
            createdAt: "2023-05-25",
          },
        ],
        status: "featured",
        createdAt: "2023-05-18",
      },
    ],
    featured: true,
    createdAt: "2023-03-15",
    updatedAt: "2023-05-10",
  },
  {
    id: "p3",
    title: "AI Image Generation Web App",
    slug: "ai-image-generation-app",
    description: "Build a web application that generates images using machine learning models",
    longDescription:
      "In this project, you'll create a web application that allows users to generate images using AI models. You'll integrate with Hugging Face's API or similar services to access state-of-the-art image generation models. The app will include features like text-to-image generation, style transfer, image editing, and user galleries. This project will help you understand how to integrate AI capabilities into web applications.",
    thumbnail: "/placeholder.svg?height=400&width=600",
    difficulty: "intermediate",
    techStacks: ["ts1", "ts5", "ts13", "ts14"], // React, Next.js, Python, TensorFlow
    estimatedHours: 30,
    creator: "u5", // Emma Wilson
    resources: [
      {
        title: "Introduction to Generative AI",
        url: "https://example.com/intro-generative-ai",
        type: "article",
      },
      {
        title: "Hugging Face API Documentation",
        url: "https://huggingface.co/docs/api-inference/",
        type: "documentation",
      },
      {
        title: "Building AI-powered Web Applications",
        url: "https://example.com/ai-web-apps",
        type: "video",
      },
    ],
    milestones: [
      {
        id: "m1",
        title: "Project Setup and UI Design",
        description: "Set up the project and create the user interface",
        tasks: [
          {
            id: "t1",
            description: "Initialize a Next.js project",
            hints: ["Use the Next.js create-next-app command"],
          },
          {
            id: "t2",
            description: "Design the main UI components",
            hints: ["Create a clean, intuitive interface for image generation"],
          },
          {
            id: "t3",
            description: "Implement responsive layout",
            hints: ["Ensure the app works well on mobile and desktop"],
          },
        ],
        order: 1,
      },
      {
        id: "m2",
        title: "AI Integration and Image Generation",
        description: "Integrate with AI models for image generation",
        tasks: [
          {
            id: "t4",
            description: "Set up API connections to Hugging Face or similar services",
            hints: ["Create a server-side API route to handle model requests"],
          },
          {
            id: "t5",
            description: "Implement text-to-image generation",
            hints: ["Allow users to enter prompts to generate images"],
          },
          {
            id: "t6",
            description: "Add style transfer functionality",
            hints: ["Let users apply artistic styles to existing images"],
          },
        ],
        order: 2,
      },
      {
        id: "m3",
        title: "User Management and Galleries",
        description: "Add user authentication and image galleries",
        tasks: [
          {
            id: "t7",
            description: "Implement user authentication",
            hints: ["Use NextAuth.js or a similar authentication solution"],
          },
          {
            id: "t8",
            description: "Create user galleries for saved images",
            hints: ["Allow users to save and organize generated images"],
          },
          {
            id: "t9",
            description: "Add social sharing features",
            hints: ["Let users share their generated images on social media"],
          },
        ],
        order: 3,
      },
      {
        id: "m4",
        title: "Advanced Features and Deployment",
        description: "Add advanced features and deploy the application",
        tasks: [
          {
            id: "t10",
            description: "Implement image editing capabilities",
            hints: ["Allow users to modify generated images"],
          },
          {
            id: "t11",
            description: "Add batch processing for multiple images",
            hints: ["Let users generate variations or sets of images"],
          },
          {
            id: "t12",
            description: "Deploy to Vercel or similar platform",
            hints: ["Set up environment variables and optimize for production"],
          },
        ],
        order: 4,
      },
    ],
    starterRepo: "https://github.com/emmawilson/ai-image-generator-starter",
    submissions: [
      {
        id: "s1",
        userId: "u1", // Sarah Johnson
        projectId: "p3",
        repositoryUrl: "https://github.com/sarahcodes/ai-image-generator",
        demoUrl: "https://ai-image-generator-sarah.vercel.app",
        feedback: [
          {
            rating: 5,
            comment:
              "Incredible implementation! The UI is beautiful and the integration with the AI models is seamless. Love the gallery feature.",
            reviewerId: "u5", // Emma Wilson
            createdAt: "2023-06-02",
          },
        ],
        status: "featured",
        createdAt: "2023-05-28",
      },
    ],
    featured: true,
    createdAt: "2023-04-20",
    updatedAt: "2023-05-25",
  },
]

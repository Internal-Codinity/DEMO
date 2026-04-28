export type EventType = "livestream" | "hackathon" | "workshop" | "talk" | "showcase"

export type EventStatus = "upcoming" | "live" | "past" | "canceled"

export type Event = {
  id: string
  title: string
  slug: string
  description: string
  longDescription?: string
  type: EventType
  status: EventStatus
  startDate: string
  endDate: string
  timezone: string
  location: "online" | string
  thumbnail: string
  organizer: string // User ID
  tags: string[]
  maxAttendees?: number
  currentAttendees: number
  price: number | null // null means free
  streamUrl?: string
  recordingUrl?: string
  githubRepo?: string
  devpostLink?: string
  prizes?: {
    title: string
    description: string
    value?: string
  }[]
  sponsors?: {
    name: string
    logo: string
    website: string
    tier: "gold" | "silver" | "bronze" | "partner"
  }[]
  schedule?: {
    time: string
    title: string
    description: string
    speaker?: string
  }[]
  createdAt: string
  updatedAt: string
}

export const mockEvents: Event[] = [
  {
    id: "e1",
    title: "Building a Full-Stack App with Next.js and Supabase",
    slug: "fullstack-nextjs-supabase",
    description:
      "Live coding session: Build a complete application with authentication, database, and real-time features",
    longDescription:
      "Join Sarah for a comprehensive live coding session where she'll build a full-stack application from scratch using Next.js and Supabase. You'll learn how to implement authentication, database operations, real-time subscriptions, and deploy the application to Vercel. This is a perfect opportunity to see how modern web applications are built in real-time.",
    type: "livestream",
    status: "upcoming",
    startDate: "2023-06-15T18:00:00Z",
    endDate: "2023-06-15T20:00:00Z",
    timezone: "UTC",
    location: "online",
    thumbnail: "/placeholder.svg?height=400&width=600",
    organizer: "u1", // Sarah Johnson
    tags: ["Next.js", "Supabase", "React", "Full-Stack"],
    currentAttendees: 342,
    price: null, // Free
    streamUrl: "https://youtube.com/live/example",
    githubRepo: "https://github.com/sarahcodes/nextjs-supabase-demo",
    schedule: [
      {
        time: "18:00 - 18:15",
        title: "Introduction and Project Overview",
        description: "Overview of what we'll build and the technologies we'll use",
      },
      {
        time: "18:15 - 18:45",
        title: "Setting Up Next.js and Supabase",
        description: "Project initialization and configuration",
      },
      {
        time: "18:45 - 19:15",
        title: "Authentication and Database",
        description: "Implementing user authentication and database models",
      },
      {
        time: "19:15 - 19:45",
        title: "Building the UI and Features",
        description: "Creating the frontend and connecting it to the backend",
      },
      {
        time: "19:45 - 20:00",
        title: "Q&A and Wrap-up",
        description: "Answering questions and discussing next steps",
      },
    ],
    createdAt: "2023-05-20",
    updatedAt: "2023-05-20",
  },
  {
    id: "e2",
    title: "Cloud Infrastructure Hackathon",
    slug: "cloud-infrastructure-hackathon",
    description: "Build innovative cloud solutions and compete for prizes",
    longDescription:
      "Join our 48-hour hackathon focused on cloud infrastructure solutions. Whether you're interested in serverless architectures, containerization, or infrastructure as code, this is your chance to showcase your skills and learn from others. Teams of up to 4 people will compete to build the most innovative and well-architected cloud solutions.",
    type: "hackathon",
    status: "upcoming",
    startDate: "2023-07-22T09:00:00Z",
    endDate: "2023-07-24T09:00:00Z",
    timezone: "UTC",
    location: "online",
    thumbnail: "/placeholder.svg?height=400&width=600",
    organizer: "u3", // Maya Patel
    tags: ["Cloud", "AWS", "DevOps", "Hackathon"],
    maxAttendees: 200,
    currentAttendees: 156,
    price: null, // Free
    githubRepo: "https://github.com/mayapatel/cloud-hackathon",
    devpostLink: "https://devpost.com/cloud-infrastructure-hackathon",
    prizes: [
      {
        title: "First Place",
        description: "AWS credits, premium subscriptions, and mentorship sessions",
        value: "$2,000",
      },
      {
        title: "Second Place",
        description: "AWS credits and premium subscriptions",
        value: "$1,000",
      },
      {
        title: "Best Serverless Solution",
        description: "Special category prize for the best serverless architecture",
        value: "$500",
      },
    ],
    sponsors: [
      {
        name: "AWS",
        logo: "/placeholder.svg?height=100&width=200",
        website: "https://aws.amazon.com",
        tier: "gold",
      },
      {
        name: "Vercel",
        logo: "/placeholder.svg?height=100&width=200",
        website: "https://vercel.com",
        tier: "silver",
      },
      {
        name: "MongoDB",
        logo: "/placeholder.svg?height=100&width=200",
        website: "https://mongodb.com",
        tier: "bronze",
      },
    ],
    schedule: [
      {
        time: "Day 1 - 09:00",
        title: "Kickoff and Team Formation",
        description: "Introduction to the hackathon, rules, and team formation",
      },
      {
        time: "Day 1 - 10:00",
        title: "Hacking Begins",
        description: "Teams start working on their projects",
      },
      {
        time: "Day 1 - 14:00",
        title: "Workshop: Infrastructure as Code",
        description: "Optional workshop for participants",
        speaker: "Maya Patel",
      },
      {
        time: "Day 2 - 14:00",
        title: "Workshop: Serverless Architectures",
        description: "Optional workshop for participants",
        speaker: "Guest Speaker",
      },
      {
        time: "Day 3 - 08:00",
        title: "Submissions Due",
        description: "All projects must be submitted by this time",
      },
      {
        time: "Day 3 - 09:00",
        title: "Judging and Awards",
        description: "Project presentations, judging, and award ceremony",
      },
    ],
    createdAt: "2023-05-15",
    updatedAt: "2023-05-30",
  },
  {
    id: "e3",
    title: "Machine Learning for Web Developers",
    slug: "ml-for-web-devs",
    description: "Learn how to integrate ML models into your web applications",
    longDescription:
      "This workshop will bridge the gap between web development and machine learning. Emma will show you how to integrate pre-trained models into your web applications, build custom models for specific use cases, and optimize performance for browser environments. Perfect for web developers looking to add AI capabilities to their projects.",
    type: "workshop",
    status: "upcoming",
    startDate: "2023-06-28T15:00:00Z",
    endDate: "2023-06-28T18:00:00Z",
    timezone: "UTC",
    location: "online",
    thumbnail: "/placeholder.svg?height=400&width=600",
    organizer: "u5", // Emma Wilson
    tags: ["Machine Learning", "TensorFlow.js", "Web Development", "AI"],
    maxAttendees: 100,
    currentAttendees: 87,
    price: 49,
    streamUrl: "https://zoom.us/j/example",
    githubRepo: "https://github.com/emmawilson/ml-web-workshop",
    schedule: [
      {
        time: "15:00 - 15:30",
        title: "Introduction to ML for Web",
        description: "Overview of ML capabilities in the browser",
      },
      {
        time: "15:30 - 16:15",
        title: "TensorFlow.js Basics",
        description: "Getting started with TensorFlow.js",
      },
      {
        time: "16:15 - 16:30",
        title: "Break",
        description: "Short break",
      },
      {
        time: "16:30 - 17:30",
        title: "Building a Image Recognition App",
        description: "Hands-on project: Creating an image recognition web app",
      },
      {
        time: "17:30 - 18:00",
        title: "Deployment and Optimization",
        description: "Best practices for deploying ML models in production web apps",
      },
    ],
    createdAt: "2023-05-25",
    updatedAt: "2023-05-25",
  },
  {
    id: "e4",
    title: "Build in Public Showcase: June Edition",
    slug: "build-in-public-june",
    description: "Developers showcase their projects built in public",
    longDescription:
      "Our monthly Build in Public Showcase is back! This is your opportunity to present projects you've been building in public, get feedback from the community, and discover what others are working on. Each presenter will have 5 minutes to demo their project followed by 5 minutes of Q&A. Join us to celebrate the culture of building in public!",
    type: "showcase",
    status: "upcoming",
    startDate: "2023-06-30T17:00:00Z",
    endDate: "2023-06-30T19:00:00Z",
    timezone: "UTC",
    location: "online",
    thumbnail: "/placeholder.svg?height=400&width=600",
    organizer: "u2", // David Chen
    tags: ["Build in Public", "Demo", "Showcase", "Community"],
    currentAttendees: 124,
    price: null, // Free
    streamUrl: "https://youtube.com/live/example",
    schedule: [
      {
        time: "17:00 - 17:15",
        title: "Welcome and Introduction",
        description: "Overview of the event and introduction of presenters",
      },
      {
        time: "17:15 - 18:45",
        title: "Project Showcases",
        description: "10-minute slots (5 min demo + 5 min Q&A) for each presenter",
      },
      {
        time: "18:45 - 19:00",
        title: "Networking and Wrap-up",
        description: "Open discussion and community announcements",
      },
    ],
    createdAt: "2023-05-28",
    updatedAt: "2023-05-28",
  },
]

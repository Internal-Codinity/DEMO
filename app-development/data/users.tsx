export type UserRole = "student" | "instructor" | "admin"

export type User = {
  id: string
  name: string
  username: string
  email: string
  bio?: string
  avatar: string
  role: UserRole
  joinedAt: string
  social?: {
    twitter?: string
    github?: string
    linkedin?: string
    website?: string
  }
  skills?: string[]
  interests?: string[]
  badges?: string[] // Badge IDs
  enrolledCourses?: string[] // Course IDs
  teachingCourses?: string[] // Course IDs
  followers?: number
  following?: number
}

export const mockUsers: User[] = [
  {
    id: "u1",
    name: "Sarah Johnson",
    username: "sarahcodes",
    email: "sarah@example.com",
    bio: "Frontend developer and educator. I love teaching React and helping others level up their web development skills.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "instructor",
    joinedAt: "2022-01-15",
    social: {
      twitter: "sarahcodes",
      github: "sarahcodes",
      linkedin: "sarahjohnson",
      website: "https://sarahcodes.dev",
    },
    skills: ["React", "TypeScript", "Next.js", "CSS", "Tailwind"],
    interests: ["Web Development", "UI Design", "Accessibility", "Teaching"],
    badges: ["b1", "b2", "b5"],
    teachingCourses: ["c1"],
    followers: 1250,
    following: 84,
  },
  {
    id: "u2",
    name: "David Chen",
    username: "davidchen",
    email: "david@example.com",
    bio: "Backend developer specializing in Node.js and serverless architectures. I enjoy building scalable systems and teaching best practices.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "instructor",
    joinedAt: "2022-02-10",
    social: {
      twitter: "davidchen",
      github: "davidchen",
      linkedin: "davidchen",
      website: "https://davidchen.dev",
    },
    skills: ["Node.js", "Express", "AWS", "MongoDB", "Serverless"],
    interests: ["Backend Development", "Cloud Computing", "System Design", "Open Source"],
    badges: ["b3", "b4", "b7"],
    teachingCourses: ["c2"],
    followers: 980,
    following: 120,
  },
  {
    id: "u3",
    name: "Maya Patel",
    username: "mayacloud",
    email: "maya@example.com",
    bio: "DevOps engineer and cloud architect. I help teams build and deploy applications on AWS, Azure, and GCP.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "instructor",
    joinedAt: "2022-03-05",
    social: {
      twitter: "mayacloud",
      github: "mayapatel",
      linkedin: "mayapatel",
      website: "https://mayacloud.tech",
    },
    skills: ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "DevOps"],
    interests: ["Cloud Infrastructure", "Containerization", "Automation", "Site Reliability"],
    badges: ["b4", "b6", "b8"],
    teachingCourses: ["c3"],
    followers: 750,
    following: 95,
  },
  {
    id: "u4",
    name: "Alex Rodriguez",
    username: "alexdev",
    email: "alex@example.com",
    bio: "Full-stack developer learning new technologies and building projects. Currently focused on React and Node.js.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "student",
    joinedAt: "2022-04-20",
    social: {
      twitter: "alexdev",
      github: "alexdev",
      linkedin: "alexrodriguez",
    },
    skills: ["JavaScript", "React", "Node.js", "HTML", "CSS"],
    interests: ["Web Development", "Mobile Apps", "UI/UX", "Open Source"],
    badges: ["b1"],
    enrolledCourses: ["c1", "c2"],
    followers: 120,
    following: 230,
  },
  {
    id: "u5",
    name: "Emma Wilson",
    username: "emmawilson",
    email: "emma@example.com",
    bio: "Machine learning engineer and educator. I specialize in making AI accessible to developers of all backgrounds.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "instructor",
    joinedAt: "2022-01-30",
    social: {
      twitter: "emmawilson",
      github: "emmawilson",
      linkedin: "emmawilson",
      website: "https://emmawilson.ai",
    },
    skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Data Science"],
    interests: ["AI", "Machine Learning", "Computer Vision", "NLP", "Education"],
    badges: ["b5", "b9", "b10"],
    teachingCourses: ["c4"],
    followers: 1500,
    following: 75,
  },
]

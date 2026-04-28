export type User = {
  id: string
  name: string
  username: string
  email: string
  bio: string
  avatar: string
  role: "teacher" | "student" | "admin"
  skills: string[]
  followers: number
  following: number
  joinedAt: string
  socialLinks: {
    github?: string
    twitter?: string
    linkedin?: string
    website?: string
  }
  badges: string[]
  teachingStats?: {
    totalStudents: number
    totalCourses: number
    averageRating: number
    totalLiveStreams: number
  }
}

export const mockUsers: User[] = [
  {
    id: "u1",
    name: "Sarah Johnson",
    username: "sarahcodes",
    email: "sarah@example.com",
    bio: "Senior Frontend Developer specializing in React. Teaching web development for 5+ years.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "teacher",
    skills: ["React", "TypeScript", "CSS", "Next.js"],
    followers: 2450,
    following: 156,
    joinedAt: "2023-01-15",
    socialLinks: {
      github: "github.com/sarahcodes",
      twitter: "twitter.com/sarahcodes",
      linkedin: "linkedin.com/in/sarahcodes",
      website: "sarahjohnson.dev",
    },
    badges: ["Top Instructor", "React Expert", "100+ Students"],
    teachingStats: {
      totalStudents: 1250,
      totalCourses: 8,
      averageRating: 4.8,
      totalLiveStreams: 42,
    },
  },
  {
    id: "u2",
    name: "David Chen",
    username: "davidbackend",
    email: "david@example.com",
    bio: "Backend developer with expertise in Node.js and databases. Love teaching system design.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "teacher",
    skills: ["Node.js", "MongoDB", "PostgreSQL", "System Design"],
    followers: 1890,
    following: 102,
    joinedAt: "2023-02-20",
    socialLinks: {
      github: "github.com/davidchen",
      twitter: "twitter.com/davidbackend",
      linkedin: "linkedin.com/in/davidchen",
    },
    badges: ["Database Expert", "50+ Live Streams", "Top Backend Instructor"],
    teachingStats: {
      totalStudents: 980,
      totalCourses: 5,
      averageRating: 4.7,
      totalLiveStreams: 65,
    },
  },
  {
    id: "u3",
    name: "Maya Patel",
    username: "mayacloud",
    email: "maya@example.com",
    bio: "DevOps engineer and cloud architect. Teaching AWS, Docker, and Kubernetes.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "teacher",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
    followers: 2100,
    following: 89,
    joinedAt: "2023-03-10",
    socialLinks: {
      github: "github.com/mayapatel",
      twitter: "twitter.com/mayacloud",
      linkedin: "linkedin.com/in/mayapatel",
      website: "mayacloud.tech",
    },
    badges: ["Cloud Expert", "DevOps Guru", "500+ Students"],
    teachingStats: {
      totalStudents: 1560,
      totalCourses: 6,
      averageRating: 4.9,
      totalLiveStreams: 38,
    },
  },
  {
    id: "u4",
    name: "Alex Rodriguez",
    username: "alexdev",
    email: "alex@example.com",
    bio: "Full-stack developer learning React and Node.js. Excited to grow my skills!",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "student",
    skills: ["JavaScript", "HTML", "CSS", "Basic React"],
    followers: 120,
    following: 350,
    joinedAt: "2023-05-05",
    socialLinks: {
      github: "github.com/alexrodriguez",
      twitter: "twitter.com/alexdev",
    },
    badges: ["Fast Learner", "Active Participant"],
  },
  {
    id: "u5",
    name: "Emma Wilson",
    username: "emmaai",
    email: "emma@example.com",
    bio: "AI researcher and Python developer. Teaching machine learning concepts to developers.",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "teacher",
    skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning"],
    followers: 3200,
    following: 145,
    joinedAt: "2023-01-05",
    socialLinks: {
      github: "github.com/emmawilson",
      twitter: "twitter.com/emmaai",
      linkedin: "linkedin.com/in/emmawilson",
      website: "emmaai.dev",
    },
    badges: ["AI Expert", "Top Python Instructor", "1000+ Students"],
    teachingStats: {
      totalStudents: 2300,
      totalCourses: 10,
      averageRating: 4.9,
      totalLiveStreams: 55,
    },
  },
]

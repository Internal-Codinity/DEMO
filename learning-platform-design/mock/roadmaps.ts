import type { Roadmap } from "@/types"

export const roadmaps: Roadmap[] = [
  {
    id: "roadmap1",
    title: "Frontend Developer Path",
    description: "Complete roadmap to become a professional frontend developer",
    type: "frontend",
    progress: 65,
    modules: [
      {
        id: "module1",
        title: "HTML & CSS Fundamentals",
        status: "completed",
        type: "skill",
      },
      {
        id: "module2",
        title: "JavaScript Basics",
        status: "completed",
        type: "skill",
      },
      {
        id: "module3",
        title: "React Fundamentals",
        status: "in-progress",
        type: "skill",
      },
      {
        id: "module4",
        title: "Build a Portfolio Website",
        status: "not-started",
        type: "project",
      },
      {
        id: "module5",
        title: "Advanced React Patterns",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module6",
        title: "Build a Full-Stack App",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Next.js"],
  },
  {
    id: "roadmap2",
    title: "Full-Stack Developer",
    description: "Become proficient in both frontend and backend technologies",
    type: "fullstack",
    progress: 30,
    modules: [
      {
        id: "module7",
        title: "Frontend Basics",
        status: "completed",
        type: "skill",
      },
      {
        id: "module8",
        title: "Node.js Fundamentals",
        status: "in-progress",
        type: "skill",
      },
      {
        id: "module9",
        title: "Database Design",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module10",
        title: "RESTful API Development",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["JavaScript", "Node.js", "Express", "MongoDB", "SQL", "API Design"],
  },
  {
    id: "roadmap3",
    title: "UI/UX Design for Developers",
    description: "Learn design principles to create better user interfaces",
    type: "design",
    modules: [
      {
        id: "module11",
        title: "Design Fundamentals",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module12",
        title: "User Research",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module13",
        title: "Wireframing & Prototyping",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["UI Design", "UX Research", "Figma", "Design Systems", "Accessibility"],
    creator: {
      id: "user2",
      name: "Sarah Designer",
    },
    createdAt: "2 weeks ago",
  },
  {
    id: "roadmap4",
    title: "Backend Developer Path",
    description: "Master server-side programming and database management",
    type: "backend",
    modules: [
      {
        id: "module14",
        title: "Node.js & Express",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module15",
        title: "Database Fundamentals",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module16",
        title: "API Development",
        status: "not-started",
        type: "project",
      },
      {
        id: "module17",
        title: "Authentication & Security",
        status: "not-started",
        type: "skill",
      },
    ],
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST API", "GraphQL", "Authentication"],
    creator: {
      id: "user3",
      name: "Mike Backend",
    },
    createdAt: "1 month ago",
  },
  {
    id: "roadmap5",
    title: "Web3 Development",
    description: "Learn blockchain and decentralized application development",
    type: "web3",
    modules: [
      {
        id: "module18",
        title: "Blockchain Fundamentals",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module19",
        title: "Smart Contracts with Solidity",
        status: "not-started",
        type: "skill",
      },
      {
        id: "module20",
        title: "Build a DApp",
        status: "not-started",
        type: "project",
      },
    ],
    skills: ["Blockchain", "Solidity", "Ethereum", "Web3.js", "Smart Contracts"],
    creator: {
      id: "user4",
      name: "Crypto Dev",
    },
    createdAt: "3 months ago",
  },
]

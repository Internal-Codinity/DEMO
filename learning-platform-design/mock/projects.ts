import type { Project } from "@/types"

export const projects: Project[] = [
  {
    id: "project1",
    title: "Personal Portfolio",
    description: "A responsive portfolio website showcasing my projects and skills",
    technologies: ["React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/alexjdev/portfolio",
    liveUrl: "https://alexjohnson.dev",
    completedAt: "2 months ago",
  },
  {
    id: "project2",
    title: "Task Manager App",
    description: "A full-stack application for managing tasks and projects",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/alexjdev/task-manager",
    liveUrl: "https://taskmanager-demo.vercel.app",
    completedAt: "3 months ago",
  },
  {
    id: "project3",
    title: "Weather Dashboard",
    description: "A weather application that displays current and forecasted weather data",
    technologies: ["JavaScript", "HTML", "CSS", "Weather API"],
    github: "https://github.com/alexjdev/weather-app",
    completedAt: "5 months ago",
  },
  {
    id: "project4",
    title: "E-commerce Store",
    description: "An online store with product listings, cart, and checkout functionality",
    technologies: ["React", "Redux", "Stripe", "Firebase"],
    github: "https://github.com/alexjdev/ecommerce",
    completedAt: "7 months ago",
  },
]

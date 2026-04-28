export const mockProjects = [
  {
    id: "1",
    name: "Project Alpha",
    description: "A web application for project management",
    status: "In Progress",
    statusColor: "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300",
    lastUpdated: "2 hours ago",
    language: "TypeScript",
    branch: "main",
    tasks: {
      total: 24,
      completed: 18,
    },
    activity: [
      { action: "Task completed", time: "2 hours ago" },
      { action: "Code commit", time: "5 hours ago" },
    ],
    created: "May 1, 2024",
    framework: "React",
    repository: "github.com/example/alpha",
    documentation: [
      { title: "API Documentation", lastUpdated: "May 10, 2024" },
      { title: "User Guide", lastUpdated: "May 5, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:3000" },
      { name: "Production", status: "Online", url: "example.com" },
    ],
    dependencies: [
      { name: "react", version: "18.2.0" },
      { name: "next", version: "13.4.4" },
    ],
  },
  {
    id: "2",
    name: "Project Beta",
    description: "Mobile application for task tracking",
    status: "Almost Done",
    statusColor: "bg-amber-100 text-amber-500 dark:bg-amber-900 dark:text-amber-300",
    lastUpdated: "1 day ago",
    language: "Swift",
    branch: "develop",
    tasks: {
      total: 32,
      completed: 30,
    },
    activity: [
      { action: "Design updated", time: "1 day ago" },
      { action: "Bug fixed", time: "3 days ago" },
    ],
    created: "April 15, 2024",
    framework: "SwiftUI",
    repository: "github.com/example/beta",
    documentation: [
      { title: "Architecture", lastUpdated: "May 8, 2024" },
      { title: "Contributing", lastUpdated: "May 2, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:8080" },
      { name: "Test", status: "Online", url: "test.example.com" },
    ],
    dependencies: [
      { name: "swiftui", version: "2.0" },
      { name: "alamofire", version: "5.6.1" },
    ],
  },
  {
    id: "3",
    name: "Project Gamma",
    description: "Backend API for data processing",
    status: "Completed",
    statusColor: "bg-purple-100 text-purple-500 dark:bg-purple-900 dark:text-purple-300",
    lastUpdated: "1 week ago",
    language: "Go",
    branch: "main",
    tasks: {
      total: 18,
      completed: 18,
    },
    activity: [
      { action: "API deployed", time: "1 week ago" },
      { action: "Performance optimized", time: "2 weeks ago" },
    ],
    created: "March 1, 2024",
    framework: "Gin",
    repository: "github.com/example/gamma",
    documentation: [
      { title: "Endpoints", lastUpdated: "April 28, 2024" },
      { title: "Data Models", lastUpdated: "April 20, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:9000" },
      { name: "Production", status: "Online", url: "api.example.com" },
    ],
    dependencies: [
      { name: "gin", version: "1.7.0" },
      { name: "gorm", version: "1.22.5" },
    ],
  },
  {
    id: "4",
    name: "Project Delta",
    description: "Data visualization dashboard",
    status: "On Hold",
    statusColor: "bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-300",
    lastUpdated: "2 weeks ago",
    language: "Python",
    branch: "feature/charts",
    tasks: {
      total: 15,
      completed: 8,
    },
    activity: [
      { action: "Charts designed", time: "2 weeks ago" },
      { action: "Data sources connected", time: "1 month ago" },
    ],
    created: "February 10, 2024",
    framework: "Django",
    repository: "github.com/example/delta",
    documentation: [
      { title: "Dashboard Guide", lastUpdated: "March 15, 2024" },
      { title: "Data Sources", lastUpdated: "March 8, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:5000" },
      { name: "Staging", status: "Offline", url: "staging.example.com" },
    ],
    dependencies: [
      { name: "django", version: "3.2.8" },
      { name: "matplotlib", version: "3.4.3" },
    ],
  },
  {
    id: "5",
    name: "Project Epsilon",
    description: "E-commerce platform",
    status: "In Progress",
    statusColor: "bg-green-100 text-green-500 dark:bg-green-900 dark:text-green-300",
    lastUpdated: "3 days ago",
    language: "JavaScript",
    branch: "main",
    tasks: {
      total: 42,
      completed: 28,
    },
    activity: [
      { action: "Payment gateway integrated", time: "3 days ago" },
      { action: "Product catalog updated", time: "5 days ago" },
    ],
    created: "January 5, 2024",
    framework: "React",
    repository: "github.com/example/epsilon",
    documentation: [
      { title: "Product API", lastUpdated: "February 20, 2024" },
      { title: "Checkout Process", lastUpdated: "February 12, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:3001" },
      { name: "Production", status: "Online", url: "shop.example.com" },
    ],
    dependencies: [
      { name: "react", version: "17.0.2" },
      { name: "redux", version: "4.1.1" },
    ],
  },
  {
    id: "6",
    name: "Project Zeta",
    description: "Machine learning model for predictions",
    status: "Planning",
    statusColor: "bg-blue-100 text-blue-500 dark:bg-blue-900 dark:text-blue-300",
    lastUpdated: "1 month ago",
    language: "Python",
    branch: "main",
    tasks: {
      total: 8,
      completed: 2,
    },
    activity: [
      { action: "Data sources identified", time: "1 month ago" },
      { action: "Model architecture designed", time: "6 weeks ago" },
    ],
    created: "December 1, 2023",
    framework: "TensorFlow",
    repository: "github.com/example/zeta",
    documentation: [
      { title: "Model Training", lastUpdated: "January 10, 2024" },
      { title: "Data Preprocessing", lastUpdated: "January 2, 2024" },
    ],
    environments: [
      { name: "Development", status: "Online", url: "localhost:8000" },
      { name: "Test", status: "Offline", url: "test-ml.example.com" },
    ],
    dependencies: [
      { name: "tensorflow", version: "2.6.0" },
      { name: "pandas", version: "1.3.4" },
    ],
  },
]

export const projects = mockProjects

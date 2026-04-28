// Mock data for the LMS

// Courses
const courses = [
  {
    id: "database-design",
    title: "Database Design Fundamentals",
    description: "Learn the core principles of database design",
    fullDescription:
      "This comprehensive course covers everything you need to know about designing efficient and scalable databases. From normalization to indexing strategies, you'll learn how to create database structures that perform well and maintain data integrity.",
    progress: 67,
    duration: "10 hours",
    level: "Intermediate",
    moduleCount: 5,
    lastUpdated: "May 15, 2023",
    learningOutcomes: [
      "Understand database normalization principles",
      "Design efficient database schemas",
      "Implement proper indexing strategies",
      "Write optimized SQL queries",
      "Apply best practices for data integrity",
    ],
    requirements: [
      "Basic understanding of SQL",
      "Familiarity with data types and structures",
      "No specific software required",
    ],
  },
  {
    id: "advanced-javascript",
    title: "Advanced JavaScript",
    description: "Master modern JavaScript patterns and practices",
    fullDescription:
      "Take your JavaScript skills to the next level with this advanced course. Learn about closures, prototypes, async programming, and modern ES6+ features that will make your code more efficient and maintainable.",
    progress: 42,
    duration: "12 hours",
    level: "Advanced",
    moduleCount: 6,
    lastUpdated: "April 30, 2023",
    learningOutcomes: [
      "Master closures and scope",
      "Understand prototypal inheritance",
      "Work with promises and async/await",
      "Implement advanced design patterns",
      "Optimize JavaScript performance",
    ],
    requirements: [
      "Solid understanding of JavaScript basics",
      "Experience with functions and objects",
      "Familiarity with ES6 syntax",
    ],
  },
  {
    id: "ui-ux-principles",
    title: "UI/UX Principles",
    description: "Create intuitive and beautiful user interfaces",
    fullDescription:
      "Learn the fundamental principles of user interface and user experience design. This course covers everything from color theory to usability testing, helping you create interfaces that are both beautiful and functional.",
    progress: 23,
    duration: "8 hours",
    level: "Beginner",
    moduleCount: 4,
    lastUpdated: "May 5, 2023",
    learningOutcomes: [
      "Apply color theory and typography principles",
      "Create effective visual hierarchies",
      "Design intuitive navigation systems",
      "Conduct basic usability testing",
      "Create responsive designs for multiple devices",
    ],
    requirements: [
      "No prior design experience required",
      "Basic computer skills",
      "Interest in visual design and user experience",
    ],
  },
  {
    id: "cloud-architecture",
    title: "Cloud Architecture Fundamentals",
    description: "Master cloud computing architecture and design patterns",
    fullDescription:
      "Learn how to design scalable, reliable, and secure cloud architectures. This course covers major cloud platforms, architectural patterns, and best practices for building cloud-native applications.",
    progress: 15,
    duration: "14 hours",
    level: "Intermediate",
    moduleCount: 7,
    lastUpdated: "May 20, 2023",
    learningOutcomes: [
      "Design scalable cloud architectures",
      "Understand microservices patterns",
      "Implement cloud security best practices",
      "Optimize cloud costs and performance",
      "Deploy applications using containers and orchestration",
    ],
    requirements: [
      "Basic understanding of web applications",
      "Familiarity with networking concepts",
      "Experience with at least one programming language",
    ],
  },
]

// Course modules
const courseModules = {
  "database-design": [
    {
      id: "db-module-1",
      title: "Introduction to Database Design",
      completedLessons: 3,
      lessons: [
        {
          id: "db-lesson-1",
          title: "What is a Database?",
          type: "video",
          duration: "10 min",
          completed: true,
        },
        {
          id: "db-lesson-2",
          title: "Types of Databases",
          type: "article",
          duration: "15 min",
          completed: true,
        },
        {
          id: "db-lesson-3",
          title: "Database Design Process",
          type: "video",
          duration: "12 min",
          completed: true,
        },
        {
          id: "db-lesson-4",
          title: "Module 1 Quiz",
          type: "quiz",
          duration: "10 min",
          completed: false,
        },
      ],
    },
    {
      id: "db-module-2",
      title: "Entity-Relationship Modeling",
      completedLessons: 2,
      lessons: [
        {
          id: "db-lesson-5",
          title: "Entities and Attributes",
          type: "video",
          duration: "15 min",
          completed: true,
        },
        {
          id: "db-lesson-6",
          title: "Relationships and Cardinality",
          type: "video",
          duration: "18 min",
          completed: true,
        },
        {
          id: "db-lesson-7",
          title: "ER Diagram Practice",
          type: "article",
          duration: "20 min",
          completed: false,
        },
        {
          id: "db-lesson-8",
          title: "Module 2 Quiz",
          type: "quiz",
          duration: "15 min",
          completed: false,
        },
      ],
    },
    {
      id: "db-module-3",
      title: "Normalization",
      completedLessons: 1,
      lessons: [
        {
          id: "db-lesson-9",
          title: "Introduction to Normalization",
          type: "video",
          duration: "10 min",
          completed: true,
        },
        {
          id: "db-lesson-10",
          title: "First Normal Form (1NF)",
          type: "video",
          duration: "12 min",
          completed: false,
        },
        {
          id: "db-lesson-11",
          title: "Second Normal Form (2NF)",
          type: "video",
          duration: "15 min",
          completed: false,
        },
        {
          id: "db-lesson-12",
          title: "Third Normal Form (3NF)",
          type: "video",
          duration: "15 min",
          completed: false,
        },
        {
          id: "db-lesson-13",
          title: "Normalization Practice",
          type: "article",
          duration: "25 min",
          completed: false,
        },
        {
          id: "db-lesson-14",
          title: "Module 3 Quiz",
          type: "quiz",
          duration: "20 min",
          completed: false,
        },
      ],
    },
  ],
  "advanced-javascript": [
    {
      id: "js-module-1",
      title: "JavaScript Fundamentals Review",
      completedLessons: 3,
      lessons: [
        {
          id: "js-lesson-1",
          title: "Variables, Scope, and Hoisting",
          type: "video",
          duration: "15 min",
          completed: true,
        },
        {
          id: "js-lesson-2",
          title: "Functions and Execution Context",
          type: "video",
          duration: "18 min",
          completed: true,
        },
        {
          id: "js-lesson-3",
          title: "Objects and Prototypes",
          type: "video",
          duration: "20 min",
          completed: true,
        },
        {
          id: "js-lesson-4",
          title: "Module 1 Quiz",
          type: "quiz",
          duration: "15 min",
          completed: false,
        },
      ],
    },
    {
      id: "js-module-2",
      title: "Asynchronous JavaScript",
      completedLessons: 1,
      lessons: [
        {
          id: "js-lesson-5",
          title: "Callbacks and the Event Loop",
          type: "video",
          duration: "15 min",
          completed: true,
        },
        {
          id: "js-lesson-6",
          title: "Promises",
          type: "video",
          duration: "20 min",
          completed: false,
        },
        {
          id: "js-lesson-7",
          title: "Async/Await",
          type: "video",
          duration: "18 min",
          completed: false,
        },
        {
          id: "js-lesson-8",
          title: "Asynchronous Patterns",
          type: "article",
          duration: "25 min",
          completed: false,
        },
        {
          id: "js-lesson-9",
          title: "Module 2 Quiz",
          type: "quiz",
          duration: "20 min",
          completed: false,
        },
      ],
    },
  ],
  "cloud-architecture": [
    {
      id: "cloud-module-1",
      title: "Introduction to Cloud Computing",
      completedLessons: 2,
      lessons: [
        {
          id: "cloud-lesson-1",
          title: "What is Cloud Computing?",
          type: "video",
          duration: "12 min",
          completed: true,
        },
        {
          id: "cloud-lesson-2",
          title: "Cloud Service Models (IaaS, PaaS, SaaS)",
          type: "video",
          duration: "15 min",
          completed: true,
        },
        {
          id: "cloud-lesson-3",
          title: "Cloud Deployment Models",
          type: "article",
          duration: "10 min",
          completed: false,
        },
        {
          id: "cloud-lesson-4",
          title: "Module 1 Quiz",
          type: "quiz",
          duration: "8 min",
          completed: false,
        },
      ],
    },
    {
      id: "cloud-module-2",
      title: "Cloud Architecture Patterns",
      completedLessons: 0,
      lessons: [
        {
          id: "cloud-lesson-5",
          title: "Microservices Architecture",
          type: "video",
          duration: "20 min",
          completed: false,
        },
        {
          id: "cloud-lesson-6",
          title: "Event-Driven Architecture",
          type: "video",
          duration: "18 min",
          completed: false,
        },
        {
          id: "cloud-lesson-7",
          title: "Serverless Computing",
          type: "video",
          duration: "16 min",
          completed: false,
        },
        {
          id: "cloud-lesson-8",
          title: "Architecture Patterns Lab",
          type: "article",
          duration: "30 min",
          completed: false,
        },
      ],
    },
    {
      id: "cloud-module-3",
      title: "Cloud Security",
      completedLessons: 0,
      lessons: [
        {
          id: "cloud-lesson-9",
          title: "Cloud Security Fundamentals",
          type: "video",
          duration: "14 min",
          completed: false,
        },
        {
          id: "cloud-lesson-10",
          title: "Identity and Access Management",
          type: "video",
          duration: "16 min",
          completed: false,
        },
        {
          id: "cloud-lesson-11",
          title: "Data Encryption in the Cloud",
          type: "article",
          duration: "12 min",
          completed: false,
        },
      ],
    },
  ],
}

// Lesson content
const lessons = {
  "db-lesson-10": {
    id: "db-lesson-10",
    title: "First Normal Form (1NF)",
    description: "Learn about the first level of database normalization",
    type: "video",
    contentUrl: "https://example.com/videos/1nf.mp4",
    duration: "12 min",
    overview:
      "<p>First Normal Form (1NF) is the most basic form of normalization. It sets the fundamental rules that every relational database should follow.</p><p>Key requirements for 1NF:</p><ul><li>Each table cell should contain a single value</li><li>Each record needs to be unique</li><li>Each column should have a unique name</li></ul>",
    resources: [
      {
        title: "1NF Cheat Sheet",
        url: "https://example.com/resources/1nf-cheatsheet.pdf",
        description: "Quick reference guide for 1NF rules",
      },
      {
        title: "Normalization Examples",
        url: "https://example.com/resources/normalization-examples.pdf",
        description: "Practical examples of applying 1NF",
      },
    ],
  },
}

// Export functions to get data
export function getCourse(courseId: string) {
  return courses.find((course) => course.id === courseId)
}

export function getCourseModules(courseId: string) {
  return courseModules[courseId as keyof typeof courseModules] || []
}

export function getLesson(courseId: string, lessonId: string) {
  return lessons[lessonId as keyof typeof lessons] || null
}

export const linkedinData = {
  userId: "johndoe",
  firstName: "John",
  lastName: "Doe",
  headline: "Full Stack Developer | React | Node.js | TypeScript",
  location: {
    country: "United States",
    city: "San Francisco",
    state: "CA",
  },
  profilePictureUrl: "/placeholder.svg?height=96&width=96",
  backgroundImageUrl: "/placeholder.svg?height=128&width=1000",
  summary:
    "Passionate Full Stack Developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and TypeScript. Committed to writing clean, maintainable code and creating exceptional user experiences.",

  // Experience
  experience: [
    {
      id: "exp1",
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      isCurrentPosition: true,
      startDate: "2021-06",
      endDate: null,
      description:
        "Leading frontend development for a SaaS platform with 50,000+ users. Implemented performance optimizations that improved load times by 40%. Mentoring junior developers and establishing best practices.",
      skills: ["React", "TypeScript", "Redux", "Next.js", "GraphQL"],
    },
    {
      id: "exp2",
      title: "Full Stack Developer",
      company: "InnovateTech",
      location: "San Francisco, CA",
      isCurrentPosition: false,
      startDate: "2019-03",
      endDate: "2021-05",
      description:
        "Developed and maintained multiple web applications using React, Node.js, and MongoDB. Implemented CI/CD pipelines and containerized applications with Docker.",
      skills: ["React", "Node.js", "Express", "MongoDB", "Docker", "AWS"],
    },
    {
      id: "exp3",
      title: "Junior Web Developer",
      company: "StartupHub",
      location: "San Jose, CA",
      isCurrentPosition: false,
      startDate: "2018-01",
      endDate: "2019-02",
      description:
        "Worked on frontend development for an e-commerce platform. Collaborated with designers to implement responsive UI components and improve user experience.",
      skills: ["JavaScript", "HTML", "CSS", "jQuery", "Bootstrap"],
    },
  ],

  // Education
  education: [
    {
      id: "edu1",
      school: "University of California, Berkeley",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startDate: "2014-09",
      endDate: "2018-05",
      activities: "Web Development Club, Hackathon Team, AI Research Group",
      description: "Graduated with honors. Focused on software engineering and web technologies.",
    },
    {
      id: "edu2",
      school: "Coding Bootcamp",
      degree: "Certificate",
      fieldOfStudy: "Full Stack Web Development",
      startDate: "2017-06",
      endDate: "2017-09",
      activities: "",
      description: "Intensive 12-week program covering modern web development technologies and practices.",
    },
  ],

  // Skills
  skills: [
    { name: "JavaScript", endorsements: 42 },
    { name: "React.js", endorsements: 38 },
    { name: "Node.js", endorsements: 35 },
    { name: "TypeScript", endorsements: 31 },
    { name: "HTML/CSS", endorsements: 29 },
    { name: "MongoDB", endorsements: 24 },
    { name: "Express.js", endorsements: 22 },
    { name: "Next.js", endorsements: 19 },
    { name: "GraphQL", endorsements: 17 },
    { name: "Redux", endorsements: 15 },
    { name: "Docker", endorsements: 14 },
    { name: "AWS", endorsements: 12 },
    { name: "Git", endorsements: 28 },
    { name: "RESTful APIs", endorsements: 21 },
    { name: "SQL", endorsements: 18 },
  ],

  // Certifications
  certifications: [
    {
      id: "cert1",
      name: "AWS Certified Developer - Associate",
      organization: "Amazon Web Services",
      issueDate: "2022-03",
      expirationDate: "2025-03",
      credentialId: "AWS-DEV-12345",
    },
    {
      id: "cert2",
      name: "MongoDB Certified Developer",
      organization: "MongoDB, Inc.",
      issueDate: "2021-08",
      expirationDate: null,
      credentialId: "MDB-DEV-67890",
    },
    {
      id: "cert3",
      name: "React Developer Certification",
      organization: "Meta",
      issueDate: "2021-05",
      expirationDate: null,
      credentialId: "REACT-DEV-54321",
    },
  ],

  // Projects
  projects: [
    {
      id: "proj1",
      name: "E-commerce Platform",
      description:
        "A full-stack e-commerce platform with product management, cart functionality, and payment processing.",
      startDate: "2022-01",
      endDate: "2022-04",
      url: "#",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
    },
    {
      id: "proj2",
      name: "Task Management App",
      description: "A collaborative task management application with real-time updates and team features.",
      startDate: "2021-09",
      endDate: "2021-12",
      url: "#",
      technologies: ["React", "Firebase", "Material UI", "Redux"],
    },
    {
      id: "proj3",
      name: "Developer Portfolio Generator",
      description:
        "A tool that helps developers create professional portfolios by importing data from GitHub and other platforms.",
      startDate: "2021-05",
      endDate: "2021-08",
      url: "#",
      technologies: ["Next.js", "GitHub API", "Tailwind CSS", "Vercel"],
    },
  ],

  // Recommendations
  recommendations: [
    {
      id: "rec1",
      firstName: "Sarah",
      lastName: "Johnson",
      headline: "Engineering Manager at TechCorp Inc.",
      relationship: "Managed John directly",
      text: "John is an exceptional developer who consistently delivers high-quality code. His expertise in React and TypeScript has been invaluable to our team. He's also a great mentor to junior developers and always willing to share his knowledge.",
      date: "2022-11-15",
    },
    {
      id: "rec2",
      firstName: "Michael",
      lastName: "Chen",
      headline: "CTO at InnovateTech",
      relationship: "Managed John directly",
      text: "I had the pleasure of working with John for over two years. He's a talented full-stack developer with a keen eye for detail and a strong focus on user experience. His contributions were crucial to the success of several key projects.",
      date: "2021-04-20",
    },
  ],

  // Connections
  connections: {
    count: 512,
    recentlyAdded: [
      {
        id: "conn1",
        firstName: "Emily",
        lastName: "Wilson",
        headline: "Product Manager at Google",
        profilePictureUrl: "/placeholder.svg?height=48&width=48",
        connectionDate: "2023-04-28",
      },
      {
        id: "conn2",
        firstName: "David",
        lastName: "Martinez",
        headline: "Senior Frontend Developer at Netflix",
        profilePictureUrl: "/placeholder.svg?height=48&width=48",
        connectionDate: "2023-04-25",
      },
      {
        id: "conn3",
        firstName: "Lisa",
        lastName: "Taylor",
        headline: "Software Engineer at Microsoft",
        profilePictureUrl: "/placeholder.svg?height=48&width=48",
        connectionDate: "2023-04-20",
      },
    ],
  },
}

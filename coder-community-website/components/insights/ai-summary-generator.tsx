"use client"

export function AISummaryGenerator() {
  // Mock data for AI-generated summaries
  const summaries = {
    professional: {
      text: "Full Stack Developer with 5+ years of experience specializing in React, Node.js, and TypeScript. Passionate about building scalable web applications with modern technologies. Contributed to open-source projects with 800+ GitHub contributions in the last year. Solved 150+ LeetCode problems demonstrating strong problem-solving skills.",
      tone: "Professional",
      length: "Short",
      focus: "Technical Skills",
    },
    casual: {
      text: "Hey there! I'm a web dev who loves building cool stuff with React and Node. When I'm not coding, you can find me contributing to open-source projects or solving coding challenges on LeetCode. I'm all about clean code, great user experiences, and learning new technologies!",
      tone: "Casual",
      length: "Short",
      focus: "Personality",
    },
    detailed: {
      text: "Experienced Full Stack Developer with expertise in building modern web applications using React, Next.js, Node.js, and TypeScript. Over 5 years of professional experience working on projects ranging from e-commerce platforms to real-time collaboration tools. Strong focus on performance optimization, responsive design, and accessibility. Active open-source contributor with 800+ GitHub contributions in the last year and maintainer of several community packages. Demonstrated problem-solving abilities with 150+ solved LeetCode problems across various difficulty levels. Passionate about clean code, test-driven development, and continuous learning.",
      tone: "Professional",
      length: "Long",
      focus: "Comprehensive",
    },
  }

  // Mock data for pitch paragraphs
  const pitches = {
    elevator: {
      text: "I'm a Full Stack Developer who transforms ideas into scalable web applications using React, Node.js, and TypeScript. With 5+ years of experience and a strong open-source presence, I deliver clean, efficient code that solves real business problems.",
      context: "Elevator Pitch",
      duration: "30 seconds",
    },
    interview: {
      text: "As a Full Stack Developer with 5+ years of experience, I specialize in building responsive, performant web applications using React, Next.js, and Node.js. My background includes working on high-traffic e-commerce platforms where I improved load times by 40% through code optimization and implementing efficient caching strategies. I'm passionate about clean code and have contributed to several open-source projects, including a popular React component library with over 1,000 stars on GitHub. I'm looking for a role where I can continue to grow my skills while solving challenging technical problems.",
      context: "Job Interview",
      duration: "2 minutes",
    },
    networking: {\
      text: "Hi, I'm John! I build web applications using React and Node.js. I recently worked on an e-commerce platform that serves over 10,000 daily users. I'm really interested in performance optimization and have been exploring server components in Next.js lately

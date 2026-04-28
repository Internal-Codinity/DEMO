import { NextResponse } from "next/server"

export async function GET() {
  // In a real application, this would be fetched from a database
  const changelog = [
    {
      version: "1.5.0",
      date: "2025-05-10",
      title: "New Portfolio Features",
      description: "Introducing enhanced portfolio customization and sharing options.",
      changes: [
        {
          type: "feature",
          description: "Added custom domain support for portfolios",
        },
        {
          type: "feature",
          description: "New portfolio templates with improved responsive design",
        },
        {
          type: "improvement",
          description: "Enhanced SEO optimization for public portfolios",
        },
        {
          type: "fix",
          description: "Fixed image rendering issues on certain mobile devices",
        },
      ],
    },
    {
      version: "1.4.2",
      date: "2025-04-22",
      title: "Performance Improvements",
      description: "Significant performance enhancements and bug fixes.",
      changes: [
        {
          type: "improvement",
          description: "Reduced page load times by 40%",
        },
        {
          type: "improvement",
          description: "Optimized database queries for faster bit retrieval",
        },
        {
          type: "fix",
          description: "Fixed memory leak in real-time notifications",
        },
      ],
    },
    {
      version: "1.4.0",
      date: "2025-03-15",
      title: "Collaboration Features",
      description: "New features to enhance collaboration between developers.",
      changes: [
        {
          type: "feature",
          description: "Added ability to co-author bits with other users",
        },
        {
          type: "feature",
          description: "Introduced private groups for team collaboration",
        },
        {
          type: "feature",
          description: "New commenting system with code snippet support",
        },
        {
          type: "improvement",
          description: "Enhanced notification system for mentions and replies",
        },
      ],
    },
    {
      version: "1.3.5",
      date: "2025-02-28",
      title: "Mobile Experience",
      description: "Improvements to the mobile app and responsive design.",
      changes: [
        {
          type: "feature",
          description: "Released native mobile app for iOS and Android",
        },
        {
          type: "improvement",
          description: "Redesigned responsive UI for better mobile experience",
        },
        {
          type: "improvement",
          description: "Added offline support for reading bits",
        },
        {
          type: "fix",
          description: "Fixed layout issues on smaller screens",
        },
      ],
    },
    {
      version: "1.3.0",
      date: "2025-01-20",
      title: "Analytics Dashboard",
      description: "New analytics features to track your growth and impact.",
      changes: [
        {
          type: "feature",
          description: "Introduced personal analytics dashboard",
        },
        {
          type: "feature",
          description: "Added insights on bit performance and engagement",
        },
        {
          type: "feature",
          description: "New visualization tools for tracking progress",
        },
      ],
    },
  ]

  return NextResponse.json(changelog)
}

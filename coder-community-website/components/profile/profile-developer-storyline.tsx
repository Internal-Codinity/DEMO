"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Edit,
  Calendar,
  Github,
  BookOpen,
  Code,
  Award,
  Rocket,
} from "lucide-react"

export function ProfileDeveloperStoryline() {
  const [currentYear, setCurrentYear] = useState(2025)

  const storylineData = {
    2019: [
      {
        date: "March 2019",
        title: "Joined GitHub",
        description: "Started my journey in open source development",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
      {
        date: "June 2019",
        title: "First Pull Request Merged",
        description: "Contributed to a popular React library",
        icon: <Code className="h-5 w-5" />,
        color: "bg-blue-100 text-blue-800",
      },
      {
        date: "September 2019",
        title: "Started Blogging on Medium",
        description: "Published my first article about React hooks",
        icon: <BookOpen className="h-5 w-5" />,
        color: "bg-black text-white",
      },
    ],
    2020: [
      {
        date: "February 2020",
        title: "Launched First Side Project",
        description: "Built and launched a productivity tool for developers",
        icon: <Rocket className="h-5 w-5" />,
        color: "bg-purple-100 text-purple-800",
      },
      {
        date: "July 2020",
        title: "Started Learning Data Structures",
        description: "Began my journey into algorithmic problem solving",
        icon: <Code className="h-5 w-5" />,
        color: "bg-green-100 text-green-800",
      },
      {
        date: "November 2020",
        title: "Joined Open Source Community",
        description: "Became a regular contributor to several projects",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
    ],
    2021: [
      {
        date: "January 2021",
        title: "Cracked 150+ LeetCode Problems",
        description: "Achieved a major milestone in problem solving",
        icon: <Code className="h-5 w-5" />,
        color: "bg-yellow-100 text-yellow-800",
      },
      {
        date: "April 2021",
        title: "Started Tech YouTube Channel",
        description: "Began sharing coding tutorials and tech reviews",
        icon: <BookOpen className="h-5 w-5" />,
        color: "bg-red-100 text-red-800",
      },
      {
        date: "August 2021",
        title: "Reached 1000+ GitHub Contributions",
        description: "A year of consistent open source work",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
    ],
    2022: [
      {
        date: "February 2022",
        title: "First Major Open Source PR",
        description: "Added a key feature to a popular framework",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
      {
        date: "June 2022",
        title: "Started Hashnode Blog",
        description: "Migrated from Medium to own developer blog",
        icon: <BookOpen className="h-5 w-5" />,
        color: "bg-blue-100 text-blue-800",
      },
      {
        date: "October 2022",
        title: "Won Hackathon",
        description: "First place in regional developer competition",
        icon: <Award className="h-5 w-5" />,
        color: "bg-amber-100 text-amber-800",
      },
    ],
    2023: [
      {
        date: "January 2023",
        title: "Launched SaaS Product",
        description: "Built and launched a developer tool with 500+ users",
        icon: <Rocket className="h-5 w-5" />,
        color: "bg-purple-100 text-purple-800",
      },
      {
        date: "May 2023",
        title: "Reached 5000+ Blog Readers",
        description: "Growing audience for technical content",
        icon: <BookOpen className="h-5 w-5" />,
        color: "bg-green-100 text-green-800",
      },
      {
        date: "September 2023",
        title: "Started Open Source Project",
        description: "Created my own library for React developers",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
    ],
    2024: [
      {
        date: "February 2024",
        title: "Accepted to YC",
        description: "Got into Y Combinator with developer tool startup",
        icon: <Rocket className="h-5 w-5" />,
        color: "bg-orange-100 text-orange-800",
      },
      {
        date: "June 2024",
        title: "Reached 500+ GitHub Stars",
        description: "Open source project gaining traction",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
      {
        date: "October 2024",
        title: "Published Technical Book",
        description: "Wrote guide on modern web development",
        icon: <BookOpen className="h-5 w-5" />,
        color: "bg-blue-100 text-blue-800",
      },
    ],
    2025: [
      {
        date: "January 2025",
        title: "Raised Seed Round",
        description: "$1.5M for developer productivity startup",
        icon: <Rocket className="h-5 w-5" />,
        color: "bg-green-100 text-green-800",
      },
      {
        date: "March 2025",
        title: "10,000+ Users Milestone",
        description: "Growing user base for main product",
        icon: <Award className="h-5 w-5" />,
        color: "bg-purple-100 text-purple-800",
      },
      {
        date: "May 2025",
        title: "Started Developer Community",
        description: "Created space for like-minded developers",
        icon: <Github className="h-5 w-5" />,
        color: "bg-gray-100 text-gray-800",
      },
    ],
  }

  const years = Object.keys(storylineData)
    .map(Number)
    .sort((a, b) => b - a)

  const handlePrevYear = () => {
    const currentIndex = years.indexOf(currentYear)
    if (currentIndex < years.length - 1) {
      setCurrentYear(years[currentIndex + 1])
    }
  }

  const handleNextYear = () => {
    const currentIndex = years.indexOf(currentYear)
    if (currentIndex > 0) {
      setCurrentYear(years[currentIndex - 1])
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">Developer Storyline</CardTitle>
            <CardDescription>Your journey as a developer through time</CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePrevYear}
            disabled={years.indexOf(currentYear) === years.length - 1}
            className="text-muted-foreground"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Older
          </Button>

          <div className="flex space-x-2">
            {years.map((year) => (
              <Badge
                key={year}
                variant={year === currentYear ? "default" : "outline"}
                className={`cursor-pointer transition-all ${
                  year === currentYear ? "bg-purple-100 text-purple-800 hover:bg-purple-200" : "hover:bg-gray-100"
                }`}
                onClick={() => setCurrentYear(year)}
              >
                {year}
              </Badge>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleNextYear}
            disabled={years.indexOf(currentYear) === 0}
            className="text-muted-foreground"
          >
            Newer
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[22px] top-0 bottom-0 w-[2px] bg-gray-200"></div>

          {/* Timeline events */}
          <div className="space-y-8">
            {storylineData[currentYear]?.map((event, index) => (
              <div key={index} className="relative pl-12">
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-0 w-[12px] h-[12px] rounded-full border-2 border-white ${event.color.includes("bg-") ? event.color : "bg-gray-200"}`}
                ></div>

                {/* Event content */}
                <div className="flex items-start">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full mr-4 ${event.color}`}>
                    {event.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <Badge variant="outline" className="bg-gray-50 text-gray-700 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {event.date}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold">{event.title}</h3>
                    <p className="text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-100">
          <h3 className="font-semibold text-purple-800 mb-2">Your Developer Story</h3>
          <p className="text-gray-700">
            Joined GitHub in 2019. Started blogging on Medium. Cracked 150+ LeetCode problems in 2021. First major
            open-source PR in 2022. Got accepted to YC in 2024. Raised seed funding in 2025.
          </p>
          <div className="flex justify-end mt-2">
            <Button variant="outline" size="sm" className="text-purple-600 hover:text-purple-800 hover:bg-purple-50">
              Export as Bio
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

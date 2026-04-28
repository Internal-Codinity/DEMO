"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Book, Code, Briefcase, GraduationCap } from "lucide-react"

interface TimelineItem {
  id: string
  date: string
  title: string
  type: "experience" | "project" | "education" | "skill"
  importance: number // 1 to 5, where 5 is the most important
  metrics: {
    [key: string]: string | number
  }
}

const timelineData: TimelineItem[] = [
  {
    id: "1",
    date: "2024-02-15",
    title: "Started learning Computer Networks",
    type: "education",
    importance: 1,
    metrics: {
      "Pages Read": 10,
      "Topics Covered": 2,
    },
  },
  {
    id: "2",
    date: "2024-03-15",
    title: "Completed Computer Networks Book",
    type: "education",
    importance: 3,
    metrics: {
      "Pages Read": 500,
      "Topics Covered": 20,
      "Practice Problems": 100,
    },
  },
  {
    id: "3",
    date: "2024-05-01",
    title: "Network Administrator Certification",
    type: "skill",
    importance: 4,
    metrics: {
      "Certification Level": "Professional",
      Score: "95%",
    },
  },
  {
    id: "4",
    date: "2024-06-15",
    title: "Developed Network Monitoring Tool",
    type: "project",
    importance: 3,
    metrics: {
      "Lines of Code": 5000,
      "Technologies Used": 5,
      "GitHub Stars": 50,
    },
  },
  {
    id: "5",
    date: "2024-09-01",
    title: "Senior Network Engineer at TechCorp",
    type: "experience",
    importance: 5,
    metrics: {
      "Team Size": 10,
      "Projects Led": 3,
      "Network Uptime": "99.99%",
    },
  },
]

const typeColors = {
  experience: "#3B82F6",
  project: "#10B981",
  education: "#F59E0B",
  skill: "#8B5CF6",
}

const typeIcons = {
  experience: Briefcase,
  project: Code,
  education: Book,
  skill: GraduationCap,
}

const StreamlinedTimeline: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <div className="max-w-2xl mx-auto p-4 relative">
      <h2 className="text-2xl font-bold mb-6 text-center text-primary">Career Timeline</h2>
      <div className="relative">
        {/* Gradient timeline thread */}
        <div
          className="absolute left-0 w-1 h-full bg-gradient-to-t from-primary via-primary/50 to-primary/10"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 0 100%, 50% 95%, 0 90%, 50% 85%, 0 80%, 50% 75%, 0 70%, 50% 65%, 0 60%, 50% 55%, 0 50%, 50% 45%, 0 40%, 50% 35%, 0 30%, 50% 25%, 0 20%, 50% 15%, 0 10%, 50% 5%)",
          }}
        />
        {timelineData.map((item, index) => {
          const Icon = typeIcons[item.type]
          return (
            <motion.div
              key={item.id}
              className="relative mb-8 pl-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className={`w-6 h-6 absolute left-[-11px] rounded-full flex items-center justify-center z-10`}
                style={{
                  backgroundColor: typeColors[item.type],
                  width: `${item.importance * 6}px`,
                  height: `${item.importance * 6}px`,
                }}
                whileHover={{ scale: 1.2 }}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
              >
                <Icon className="text-white" size={12} />
              </motion.div>
              <div className="flex items-center">
                <p className="text-sm text-gray-500 mr-2">{item.date}</p>
                <h3 className="text-lg font-semibold">{item.title}</h3>
              </div>
              <AnimatePresence>
                {hoveredItem === item.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 bg-white/80 backdrop-blur-sm rounded-lg p-2 shadow-md"
                  >
                    {Object.entries(item.metrics).map(([key, value]) => (
                      <p key={key} className="text-sm">
                        <span className="font-semibold">{key}:</span> {value}
                      </p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default StreamlinedTimeline


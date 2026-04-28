"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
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
  details: string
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
    details: "Began studying computer networks. Covered basic concepts and network topologies.",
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
    details:
      "Finished the entire computer networks book. Gained comprehensive knowledge of networking protocols, architectures, and security.",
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
    details:
      "Obtained professional certification as a Network Administrator. Demonstrated expertise in network design, implementation, and troubleshooting.",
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
    details:
      "Created a comprehensive network monitoring tool using Python and React. The tool provides real-time insights into network performance and security.",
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
    details:
      "Joined TechCorp as a Senior Network Engineer. Responsible for designing and maintaining large-scale enterprise networks, implementing cutting-edge security measures, and mentoring junior engineers.",
  },
]

const typeColors = {
  experience: "bg-blue-500",
  project: "bg-green-500",
  education: "bg-yellow-500",
  skill: "bg-purple-500",
}

const typeIcons = {
  experience: Briefcase,
  project: Code,
  education: Book,
  skill: GraduationCap,
}

const AdvancedTimeline: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null)

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-primary">Career Timeline</h2>
      <div className="relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200"></div>
        {timelineData.map((item, index) => {
          const Icon = typeIcons[item.type]
          return (
            <motion.div
              key={item.id}
              className={`relative mb-8 flex items-center w-full ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className={`w-8 h-8 absolute left-1/2 -ml-4 rounded-full ${typeColors[item.type]} flex items-center justify-center z-10`}
                whileHover={{ scale: 1.2 }}
                style={{
                  width: `${item.importance * 8}px`,
                  height: `${item.importance * 8}px`,
                }}
              >
                <Icon className="text-white" size={16} />
              </motion.div>
              <motion.div
                className={`bg-white rounded-lg shadow-md p-4 w-5/12 ${index % 2 === 0 ? "mr-auto" : "ml-auto"}`}
                whileHover={{ scale: 1.05 }}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
                onClick={() => setSelectedItem(item)}
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <Badge variant="outline" className={`${typeColors[item.type]} text-white`}>
                  {item.type}
                </Badge>
                <AnimatePresence>
                  {hoveredItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2"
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
            </motion.div>
          )
        })}
      </div>
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedItem?.title}</DialogTitle>
            <DialogDescription>{selectedItem?.date}</DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <p className="text-sm text-gray-700 mb-4">{selectedItem?.details}</p>
            <h4 className="font-semibold mb-2">Key Metrics:</h4>
            {selectedItem &&
              Object.entries(selectedItem.metrics).map(([key, value]) => (
                <p key={key} className="text-sm">
                  <span className="font-semibold">{key}:</span> {value}
                </p>
              ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AdvancedTimeline


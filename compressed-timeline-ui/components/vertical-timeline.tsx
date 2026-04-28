"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"

interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  details: string
}

const timelineData: TimelineEvent[] = [
  {
    id: "1",
    date: "2024-02-15",
    title: "Project Kickoff",
    description: "Initiated the new product development project",
    details:
      "The team gathered for an all-hands meeting to discuss the project goals, timeline, and resource allocation. Key stakeholders presented their vision for the product.",
  },
  {
    id: "2",
    date: "2024-03-01",
    title: "Design Phase Completed",
    description: "Finalized the product design and user interface",
    details:
      "After multiple iterations and user testing sessions, the design team presented the final product mockups. The development team began planning the implementation phase.",
  },
  {
    id: "3",
    date: "2024-03-15",
    title: "Development Sprint 1",
    description: "Completed the first development sprint",
    details:
      "The development team successfully implemented the core functionality of the product. Code reviews were conducted, and the QA team began initial testing.",
  },
  {
    id: "4",
    date: "2024-04-01",
    title: "User Testing",
    description: "Conducted user testing sessions with beta users",
    details:
      "A group of beta users were invited to test the product. Feedback was collected and analyzed, resulting in a list of improvements and bug fixes for the next sprint.",
  },
  {
    id: "5",
    date: "2024-04-15",
    title: "Final Testing and Bug Fixes",
    description: "Completed final round of testing and bug fixes",
    details:
      "The QA team conducted a comprehensive test of all features. Critical bugs were identified and fixed. The product was prepared for the soft launch.",
  },
]

const TimelineEvent: React.FC<{ event: TimelineEvent; isExpanded: boolean; onToggle: () => void }> = ({
  event,
  isExpanded,
  onToggle,
}) => {
  return (
    <div className="relative pl-8 py-4 group">
      <div className="absolute left-0 top-5 w-4 h-4 bg-primary rounded-full"></div>
      <div className="absolute left-[7px] top-9 h-full w-[2px] bg-primary group-last:hidden"></div>
      <motion.div layout className="bg-card rounded-lg p-4 shadow-md cursor-pointer" onClick={onToggle}>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold text-primary">{event.title}</h3>
          <span className="text-sm text-muted-foreground">{event.date}</span>
        </div>
        <p className="text-foreground mb-2">{event.description}</p>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-2 text-muted-foreground"
            >
              {event.details}
            </motion.div>
          )}
        </AnimatePresence>
        <button className="mt-2 text-primary hover:text-primary-focus focus:outline-none">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          <span className="sr-only">{isExpanded ? "Collapse" : "Expand"}</span>
        </button>
      </motion.div>
    </div>
  )
}

const VerticalTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-primary">Project Timeline</h2>
      <div className="relative">
        {timelineData.map((event) => (
          <TimelineEvent
            key={event.id}
            event={event}
            isExpanded={expandedId === event.id}
            onToggle={() => toggleExpand(event.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default VerticalTimeline


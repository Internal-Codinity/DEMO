// This is a simplified event system for cross-unit communication

type EventType =
  | "lesson:complete"
  | "quiz:submit"
  | "note:create"
  | "task:create"
  | "xp:earn"
  | "timeline:log"
  | "habit:track"

interface EventPayload {
  id: string
  userId?: string
  timestamp: number
  metadata: Record<string, any>
}

type EventCallback = (payload: EventPayload) => void

class EventSystem {
  private listeners: Record<EventType, EventCallback[]> = {
    "lesson:complete": [],
    "quiz:submit": [],
    "note:create": [],
    "task:create": [],
    "xp:earn": [],
    "timeline:log": [],
    "habit:track": [],
  }

  // Subscribe to an event
  on(event: EventType, callback: EventCallback) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)

    // Return unsubscribe function
    return () => {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback)
    }
  }

  // Emit an event
  emit(event: EventType, payload: Omit<EventPayload, "timestamp">) {
    const fullPayload = {
      ...payload,
      timestamp: Date.now(),
    }

    console.log(`[Event] ${event}`, fullPayload)

    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => {
        try {
          callback(fullPayload as EventPayload)
        } catch (error) {
          console.error(`Error in ${event} event handler:`, error)
        }
      })
    }

    // Special handling for specific events
    if (event === "lesson:complete") {
      // Auto-emit XP earned
      this.emit("xp:earn", {
        id: `xp-${payload.id}`,
        metadata: {
          amount: 25,
          source: "lesson_completion",
          sourceId: payload.id,
        },
      })

      // Log to timeline
      this.emit("timeline:log", {
        id: `timeline-${payload.id}`,
        metadata: {
          type: "learning",
          action: "completed_lesson",
          title: payload.metadata.title || "Completed a lesson",
          sourceId: payload.id,
        },
      })
    }

    if (event === "quiz:submit") {
      const score = payload.metadata.score || 0
      const totalScore = payload.metadata.totalScore || 100
      const percentage = (score / totalScore) * 100

      // Award XP based on quiz performance
      this.emit("xp:earn", {
        id: `xp-${payload.id}`,
        metadata: {
          amount: Math.round(percentage / 4), // 25 XP for 100% score
          source: "quiz_completion",
          sourceId: payload.id,
        },
      })
    }
  }
}

// Create a singleton instance
export const eventSystem = new EventSystem()

// Helper functions for common events
export function completeLesson(lessonId: string, title: string, courseId?: string) {
  eventSystem.emit("lesson:complete", {
    id: lessonId,
    metadata: {
      title,
      courseId,
      completedAt: new Date().toISOString(),
    },
  })
}

export function submitQuiz(quizId: string, score: number, totalScore: number, title: string) {
  eventSystem.emit("quiz:submit", {
    id: quizId,
    metadata: {
      title,
      score,
      totalScore,
      percentage: (score / totalScore) * 100,
      submittedAt: new Date().toISOString(),
    },
  })
}

export function createNote(noteId: string, title: string, linkedTo?: { type: string; id: string }) {
  eventSystem.emit("note:create", {
    id: noteId,
    metadata: {
      title,
      linkedTo,
      createdAt: new Date().toISOString(),
    },
  })
}

export function createTask(taskId: string, title: string, sourceType: string, sourceId: string) {
  eventSystem.emit("task:create", {
    id: taskId,
    metadata: {
      title,
      sourceType,
      sourceId,
      createdAt: new Date().toISOString(),
    },
  })
}

export function trackHabit(habitId: string, title: string, sourceType?: string, sourceId?: string) {
  eventSystem.emit("habit:track", {
    id: habitId,
    metadata: {
      title,
      sourceType,
      sourceId,
      trackedAt: new Date().toISOString(),
    },
  })
}

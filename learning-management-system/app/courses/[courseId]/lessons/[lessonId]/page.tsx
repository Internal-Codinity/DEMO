"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VideoPlayer } from "@/components/video-player"
import { ArticleReader } from "@/components/article-reader"
import { QuizPlayer } from "@/components/quiz-player"
import { NotesPanel } from "@/components/notes-panel"
import { IntegrationPanel } from "@/components/integration-panel"
import { getLesson } from "@/lib/data"
import { completeLesson, submitQuiz } from "@/components/event-system"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, FileText, ListChecks, PlayCircle, PlusCircle, Share2, Zap } from "lucide-react"

export default function LessonPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string

  const lesson = getLesson(courseId, lessonId)
  const [showNotes, setShowNotes] = useState(false)
  const [showIntegrations, setShowIntegrations] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    // Reset state when lesson changes
    setIsCompleted(false)
  }, [lessonId])

  const handleComplete = () => {
    if (!isCompleted) {
      completeLesson(lessonId, lesson?.title || "Unknown Lesson", courseId)
      setIsCompleted(true)
    }
  }

  const handleQuizSubmit = (score: number, totalScore: number) => {
    submitQuiz(lessonId, score, totalScore, lesson?.title || "Unknown Quiz")
    setIsCompleted(true)
  }

  if (!lesson) {
    return <div className="p-8 text-center">Lesson not found</div>
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      <div className={`flex-1 overflow-auto ${showNotes || showIntegrations ? "pr-[350px]" : ""}`}>
        <div className="p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="font-normal">
                {courseId
                  .split("-")
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")}
              </Badge>
              {lesson.type === "video" && (
                <Badge variant="outline" className="font-normal flex items-center gap-1">
                  <PlayCircle className="h-3 w-3" />
                  Video
                </Badge>
              )}
              {lesson.type === "article" && (
                <Badge variant="outline" className="font-normal flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  Article
                </Badge>
              )}
              {lesson.type === "quiz" && (
                <Badge variant="outline" className="font-normal flex items-center gap-1">
                  <ListChecks className="h-3 w-3" />
                  Quiz
                </Badge>
              )}
              <Badge variant="outline" className="font-normal flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {lesson.duration}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <p className="text-muted-foreground">{lesson.description}</p>

            <div className="flex items-center gap-2 mt-2">
              <Button variant="outline" size="sm" className="gap-1" onClick={() => setShowNotes(!showNotes)}>
                <PlusCircle className="h-4 w-4" />
                {showNotes ? "Hide Notes" : "Take Notes"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => setShowIntegrations(!showIntegrations)}
              >
                <Share2 className="h-4 w-4" />
                {showIntegrations ? "Hide Integrations" : "Integrations"}
              </Button>

              {isCompleted && (
                <Badge className="ml-auto bg-green-500 text-white flex items-center gap-1">
                  <Zap className="h-3 w-3" />
                  +25 XP
                </Badge>
              )}
            </div>
          </div>

          <div className="mb-4">
            {lesson.type === "video" && <VideoPlayer videoUrl={lesson.contentUrl} onComplete={handleComplete} />}
            {lesson.type === "article" && <ArticleReader content={lesson.content} onComplete={handleComplete} />}
            {lesson.type === "quiz" && <QuizPlayer questions={lesson.questions} onSubmit={handleQuizSubmit} />}
          </div>

          <Tabs defaultValue="overview" className="mt-6">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="discussion">Discussion</TabsTrigger>
              <TabsTrigger value="related">Related Content</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="p-4">
              <div dangerouslySetInnerHTML={{ __html: lesson.overview }} />
            </TabsContent>
            <TabsContent value="resources" className="p-4">
              <ul className="list-disc pl-5 space-y-2">
                {lesson.resources?.map((resource: any, index: number) => (
                  <li key={index}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {resource.title}
                    </a>
                    {resource.description && <p className="text-sm text-muted-foreground">{resource.description}</p>}
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="discussion" className="p-4">
              <p className="text-center text-muted-foreground py-8">Discussion feature coming soon.</p>
            </TabsContent>
            <TabsContent value="related" className="p-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Related Lessons
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="justify-start h-auto py-2 px-3">
                      <div className="text-left">
                        <div className="text-sm font-medium">Second Normal Form (2NF)</div>
                        <div className="text-xs text-muted-foreground">Database Design • 15 min</div>
                      </div>
                    </Button>
                    <Button variant="outline" className="justify-start h-auto py-2 px-3">
                      <div className="text-left">
                        <div className="text-sm font-medium">Third Normal Form (3NF)</div>
                        <div className="text-xs text-muted-foreground">Database Design • 15 min</div>
                      </div>
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Skill Graph Impact
                  </h3>
                  <div className="border rounded-md p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">Database Normalization</span>
                      <span className="text-xs text-muted-foreground">+15%</span>
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">SQL Fundamentals</span>
                      <span className="text-xs text-muted-foreground">+5%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Modeling</span>
                      <span className="text-xs text-muted-foreground">+10%</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex justify-between">
            <Button variant="outline">Previous Lesson</Button>
            {!isCompleted && lesson.type !== "quiz" ? (
              <Button onClick={handleComplete}>Mark as Complete</Button>
            ) : (
              <Button>Next Lesson</Button>
            )}
          </div>
        </div>
      </div>

      {showNotes && (
        <div className="fixed right-0 top-16 bottom-0 w-[350px] border-l bg-background overflow-auto">
          <NotesPanel lessonId={lessonId} lessonTitle={lesson.title} />
        </div>
      )}

      {showIntegrations && !showNotes && (
        <div className="fixed right-0 top-16 bottom-0 w-[350px] border-l bg-background overflow-auto">
          <IntegrationPanel contentType={lesson.type as any} contentId={lessonId} contentTitle={lesson.title} />
        </div>
      )}
    </div>
  )
}

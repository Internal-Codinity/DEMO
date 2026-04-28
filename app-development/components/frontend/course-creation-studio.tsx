"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Video,
  FileText,
  ImageIcon as Image,
  Code,
  PuzzleIcon as Quiz,
  Save,
  Eye,
  Settings,
  Users,
  DollarSign,
  Star,
  Play,
  Plus,
  X,
  Trash2,
} from "lucide-react"

interface CourseLesson {
  id: string
  title: string
  description: string
  type: "video" | "text" | "quiz" | "code" | "assignment"
  duration: number
  content: string
  videoUrl?: string
  isPublished: boolean
  order: number
}

interface CourseSection {
  id: string
  title: string
  description: string
  lessons: CourseLesson[]
  order: number
}

interface Course {
  id: string
  title: string
  subtitle: string
  description: string
  thumbnail: string
  category: string
  level: "beginner" | "intermediate" | "advanced"
  language: string
  price: number
  currency: string
  tags: string[]
  sections: CourseSection[]
  isPublished: boolean
  estimatedDuration: number
  enrollmentCount: number
  rating: number
  createdAt: Date
  updatedAt: Date
}

export default function CourseCreationStudio() {
  const [course, setCourse] = useState<Course>({
    id: "",
    title: "",
    subtitle: "",
    description: "",
    thumbnail: "",
    category: "",
    level: "beginner",
    language: "en",
    price: 0,
    currency: "USD",
    tags: [],
    sections: [],
    isPublished: false,
    estimatedDuration: 0,
    enrollmentCount: 0,
    rating: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [activeTab, setActiveTab] = useState("basics")
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "unsaved">("saved")

  const fileInputRef = useRef<HTMLInputElement>(null)

  const categories = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Machine Learning",
    "DevOps",
    "Design",
    "Business",
    "Marketing",
  ]

  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "pt", name: "Portuguese" },
    { code: "zh", name: "Chinese" },
  ]

  const addSection = () => {
    const newSection: CourseSection = {
      id: Date.now().toString(),
      title: "New Section",
      description: "",
      lessons: [],
      order: course.sections.length,
    }

    setCourse((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }))

    setSelectedSection(newSection.id)
    setSaveStatus("unsaved")
  }

  const addLesson = (sectionId: string) => {
    const newLesson: CourseLesson = {
      id: Date.now().toString(),
      title: "New Lesson",
      description: "",
      type: "video",
      duration: 0,
      content: "",
      isPublished: false,
      order: 0,
    }

    setCourse((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? { ...section, lessons: [...section.lessons, { ...newLesson, order: section.lessons.length }] }
          : section,
      ),
    }))

    setSelectedLesson(newLesson.id)
    setSaveStatus("unsaved")
  }

  const updateSection = (sectionId: string, updates: Partial<CourseSection>) => {
    setCourse((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => (section.id === sectionId ? { ...section, ...updates } : section)),
    }))
    setSaveStatus("unsaved")
  }

  const updateLesson = (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => {
    setCourse((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: section.lessons.map((lesson) => (lesson.id === lessonId ? { ...lesson, ...updates } : lesson)),
            }
          : section,
      ),
    }))
    setSaveStatus("unsaved")
  }

  const deleteSection = (sectionId: string) => {
    setCourse((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== sectionId),
    }))

    if (selectedSection === sectionId) {
      setSelectedSection(null)
    }
    setSaveStatus("unsaved")
  }

  const deleteLesson = (sectionId: string, lessonId: string) => {
    setCourse((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? { ...section, lessons: section.lessons.filter((lesson) => lesson.id !== lessonId) }
          : section,
      ),
    }))

    if (selectedLesson === lessonId) {
      setSelectedLesson(null)
    }
    setSaveStatus("unsaved")
  }

  const handleThumbnailUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCourse((prev) => ({ ...prev, thumbnail: e.target?.result as string }))
        setSaveStatus("unsaved")
      }
      reader.readAsDataURL(file)
    }
  }

  const saveCourse = async () => {
    setSaveStatus("saving")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setCourse((prev) => ({ ...prev, updatedAt: new Date() }))
    setSaveStatus("saved")
  }

  const publishCourse = async () => {
    setSaveStatus("saving")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setCourse((prev) => ({
      ...prev,
      isPublished: true,
      updatedAt: new Date(),
    }))
    setSaveStatus("saved")
    alert("Course published successfully!")
  }

  const calculateProgress = () => {
    const requiredFields = [course.title, course.description, course.category, course.thumbnail]

    const completedFields = requiredFields.filter((field) => field && field.length > 0).length
    const hasContent = course.sections.length > 0 && course.sections.some((s) => s.lessons.length > 0)

    return Math.round(((completedFields + (hasContent ? 1 : 0)) / (requiredFields.length + 1)) * 100)
  }

  const selectedSectionData = course.sections.find((s) => s.id === selectedSection)
  const selectedLessonData = selectedSectionData?.lessons.find((l) => l.id === selectedLesson)

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Sidebar - Course Structure */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Course Builder</h2>
            <div className="flex items-center gap-2">
              <Badge
                variant={saveStatus === "saved" ? "default" : saveStatus === "saving" ? "secondary" : "destructive"}
              >
                {saveStatus === "saved" ? "Saved" : saveStatus === "saving" ? "Saving..." : "Unsaved"}
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Course Progress</span>
              <span>{calculateProgress()}%</span>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
          </div>
        </div>

        {/* Course Sections */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-3">
            {course.sections.map((section, sectionIndex) => (
              <div key={section.id} className="border rounded-lg">
                <div
                  className={`p-3 cursor-pointer ${
                    selectedSection === section.id ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{section.title}</h3>
                      <p className="text-xs text-gray-500">{section.lessons.length} lessons</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          addLesson(section.id)
                        }}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteSection(section.id)
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Lessons */}
                {selectedSection === section.id && (
                  <div className="border-t bg-gray-50">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lesson.id}
                        className={`p-2 pl-6 cursor-pointer border-b last:border-b-0 ${
                          selectedLesson === lesson.id ? "bg-blue-100" : "hover:bg-gray-100"
                        }`}
                        onClick={() => setSelectedLesson(lesson.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {lesson.type === "video" && <Video className="w-3 h-3" />}
                            {lesson.type === "text" && <FileText className="w-3 h-3" />}
                            {lesson.type === "quiz" && <Quiz className="w-3 h-3" />}
                            {lesson.type === "code" && <Code className="w-3 h-3" />}
                            <span className="text-sm">{lesson.title}</span>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteLesson(section.id, lesson.id)
                            }}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Button onClick={addSection} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 border-t border-gray-200 space-y-2">
          <Button onClick={saveCourse} className="w-full" disabled={saveStatus === "saving"}>
            <Save className="w-4 h-4 mr-2" />
            {saveStatus === "saving" ? "Saving..." : "Save Course"}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => setIsPreviewMode(!isPreviewMode)}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" onClick={publishCourse} disabled={calculateProgress() < 80}>
              Publish
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">{course.title || "Untitled Course"}</h1>
              <p className="text-sm text-gray-600">
                {course.sections.length} sections • {course.sections.reduce((acc, s) => acc + s.lessons.length, 0)}{" "}
                lessons
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={course.isPublished ? "default" : "secondary"}>
                {course.isPublished ? "Published" : "Draft"}
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Content Editor */}
        <div className="flex-1 p-6">
          {!selectedSection && !selectedLesson ? (
            /* Course Overview */
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basics">Basics</TabsTrigger>
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="basics" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Course Title *</Label>
                      <Input
                        id="title"
                        value={course.title}
                        onChange={(e) => setCourse((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter course title"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subtitle">Subtitle</Label>
                      <Input
                        id="subtitle"
                        value={course.subtitle}
                        onChange={(e) => setCourse((prev) => ({ ...prev, subtitle: e.target.value }))}
                        placeholder="Brief description of your course"
                      />
                    </div>

                    <div>
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={course.description}
                        onChange={(e) => setCourse((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Detailed course description"
                        rows={6}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="category">Category *</Label>
                        <Select
                          value={course.category}
                          onValueChange={(value) => setCourse((prev) => ({ ...prev, category: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="level">Level</Label>
                        <Select
                          value={course.level}
                          onValueChange={(value: Course["level"]) => setCourse((prev) => ({ ...prev, level: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="language">Language</Label>
                      <Select
                        value={course.language}
                        onValueChange={(value) => setCourse((prev) => ({ ...prev, language: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((lang) => (
                            <SelectItem key={lang.code} value={lang.code}>
                              {lang.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Course Thumbnail *</Label>
                      <div
                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail || "/placeholder.svg"}
                            alt="Course thumbnail"
                            className="w-full h-40 object-cover rounded"
                          />
                        ) : (
                          <div>
                            <Image className="w-12 h-12 mx-auto text-gray-400 mb-2" ImageIcon />
                            <p className="text-gray-600">Click to upload thumbnail</p>
                            <p className="text-sm text-gray-500">Recommended: 1280x720px</p>
                          </div>
                        )}
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailUpload}
                        className="hidden"
                      />
                    </div>

                    <div>
                      <Label htmlFor="tags">Tags</Label>
                      <Input
                        id="tags"
                        placeholder="Enter tags separated by commas"
                        onChange={(e) => {
                          const tags = e.target.value
                            .split(",")
                            .map((tag) => tag.trim())
                            .filter(Boolean)
                          setCourse((prev) => ({ ...prev, tags }))
                        }}
                      />
                      <div className="flex flex-wrap gap-1 mt-2">
                        {course.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="pricing" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pricing Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">Price</Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="price"
                            type="number"
                            value={course.price}
                            onChange={(e) => setCourse((prev) => ({ ...prev, price: Number(e.target.value) }))}
                            placeholder="0.00"
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="currency">Currency</Label>
                        <Select
                          value={course.currency}
                          onValueChange={(value) => setCourse((prev) => ({ ...prev, currency: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-medium mb-2">Pricing Recommendations</h3>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Beginner courses: $29-$99</li>
                        <li>• Intermediate courses: $99-$199</li>
                        <li>• Advanced courses: $199-$499</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Auto-publish lessons</h3>
                        <p className="text-sm text-gray-600">Automatically publish lessons when added</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Allow comments</h3>
                        <p className="text-sm text-gray-600">Let students comment on lessons</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Certificate of completion</h3>
                        <p className="text-sm text-gray-600">Issue certificates when course is completed</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3">
                        <Users className="w-8 h-8 text-blue-600" />
                        <div>
                          <div className="text-2xl font-bold">{course.enrollmentCount}</div>
                          <div className="text-sm text-gray-600">Total Enrollments</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3">
                        <Star className="w-8 h-8 text-yellow-600" />
                        <div>
                          <div className="text-2xl font-bold">{course.rating.toFixed(1)}</div>
                          <div className="text-sm text-gray-600">Average Rating</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3">
                        <DollarSign className="w-8 h-8 text-green-600" />
                        <div>
                          <div className="text-2xl font-bold">
                            ${(course.price * course.enrollmentCount).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">Total Revenue</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          ) : selectedLessonData ? (
            /* Lesson Editor */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{selectedLessonData.title}</h2>
                  <p className="text-gray-600">Lesson in "{selectedSectionData?.title}"</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={selectedLessonData.isPublished ? "default" : "secondary"}>
                    {selectedLessonData.isPublished ? "Published" : "Draft"}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updateLesson(selectedSection!, selectedLesson!, {
                        isPublished: !selectedLessonData.isPublished,
                      })
                    }}
                  >
                    {selectedLessonData.isPublished ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <Label htmlFor="lessonTitle">Lesson Title</Label>
                    <Input
                      id="lessonTitle"
                      value={selectedLessonData.title}
                      onChange={(e) => updateLesson(selectedSection!, selectedLesson!, { title: e.target.value })}
                      placeholder="Enter lesson title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="lessonDescription">Description</Label>
                    <Textarea
                      id="lessonDescription"
                      value={selectedLessonData.description}
                      onChange={(e) => updateLesson(selectedSection!, selectedLesson!, { description: e.target.value })}
                      placeholder="Describe what students will learn"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="lessonContent">Content</Label>
                    <Textarea
                      id="lessonContent"
                      value={selectedLessonData.content}
                      onChange={(e) => updateLesson(selectedSection!, selectedLesson!, { content: e.target.value })}
                      placeholder="Enter lesson content..."
                      rows={12}
                      className="font-mono"
                    />
                  </div>

                  {selectedLessonData.type === "video" && (
                    <div>
                      <Label htmlFor="videoUrl">Video URL</Label>
                      <Input
                        id="videoUrl"
                        value={selectedLessonData.videoUrl || ""}
                        onChange={(e) => updateLesson(selectedSection!, selectedLesson!, { videoUrl: e.target.value })}
                        placeholder="https://youtube.com/watch?v=..."
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Lesson Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="lessonType">Type</Label>
                        <Select
                          value={selectedLessonData.type}
                          onValueChange={(value: CourseLesson["type"]) =>
                            updateLesson(selectedSection!, selectedLesson!, { type: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="video">Video</SelectItem>
                            <SelectItem value="text">Text</SelectItem>
                            <SelectItem value="quiz">Quiz</SelectItem>
                            <SelectItem value="code">Code Exercise</SelectItem>
                            <SelectItem value="assignment">Assignment</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Input
                          id="duration"
                          type="number"
                          value={selectedLessonData.duration}
                          onChange={(e) =>
                            updateLesson(selectedSection!, selectedLesson!, { duration: Number(e.target.value) })
                          }
                          placeholder="0"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="published">Published</Label>
                        <Switch
                          id="published"
                          checked={selectedLessonData.isPublished}
                          onCheckedChange={(checked) =>
                            updateLesson(selectedSection!, selectedLesson!, { isPublished: checked })
                          }
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video bg-gray-100 rounded flex items-center justify-center">
                        <Play className="w-8 h-8 text-gray-400" />
                      </div>
                      <Button className="w-full mt-3" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview Lesson
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ) : selectedSectionData ? (
            /* Section Editor */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{selectedSectionData.title}</h2>
                  <p className="text-gray-600">{selectedSectionData.lessons.length} lessons</p>
                </div>
                <Button onClick={() => addLesson(selectedSection!)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Lesson
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="sectionTitle">Section Title</Label>
                    <Input
                      id="sectionTitle"
                      value={selectedSectionData.title}
                      onChange={(e) => updateSection(selectedSection!, { title: e.target.value })}
                      placeholder="Enter section title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="sectionDescription">Description</Label>
                    <Textarea
                      id="sectionDescription"
                      value={selectedSectionData.description}
                      onChange={(e) => updateSection(selectedSection!, { description: e.target.value })}
                      placeholder="Describe this section"
                      rows={4}
                    />
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Section Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Lessons</span>
                        <span className="font-medium">{selectedSectionData.lessons.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Duration</span>
                        <span className="font-medium">
                          {selectedSectionData.lessons.reduce((acc, lesson) => acc + lesson.duration, 0)} min
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Published Lessons</span>
                        <span className="font-medium">
                          {selectedSectionData.lessons.filter((l) => l.isPublished).length}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Lessons List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Lessons in this Section</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedSectionData.lessons.map((lesson, index) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedLesson(lesson.id)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium">{lesson.title}</h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              {lesson.type === "video" && <Video className="w-3 h-3" />}
                              {lesson.type === "text" && <FileText className="w-3 h-3" />}
                              {lesson.type === "quiz" && <Quiz className="w-3 h-3" />}
                              {lesson.type === "code" && <Code className="w-3 h-3" />}
                              <span>{lesson.type}</span>
                              <span>•</span>
                              <span>{lesson.duration} min</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={lesson.isPublished ? "default" : "secondary"}>
                            {lesson.isPublished ? "Published" : "Draft"}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteLesson(selectedSection!, lesson.id)
                            }}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    {selectedSectionData.lessons.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>No lessons in this section yet</p>
                        <Button onClick={() => addLesson(selectedSection!)} className="mt-3" variant="outline">
                          Add First Lesson
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

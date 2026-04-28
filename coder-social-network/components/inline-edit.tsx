"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Edit, Check, X, User, Mail, Phone, MapPin, Briefcase, Globe, Save, Undo } from "lucide-react"
import { showNotification } from "@/lib/utils/notifications"

interface EditableFieldProps {
  value: string
  onSave: (value: string) => void
  type?: "text" | "email" | "tel" | "url" | "textarea"
  placeholder?: string
  icon?: React.ElementType
  label?: string
  multiline?: boolean
  maxLength?: number
  validation?: (value: string) => string | null
}

function EditableField({
  value,
  onSave,
  type = "text",
  placeholder,
  icon: Icon,
  label,
  multiline = false,
  maxLength,
  validation,
}: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      if (inputRef.current instanceof HTMLInputElement) {
        inputRef.current.select()
      }
    }
  }, [isEditing])

  const handleEdit = () => {
    setEditValue(value)
    setError(null)
    setIsEditing(true)
  }

  const handleSave = () => {
    if (validation) {
      const validationError = validation(editValue)
      if (validationError) {
        setError(validationError)
        return
      }
    }

    onSave(editValue)
    setIsEditing(false)
    setError(null)
    showNotification({
      title: "Updated",
      description: `${label || "Field"} has been updated successfully.`,
      type: "success",
    })
  }

  const handleCancel = () => {
    setEditValue(value)
    setIsEditing(false)
    setError(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      e.preventDefault()
      handleSave()
    } else if (e.key === "Escape") {
      handleCancel()
    }
  }

  if (isEditing) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          {multiline ? (
            <Textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              maxLength={maxLength}
              className={`flex-1 ${error ? "border-destructive" : ""}`}
              rows={3}
            />
          ) : (
            <Input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type={type}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              maxLength={maxLength}
              className={`flex-1 ${error ? "border-destructive" : ""}`}
            />
          )}
          <Button size="sm" onClick={handleSave} className="gap-1">
            <Check className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} className="gap-1">
            <X className="h-3 w-3" />
          </Button>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {maxLength && (
          <p className="text-xs text-muted-foreground">
            {editValue.length}/{maxLength} characters
          </p>
        )}
      </div>
    )
  }

  return (
    <div
      className="group flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors"
      onClick={handleEdit}
    >
      {Icon && <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
      <div className="flex-1 min-w-0">
        {label && <Label className="text-xs text-muted-foreground">{label}</Label>}
        <div className="font-medium truncate">
          {value || <span className="text-muted-foreground italic">{placeholder}</span>}
        </div>
      </div>
      <Edit className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}

export function InlineEditDemo() {
  const [profile, setProfile] = useState({
    name: "Alex Chen",
    email: "alex.chen@devbits.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    title: "Senior Frontend Developer",
    company: "DevBits Inc.",
    website: "https://alexchen.dev",
    bio: "Passionate developer with 5+ years of experience building modern web applications. Love working with React, TypeScript, and exploring new technologies.",
    joinDate: "2023-01-15",
  })

  const [projectSettings, setProjectSettings] = useState({
    name: "DevBits Platform",
    description: "A social platform for developers to share code snippets and collaborate",
    version: "1.2.0",
    repository: "https://github.com/devbits/platform",
    license: "MIT",
    tags: "react, typescript, nextjs, tailwind",
  })

  const updateProfile = (field: keyof typeof profile) => (value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  const updateProjectSettings = (field: keyof typeof projectSettings) => (value: string) => {
    setProjectSettings((prev) => ({ ...prev, [field]: value }))
  }

  const validateEmail = (email: string): string | null => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) return "Email is required"
    if (!emailRegex.test(email)) return "Please enter a valid email address"
    return null
  }

  const validateUrl = (url: string): string | null => {
    if (!url) return null
    try {
      new URL(url)
      return null
    } catch {
      return "Please enter a valid URL"
    }
  }

  const validateRequired = (value: string): string | null => {
    if (!value.trim()) return "This field is required"
    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Inline Editing</h3>
          <p className="text-sm text-muted-foreground">Click on any field to edit it inline</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setProfile({
                name: "Alex Chen",
                email: "alex.chen@devbits.com",
                phone: "+1 (555) 123-4567",
                location: "San Francisco, CA",
                title: "Senior Frontend Developer",
                company: "DevBits Inc.",
                website: "https://alexchen.dev",
                bio: "Passionate developer with 5+ years of experience building modern web applications.",
                joinDate: "2023-01-15",
              })
              showNotification({
                title: "Reset",
                description: "Profile has been reset to defaults.",
                type: "info",
              })
            }}
            className="gap-2"
          >
            <Undo className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4" />
              User Profile
            </CardTitle>
            <CardDescription>Click on any field to edit it</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <EditableField
              value={profile.name}
              onSave={updateProfile("name")}
              placeholder="Enter your name"
              icon={User}
              label="Full Name"
              validation={validateRequired}
            />

            <EditableField
              value={profile.email}
              onSave={updateProfile("email")}
              type="email"
              placeholder="Enter your email"
              icon={Mail}
              label="Email Address"
              validation={validateEmail}
            />

            <EditableField
              value={profile.phone}
              onSave={updateProfile("phone")}
              type="tel"
              placeholder="Enter your phone number"
              icon={Phone}
              label="Phone Number"
            />

            <EditableField
              value={profile.location}
              onSave={updateProfile("location")}
              placeholder="Enter your location"
              icon={MapPin}
              label="Location"
            />

            <EditableField
              value={profile.title}
              onSave={updateProfile("title")}
              placeholder="Enter your job title"
              icon={Briefcase}
              label="Job Title"
            />

            <EditableField
              value={profile.company}
              onSave={updateProfile("company")}
              placeholder="Enter your company"
              icon={Briefcase}
              label="Company"
            />

            <EditableField
              value={profile.website}
              onSave={updateProfile("website")}
              type="url"
              placeholder="Enter your website URL"
              icon={Globe}
              label="Website"
              validation={validateUrl}
            />

            <EditableField
              value={profile.bio}
              onSave={updateProfile("bio")}
              placeholder="Tell us about yourself"
              label="Bio"
              multiline
              maxLength={500}
            />
          </CardContent>
        </Card>

        {/* Project Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Save className="h-4 w-4" />
              Project Settings
            </CardTitle>
            <CardDescription>Configure your project details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <EditableField
              value={projectSettings.name}
              onSave={updateProjectSettings("name")}
              placeholder="Enter project name"
              label="Project Name"
              validation={validateRequired}
            />

            <EditableField
              value={projectSettings.description}
              onSave={updateProjectSettings("description")}
              placeholder="Enter project description"
              label="Description"
              multiline
              maxLength={200}
            />

            <EditableField
              value={projectSettings.version}
              onSave={updateProjectSettings("version")}
              placeholder="Enter version (e.g., 1.0.0)"
              label="Version"
            />

            <EditableField
              value={projectSettings.repository}
              onSave={updateProjectSettings("repository")}
              type="url"
              placeholder="Enter repository URL"
              icon={Globe}
              label="Repository"
              validation={validateUrl}
            />

            <EditableField
              value={projectSettings.license}
              onSave={updateProjectSettings("license")}
              placeholder="Enter license type"
              label="License"
            />

            <EditableField
              value={projectSettings.tags}
              onSave={updateProjectSettings("tags")}
              placeholder="Enter tags (comma separated)"
              label="Tags"
              maxLength={100}
            />
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">How to Use Inline Editing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Editing</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Click on any field to start editing</li>
                <li>• Press Enter to save (single-line fields)</li>
                <li>• Press Escape to cancel changes</li>
                <li>• Use the check/X buttons to save/cancel</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Features</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Real-time validation</li>
                <li>• Character limits for text fields</li>
                <li>• Different input types (email, URL, etc.)</li>
                <li>• Multiline text editing</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

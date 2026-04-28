"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Edit, Github, Globe, Linkedin, MapPin, Twitter } from "lucide-react"
import { getUserProfile } from "@/lib/data-utils"

export function ProfileHeader() {
  const profile = getUserProfile()

  return (
    <Card className="p-6 relative overflow-hidden">
      {/* Banner */}
      <div
        className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-accent-blue to-accent-purple"
        style={{
          backgroundImage: `url(${profile.bannerUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative pt-20">
        <div className="flex flex-col md:flex-row gap-6">
          <Avatar className="w-24 h-24 border-4 border-background">
            <AvatarImage src={profile.avatarUrl || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback>
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <p className="text-muted">{profile.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4 text-muted" />
                  <span className="text-sm text-muted">{profile.location}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button className="button-primary" size="sm">
                  Share Profile
                </Button>
              </div>
            </div>

            <p className="mt-4">{profile.bio}</p>

            <div className="flex gap-3 mt-4">
              {profile.socialLinks.github && (
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {profile.socialLinks.twitter && (
                <a
                  href={profile.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {profile.socialLinks.linkedin && (
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {profile.socialLinks.website && (
                <a
                  href={profile.socialLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  <Globe className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

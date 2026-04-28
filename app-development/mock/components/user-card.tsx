import { BadgeCheck, Github, Globe, Linkedin, Twitter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardFooter } from "@/components/ui/card"
import type { User } from "../data/users"

interface UserCardProps {
  user: User
  variant?: "default" | "compact"
}

export default function UserCard({ user, variant = "default" }: UserCardProps) {
  if (variant === "compact") {
    return (
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex items-center p-4">
          <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-12 h-12 rounded-full mr-4" />
          <div>
            <div className="flex items-center">
              <h3 className="font-semibold text-foreground">{user.name}</h3>
              {user.role === "teacher" && <BadgeCheck className="h-4 w-4 text-accent-blue ml-1" />}
            </div>
            <p className="text-muted text-sm">@{user.username}</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {user.skills.slice(0, 2).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {user.skills.length > 2 && (
                <Badge variant="secondary" className="text-xs">
                  +{user.skills.length - 2}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <div className="relative pt-12 pb-4 px-4 flex flex-col items-center">
        <img
          src={user.avatar || "/placeholder.svg"}
          alt={user.name}
          className="absolute -top-10 w-20 h-20 rounded-full border-4 border-background"
        />
        <div className="flex items-center mt-2">
          <h3 className="font-semibold text-foreground text-lg">{user.name}</h3>
          {user.role === "teacher" && <BadgeCheck className="h-5 w-5 text-accent-blue ml-1" />}
        </div>
        <p className="text-muted text-sm">@{user.username}</p>
        <Badge variant="outline" className="mt-2 capitalize">
          {user.role}
        </Badge>
        <p className="text-muted text-sm text-center mt-3 line-clamp-2">{user.bio}</p>
        <div className="flex flex-wrap justify-center gap-1 mt-3">
          {user.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {user.skills.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{user.skills.length - 4}
            </Badge>
          )}
        </div>
        <div className="flex justify-center space-x-2 mt-4">
          {user.socialLinks.github && (
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <Github className="h-4 w-4" />
            </Button>
          )}
          {user.socialLinks.twitter && (
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <Twitter className="h-4 w-4" />
            </Button>
          )}
          {user.socialLinks.linkedin && (
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <Linkedin className="h-4 w-4" />
            </Button>
          )}
          {user.socialLinks.website && (
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <Globe className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      <CardFooter className="flex justify-between p-4 pt-0 border-t border-border">
        <div className="text-center">
          <p className="text-foreground font-semibold">{user.followers}</p>
          <p className="text-muted text-xs">Followers</p>
        </div>
        <div className="text-center">
          <p className="text-foreground font-semibold">{user.following}</p>
          <p className="text-muted text-xs">Following</p>
        </div>
        {user.teachingStats && (
          <div className="text-center">
            <p className="text-foreground font-semibold">{user.teachingStats.totalStudents}</p>
            <p className="text-muted text-xs">Students</p>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

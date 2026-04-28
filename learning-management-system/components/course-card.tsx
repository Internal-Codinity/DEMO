import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface CourseCardProps {
  title: string
  description: string
  progress: number
  image: string
  href: string
}

export function CourseCard({ title, description, progress, image, href }: CourseCardProps) {
  return (
    <Link href={href}>
      <Card className="overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-40 w-full">
          <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="w-full space-y-1">
            <div className="flex justify-between text-xs">
              <span>{progress === 100 ? "Completed" : `${progress}% complete`}</span>
              {progress < 100 && <span>{Math.round((100 - progress) / 10)} units left</span>}
            </div>
            <Progress value={progress} className="h-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}

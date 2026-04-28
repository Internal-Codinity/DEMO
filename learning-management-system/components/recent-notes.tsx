import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PenTool } from "lucide-react"
import Link from "next/link"

const recentNotes = [
  {
    title: "Database Normalization Rules",
    course: "Database Design",
    date: "Today",
    href: "/notes/database-normalization",
  },
  {
    title: "JavaScript Promises vs Async/Await",
    course: "Advanced JavaScript",
    date: "Yesterday",
    href: "/notes/js-promises",
  },
  {
    title: "UI Design Principles",
    course: "UI/UX Principles",
    date: "2 days ago",
    href: "/notes/ui-principles",
  },
]

export function RecentNotes() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Recent Notes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentNotes.map((note, index) => (
            <Link
              key={index}
              href={note.href}
              className="block p-3 rounded-md border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PenTool className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{note.title}</span>
                </div>
              </div>
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>{note.course}</span>
                <span>{note.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface MarkdownPreviewProps {
  content: string
  title?: string
  showCopyButton?: boolean
  className?: string
}

export function MarkdownPreview({
  content,
  title = "Preview",
  showCopyButton = true,
  className,
}: MarkdownPreviewProps) {
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content)
      toast({
        title: "Copied to clipboard",
        description: "Markdown content has been copied to your clipboard",
      })
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Could not copy content to clipboard",
        variant: "destructive",
      })
    }
  }

  const renderMarkdown = (markdown: string) => {
    // Enhanced markdown to HTML conversion
    let html = markdown
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-6 mb-3">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-8 mb-4">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')

      // Text formatting
      .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>')
      .replace(/~~(.*?)~~/gim, '<del class="line-through">$1</del>')

      // Code
      .replace(
        /```(\w+)?\n([\s\S]*?)```/gim,
        '<pre class="bg-muted p-4 rounded-md overflow-x-auto my-4"><code class="text-sm">$2</code></pre>',
      )
      .replace(/`(.*?)`/gim, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm">$1</code>')

      // Links and images
      .replace(
        /\[([^\]]+)\]$$([^)]+)$$/gim,
        '<a href="$2" class="text-primary hover:underline" target="_blank" rel="noopener noreferrer">$1</a>',
      )
      .replace(/!\[([^\]]*)\]$$([^)]+)$$/gim, '<img alt="$1" src="$2" class="max-w-full h-auto rounded-md my-4" />')

      // Lists
      .replace(/^\* (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^\d+\. (.*$)/gim, '<li class="ml-4">$1</li>')

      // Blockquotes
      .replace(
        /^> (.*$)/gim,
        '<blockquote class="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">$1</blockquote>',
      )

      // Horizontal rules
      .replace(/^---$/gim, '<hr class="my-8 border-border" />')

      // Tables (basic support)
      .replace(/\|(.+)\|/g, (match, content) => {
        const cells = content.split("|").map((cell: string) => cell.trim())
        return "<tr>" + cells.map((cell: string) => `<td class="border px-3 py-2">${cell}</td>`).join("") + "</tr>"
      })

      // Line breaks
      .replace(/\n\n/gim, '</p><p class="mb-4">')
      .replace(/\n/gim, "<br>")

    // Wrap in paragraphs
    html = '<p class="mb-4">' + html + "</p>"

    // Clean up empty paragraphs
    html = html.replace(/<p class="mb-4"><\/p>/g, "")

    return html
  }

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <div className="flex gap-2">
          {showCopyButton && (
            <Button variant="outline" size="sm" onClick={copyToClipboard}>
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
          )}
          <Button variant="outline" size="sm">
            <ExternalLink className="h-4 w-4 mr-2" />
            Open
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {content ? (
          <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No content to preview</p>
            <p className="text-sm mt-2">Start typing in the editor to see a preview here</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, CheckCircle, AlertTriangle, XCircle, Lightbulb } from "lucide-react"

interface SEOAnalysis {
  score: number
  issues: SEOIssue[]
  suggestions: string[]
  keywords: KeywordData[]
}

interface SEOIssue {
  type: "error" | "warning" | "info"
  title: string
  description: string
  impact: "high" | "medium" | "low"
}

interface KeywordData {
  keyword: string
  density: number
  position: number
  difficulty: number
  volume: number
}

export default function SEOOptimization() {
  const [content, setContent] = useState({
    title: "Complete Guide to React Hooks",
    description:
      "Learn everything about React Hooks including useState, useEffect, and custom hooks with practical examples.",
    url: "complete-guide-react-hooks",
    content:
      "React Hooks are a powerful feature that allows you to use state and other React features without writing a class component...",
    keywords: "react hooks, useState, useEffect, react tutorial",
  })

  const [seoAnalysis] = useState<SEOAnalysis>({
    score: 78,
    issues: [
      {
        type: "warning",
        title: "Meta description too short",
        description: "Your meta description is only 95 characters. Consider expanding it to 150-160 characters.",
        impact: "medium",
      },
      {
        type: "error",
        title: "Missing H1 tag",
        description: "Your content doesn't have an H1 tag. Add one for better SEO structure.",
        impact: "high",
      },
      {
        type: "info",
        title: "Good keyword density",
        description: "Your target keyword appears 3 times, which is optimal for this content length.",
        impact: "low",
      },
    ],
    suggestions: [
      "Add more internal links to related content",
      "Include alt text for all images",
      "Optimize page loading speed",
      "Add schema markup for better rich snippets",
    ],
    keywords: [
      { keyword: "react hooks", density: 2.1, position: 5, difficulty: 65, volume: 8900 },
      { keyword: "useState", density: 1.8, position: 12, difficulty: 45, volume: 3400 },
      { keyword: "useEffect", density: 1.5, position: 18, difficulty: 50, volume: 2800 },
    ],
  })

  const [selectedTab, setSelectedTab] = useState("analysis")

  const getIssueIcon = (type: SEOIssue["type"]) => {
    switch (type) {
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <CheckCircle className="h-4 w-4 text-green-500" />
    }
  }

  const getImpactColor = (impact: SEOIssue["impact"]) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            SEO Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="analysis">SEO Analysis</TabsTrigger>
              <TabsTrigger value="content">Content Optimizer</TabsTrigger>
              <TabsTrigger value="keywords">Keywords</TabsTrigger>
              <TabsTrigger value="meta">Meta Tags</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="analysis" className="space-y-6">
              {/* SEO Score */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className={`text-6xl font-bold ${getScoreColor(seoAnalysis.score)}`}>{seoAnalysis.score}</div>
                    <div className="text-lg text-gray-600 mt-2">SEO Score</div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                      <div
                        className={`h-3 rounded-full ${
                          seoAnalysis.score >= 80
                            ? "bg-green-500"
                            : seoAnalysis.score >= 60
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${seoAnalysis.score}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Issues */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">SEO Issues</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {seoAnalysis.issues.map((issue, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                        {getIssueIcon(issue.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{issue.title}</h4>
                            <Badge className={getImpactColor(issue.impact)}>{issue.impact} impact</Badge>
                          </div>
                          <p className="text-sm text-gray-600">{issue.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Suggestions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    Optimization Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {seoAnalysis.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        <span className="text-sm">{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Content Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <Input
                      value={content.title}
                      onChange={(e) => setContent({ ...content, title: e.target.value })}
                      placeholder="Enter your content title"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {content.title.length}/60 characters (optimal: 50-60)
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Meta Description</label>
                    <Textarea
                      value={content.description}
                      onChange={(e) => setContent({ ...content, description: e.target.value })}
                      placeholder="Enter meta description"
                      rows={3}
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {content.description.length}/160 characters (optimal: 150-160)
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">URL Slug</label>
                    <Input
                      value={content.url}
                      onChange={(e) => setContent({ ...content, url: e.target.value })}
                      placeholder="url-slug"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Target Keywords</label>
                    <Input
                      value={content.keywords}
                      onChange={(e) => setContent({ ...content, keywords: e.target.value })}
                      placeholder="keyword1, keyword2, keyword3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Content</label>
                    <Textarea
                      value={content.content}
                      onChange={(e) => setContent({ ...content, content: e.target.value })}
                      placeholder="Enter your content"
                      rows={8}
                    />
                    <div className="text-xs text-gray-500 mt-1">Word count: {content.content.split(" ").length}</div>
                  </div>

                  <Button>
                    <Search className="h-4 w-4 mr-2" />
                    Analyze Content
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="keywords" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Keyword Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3">Keyword</th>
                          <th className="text-left p-3">Density</th>
                          <th className="text-left p-3">Position</th>
                          <th className="text-left p-3">Difficulty</th>
                          <th className="text-left p-3">Volume</th>
                        </tr>
                      </thead>
                      <tbody>
                        {seoAnalysis.keywords.map((keyword, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-3 font-medium">{keyword.keyword}</td>
                            <td className="p-3">{keyword.density}%</td>
                            <td className="p-3">#{keyword.position}</td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${
                                      keyword.difficulty < 30
                                        ? "bg-green-500"
                                        : keyword.difficulty < 70
                                          ? "bg-yellow-500"
                                          : "bg-red-500"
                                    }`}
                                    style={{ width: `${keyword.difficulty}%` }}
                                  />
                                </div>
                                <span className="text-sm">{keyword.difficulty}</span>
                              </div>
                            </td>
                            <td className="p-3">{keyword.volume.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meta" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Meta Tags Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Google Preview */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-medium mb-3">Google Search Preview</h3>
                    <div className="bg-white p-4 rounded border">
                      <div className="text-blue-600 text-lg hover:underline cursor-pointer">{content.title}</div>
                      <div className="text-green-700 text-sm">https://teachinpublic.dev/{content.url}</div>
                      <div className="text-gray-600 text-sm mt-1">{content.description}</div>
                    </div>
                  </div>

                  {/* Social Media Preview */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-medium mb-3">Social Media Preview</h3>
                    <div className="bg-white border rounded max-w-md">
                      <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t"></div>
                      <div className="p-3">
                        <div className="font-medium text-sm">{content.title}</div>
                        <div className="text-gray-600 text-xs mt-1 line-clamp-2">{content.description}</div>
                        <div className="text-gray-500 text-xs mt-2">teachinpublic.dev</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">92</div>
                    <div className="text-sm text-gray-600">Page Speed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">85</div>
                    <div className="text-sm text-gray-600">Mobile Score</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">78</div>
                    <div className="text-sm text-gray-600">SEO Score</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border rounded">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium">Optimize images</div>
                        <div className="text-sm text-gray-600">Compress images to improve loading speed</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <div className="font-medium">Minify CSS and JavaScript</div>
                        <div className="text-sm text-gray-600">Reduce file sizes for faster loading</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded">
                      <XCircle className="h-5 w-5 text-red-500" />
                      <div>
                        <div className="font-medium">Enable browser caching</div>
                        <div className="text-sm text-gray-600">Set up proper cache headers</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

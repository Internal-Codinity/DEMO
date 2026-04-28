import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

export default function QuizMakerPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Quiz Maker Component</h1>
          <p className="text-muted-foreground">Create interactive quizzes for your community</p>
        </div>
        <Button asChild>
          <Link href="/components/quiz-maker/preview">Preview Component</Link>
        </Button>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quiz Maker Component</CardTitle>
              <CardDescription>
                Create engaging quizzes for your community members to test their knowledge
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                The Quiz Maker component allows community administrators and content creators to build interactive
                quizzes with various question types, automatic scoring, and detailed analytics. Quizzes can be used for
                learning assessments, certifications, or just for fun community engagement.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>What makes the Quiz Maker component powerful</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Multiple Question Types</h3>
                <p className="text-muted-foreground">
                  Support for multiple-choice, true/false, short answer, and matching questions
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Automatic Scoring</h3>
                <p className="text-muted-foreground">Instant feedback and scoring for participants</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Time Limits</h3>
                <p className="text-muted-foreground">
                  Set time constraints for the entire quiz or individual questions
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Results Analytics</h3>
                <p className="text-muted-foreground">
                  Detailed insights into participant performance and question difficulty
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Customizable Styling</h3>
                <p className="text-muted-foreground">Adapt the quiz appearance to match your community's branding</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
              <CardDescription>Implementing the Quiz Maker in your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">1. Create a New Quiz</h3>
                <p className="text-muted-foreground">Start by defining your quiz title, description, and settings</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">2. Add Questions</h3>
                <p className="text-muted-foreground">
                  Build your quiz with various question types and define correct answers
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">3. Configure Settings</h3>
                <p className="text-muted-foreground">Set time limits, passing scores, and visibility options</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">4. Publish and Share</h3>
                <p className="text-muted-foreground">Make your quiz available to community members</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">5. Review Results</h3>
                <p className="text-muted-foreground">Analyze participant performance and quiz effectiveness</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Example Use Cases</CardTitle>
              <CardDescription>Ways to utilize the Quiz Maker in your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Learning Assessment</h3>
                <p className="text-muted-foreground">Test knowledge retention after tutorials or courses</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Certification Programs</h3>
                <p className="text-muted-foreground">Create skill verification quizzes for community certifications</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Community Contests</h3>
                <p className="text-muted-foreground">Run fun trivia contests to boost engagement</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Onboarding Evaluation</h3>
                <p className="text-muted-foreground">
                  Assess new members' knowledge of community guidelines and practices
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href="/components/quiz-maker/preview">See Quiz Maker in Action</Link>
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

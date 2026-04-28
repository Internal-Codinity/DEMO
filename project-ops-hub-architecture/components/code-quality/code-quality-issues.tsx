"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function CodeQualityIssues({ issues }: { issues: any[] }) {
  // Add null check to prevent accessing properties of undefined
  if (!issues || issues.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Code Issues</CardTitle>
          <CardDescription>No issues found in your codebase.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Code Issues</CardTitle>
        <CardDescription>Issues found in your codebase</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Issue</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>File</TableHead>
              <TableHead>Line</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue) => (
              <TableRow key={issue.id}>
                <TableCell>
                  <div className="font-medium">{issue.title}</div>
                  <div className="text-sm text-muted-foreground">{issue.description}</div>
                </TableCell>
                <TableCell>
                  <div
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      issue.severity === "Critical"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                        : issue.severity === "Major"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                    }`}
                  >
                    {issue.severity}
                  </div>
                </TableCell>
                <TableCell>{issue.file}</TableCell>
                <TableCell>{issue.line}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Fix
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

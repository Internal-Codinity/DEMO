export const mockCodeQualityData = {
  overallScore: 87,
  issues: {
    total: 42,
    critical: 2,
    major: 15,
    minor: 25,
  },
  coverage: 78,
  technicalDebt: {
    days: 12,
    percentage: 8,
  },
  complexity: {
    cyclomatic: {
      score: 82,
      description: "Measures the complexity of code by counting the number of independent paths through the code.",
    },
    cognitive: {
      score: 75,
      description: "Measures how difficult it is to understand the code's control flow.",
    },
    methodLength: {
      score: 90,
      description: "Evaluates if methods/functions are too long and should be broken down.",
    },
  },
  maintainability: {
    index: {
      score: 85,
      description: "A composite metric that indicates how maintainable the code is.",
    },
    duplication: {
      score: 92,
      description: "Measures the amount of duplicated code in the codebase.",
    },
    documentation: {
      score: 68,
      description: "Evaluates the quality and coverage of code documentation.",
    },
  },
  codeSmells: [
    {
      name: "Long Method",
      severity: "Medium",
      description: "Methods that are too long and should be refactored into smaller methods.",
      occurrences: 12,
    },
    {
      name: "Duplicate Code",
      severity: "Low",
      description: "Sections of code that are repeated and should be refactored.",
      occurrences: 8,
    },
    {
      name: "Complex Conditional",
      severity: "High",
      description: "Overly complex conditional expressions that are hard to understand.",
      occurrences: 5,
    },
  ],
  issuesList: [
    {
      id: "1",
      title: "Potential memory leak",
      description: "Resource not properly released in error handling path",
      severity: "Critical",
      file: "src/services/database.ts",
      line: 142,
    },
    {
      id: "2",
      title: "Insecure direct object reference",
      description: "User input directly used in database query without validation",
      severity: "Critical",
      file: "src/controllers/user.ts",
      line: 87,
    },
    {
      id: "3",
      title: "Unused variable",
      description: "Variable 'config' is declared but never used",
      severity: "Minor",
      file: "src/utils/config.ts",
      line: 23,
    },
    {
      id: "4",
      title: "Function too complex",
      description: "Function has a cyclomatic complexity of 15 (exceeds 10)",
      severity: "Major",
      file: "src/services/auth.ts",
      line: 56,
    },
    {
      id: "5",
      title: "Missing error handling",
      description: "Promise rejection not handled",
      severity: "Major",
      file: "src/api/products.ts",
      line: 112,
    },
    {
      id: "6",
      title: "Hardcoded credentials",
      description: "API key hardcoded in source code",
      severity: "Major",
      file: "src/services/external-api.ts",
      line: 34,
    },
    {
      id: "7",
      title: "Inconsistent naming",
      description: "Variable uses camelCase while others use snake_case",
      severity: "Minor",
      file: "src/models/user.ts",
      line: 45,
    },
    {
      id: "8",
      title: "Duplicate code",
      description: "This code is duplicated in 3 other locations",
      severity: "Major",
      file: "src/utils/formatting.ts",
      line: 78,
    },
  ],
  coverageByDirectory: [
    {
      name: "src/components",
      coverage: 85,
    },
    {
      name: "src/services",
      coverage: 72,
    },
    {
      name: "src/utils",
      coverage: 90,
    },
    {
      name: "src/models",
      coverage: 65,
    },
    {
      name: "src/controllers",
      coverage: 78,
    },
  ],
  trend: "Improving +5%",
  history: [
    {
      date: "May 10, 2023",
      score: 87,
      branch: "main",
    },
    {
      date: "May 3, 2023",
      score: 82,
      branch: "main",
    },
    {
      date: "April 26, 2023",
      score: 79,
      branch: "main",
    },
    {
      date: "April 19, 2023",
      score: 75,
      branch: "main",
    },
    {
      date: "April 12, 2023",
      score: 72,
      branch: "feature/auth",
    },
  ],
}

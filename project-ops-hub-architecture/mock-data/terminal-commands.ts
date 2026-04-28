export const mockCommands = [
  {
    name: "git-clone",
    description: "Clone a Git repository",
    category: "Git",
    args: [
      {
        name: "repository",
        description: "Repository URL",
        required: true,
      },
      {
        name: "directory",
        description: "Target directory",
        required: false,
      },
    ],
    mockOutput:
      "Cloning into 'repository'...\nremote: Enumerating objects: 1463, done.\nremote: Counting objects: 100% (1463/1463), done.\nremote: Compressing objects: 100% (750/750), done.\nremote: Total 1463 (delta 713), reused 1463 (delta 713), pack-reused 0\nReceiving objects: 100% (1463/1463), 2.5 MiB | 8.4 MiB/s, done.\nResolving deltas: 100% (713/713), done.",
  },
  {
    name: "npm-install",
    description: "Install npm dependencies",
    category: "Node.js",
    args: [
      {
        name: "package",
        description: "Package name (optional)",
        required: false,
      },
    ],
    mockOutput:
      "added 1463 packages, and audited 1464 packages in 12s\n\n156 packages are looking for funding\n  run `npm fund` for details\n\nfound 0 vulnerabilities",
  },
  {
    name: "docker-build",
    description: "Build a Docker image",
    category: "Docker",
    args: [
      {
        name: "tag",
        description: "Image tag",
        required: true,
      },
      {
        name: "file",
        description: "Dockerfile path",
        required: false,
      },
    ],
    mockOutput:
      "Sending build context to Docker daemon  42.5MB\nStep 1/12 : FROM node:18-alpine AS base\n ---> 7f2af1aa1ebf\nStep 2/12 : FROM base AS deps\n ---> Using cache\n ---> 9c6d76882bde\nStep 3/12 : WORKDIR /app\n ---> Using cache\n ---> 6d2c1a9af436\nStep 4/12 : COPY package.json package-lock.json ./\n ---> Using cache\n ---> 6f3d9d0a5a9a\nStep 5/12 : RUN npm ci\n ---> Using cache\n ---> 7f2af1aa1ebf\nSuccessfully built 7f2af1aa1ebf\nSuccessfully tagged my-app:latest",
  },
  {
    name: "test-run",
    description: "Run tests for a project",
    category: "Testing",
    args: [
      {
        name: "project",
        description: "Project name",
        required: true,
      },
      {
        name: "suite",
        description: "Test suite name",
        required: false,
      },
    ],
    mockOutput:
      "PASS  src/components/Button.test.tsx\nPASS  src/components/Card.test.tsx\nPASS  src/components/Input.test.tsx\n\nTest Suites: 3 passed, 3 total\nTests:       12 passed, 12 total\nSnapshots:   0 total\nTime:        2.145s\nRan all test suites.",
  },
  {
    name: "deploy",
    description: "Deploy a project to an environment",
    category: "Deployment",
    args: [
      {
        name: "project",
        description: "Project name",
        required: true,
      },
      {
        name: "environment",
        description: "Target environment",
        required: true,
      },
    ],
    mockOutput:
      "Deploying project to environment...\nBuilding project...\nUploading assets...\nUpdating configuration...\nRestarting services...\nDeployment completed successfully!\nYour application is now available at: https://app.example.com",
  },
  {
    name: "db-migrate",
    description: "Run database migrations",
    category: "Database",
    args: [
      {
        name: "database",
        description: "Database name",
        required: true,
      },
      {
        name: "version",
        description: "Migration version",
        required: false,
      },
    ],
    mockOutput:
      "Running migrations...\nMigration 001_create_users: OK\nMigration 002_add_roles: OK\nMigration 003_create_products: OK\nAll migrations completed successfully.",
  },
  {
    name: "lint",
    description: "Lint code for a project",
    category: "Code Quality",
    args: [
      {
        name: "project",
        description: "Project name",
        required: true,
      },
      {
        name: "fix",
        description: "Automatically fix issues (true/false)",
        required: false,
      },
    ],
    mockOutput:
      "Linting project...\n\n/app/src/components/Button.tsx\n  12:3  warning  Unexpected console statement  no-console\n\n/app/src/utils/helpers.ts\n  45:5  error    'unused' is defined but never used  no-unused-vars\n\n✖ 2 problems (1 error, 1 warning)\n  1 error and 0 warnings potentially fixable with the `--fix` option.",
  },
  {
    name: "generate-component",
    description: "Generate a new component",
    category: "Code Generation",
    args: [
      {
        name: "name",
        description: "Component name",
        required: true,
      },
      {
        name: "type",
        description: "Component type (functional/class)",
        required: false,
      },
    ],
    mockOutput:
      "Generating component...\nCreated: src/components/MyComponent.tsx\nCreated: src/components/MyComponent.test.tsx\nCreated: src/components/index.ts\nComponent generated successfully!",
  },
]

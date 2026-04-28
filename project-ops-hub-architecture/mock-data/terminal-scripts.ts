export const mockScripts = [
  {
    name: "setup-project.sh",
    description: "Set up a new project with all dependencies",
    category: "Project Setup",
    content: `#!/bin/bash

# Create project directory
mkdir -p my-project
cd my-project

# Initialize Git repository
git init

# Create package.json
npm init -y

# Install dependencies
npm install react react-dom next
npm install -D typescript @types/react @types/node

# Create basic structure
mkdir -p pages api components styles public

# Create basic files
touch pages/index.tsx
touch pages/_app.tsx
touch styles/globals.css
touch .gitignore

echo "Project setup completed successfully!"`,
    mockOutput: "Running setup-project.sh...\n\nCreating project directory...\nInitializing Git repository...\nCreating package.json...\nInstalling dependencies...\nCreating basic structure...\nCreating basic files...\n\nProject setup completed successfully!"
  },
  {
    name: "deploy-staging.sh",
    description: "Deploy the application to the staging environment",
    category: "Deployment",
    content: `#!/bin/bash

# Build the application
echo "Building application..."
npm run build

# Run tests
echo "Running tests..."
npm test

# Deploy to staging
echo "Deploying to staging..."
rsync -avz --delete ./build/ user@staging-server:/var/www/app/

# Restart services
echo "Restarting services..."
ssh user@staging-server "sudo systemctl restart nginx"

echo "Deployment to staging completed successfully!"`,
    mockOutput: "Running deploy-staging.sh...\n\nBuilding application...\nRunning tests...\nDeploying to staging...\nRestarting services...\n\nDeployment to staging completed successfully!"
  },
  {
    name: "backup-database.sh",
    description: "Create a backup of the database",
    category: "Database",
    content: `#!/bin/bash

# Set variables
DB_NAME="myapp_db"
BACKUP_DIR="/backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/$DB_NAME-$TIMESTAMP.sql"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Create database backup
echo "Creating database backup..."
pg_dump -U postgres $DB_NAME > $BACKUP_FILE

# Compress the backup
echo "Compressing backup..."
gzip $BACKUP_FILE

echo "Database backup completed: $BACKUP_FILE.gz"`,
    mockOutput: "Running backup-database.sh...\n\nCreating database backup...\nCompressing backup...\n\nDatabase backup completed: /backups/myapp_db-20230510_120145.sql.gz"
  },
  {
    name: "run-tests.sh",
    description: "Run all tests with coverage report",
    category: "Testing",
    content: `#!/bin/bash

# Set environment to test
export NODE_ENV=test

# Clean up previous coverage reports
echo "Cleaning up previous coverage reports..."
rm -rf coverage

# Run tests with coverage
echo "Running tests with coverage..."
jest --coverage --detectOpenHandles

# Generate HTML report
echo "Generating HTML report..."
npx nyc report --reporter=html

echo "Tests completed. Coverage report available in ./coverage directory."`,
    mockOutput: "Running run-tests.sh...\n\nCleaning up previous coverage reports...\nRunning tests with coverage...\nGenerating HTML report...\n\nTests completed. Coverage report available in ./coverage directory."
  },
  {
    name: "optimize-images.sh",
    description: "Optimize all images in the project",
    category: "Utilities",
    content: `#!/bin/bash

# Check if imagemin is installed
if ! command -v imagemin &> /dev/

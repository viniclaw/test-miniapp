#!/bin/bash

# Vercel Project Setup Script for Monorepo
# Usage: ./setup-vercel-project.sh <project-name> <build-machine-type> [root-directory]
# Example: ./setup-vercel-project.sh myapp-viniapp turbo packages/nextjs

PROJECT_NAME="${1:-myapp}"
BUILD_MACHINE="${2:-turbo}"
ROOT_DIRECTORY="${3:-packages/nextjs}"
TOKEN="${VERCEL_TOKEN}"

if [ -z "$TOKEN" ]; then
  echo "Error: VERCEL_TOKEN environment variable is required"
  exit 1
fi

echo "Creating Vercel project: $PROJECT_NAME"
echo "Build machine: $BUILD_MACHINE"
echo "Root directory: $ROOT_DIRECTORY"

# Create project with rootDirectory configuration for monorepo
RESPONSE=$(curl -s -X POST "https://api.vercel.com/v10/projects" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"$PROJECT_NAME\",
    \"resourceConfig\": {
      \"buildMachineType\": \"$BUILD_MACHINE\"
    },
    \"framework\": \"nextjs\"
  }")

echo "Project created. Response: $RESPONSE"

# Check if the packages/nextjs directory exists
if [ ! -d "$ROOT_DIRECTORY" ]; then
  echo "Warning: Directory $ROOT_DIRECTORY not found. Make sure you're running this from the monorepo root."
  echo "Current directory: $(pwd)"
  echo "Available directories:"
  ls -la
  exit 1
fi

# Navigate to the app directory and link the project
echo "Linking local project from $ROOT_DIRECTORY..."
cd "$ROOT_DIRECTORY"

# Link the project (this will create .vercel folder in the app directory)
vercel link --project "$PROJECT_NAME"

echo ""
echo "Setup complete!"
echo "Your project may be available at: https://$PROJECT_NAME.vercel.app or other url"
echo ""
echo "Next steps:"
echo "1. Navigate to $ROOT_DIRECTORY: cd $ROOT_DIRECTORY"
echo "2. Deploy: vercel deploy --prod"
echo "3. For development: vercel dev"

#!/bin/bash

# Class Timetable - Firebase Setup Verification Script

echo "🔍 Checking Class Timetable Firebase Setup..."
echo ""

# Check if .env file exists
if [ -f .env ]; then
    echo "✅ .env file found"
else
    echo "❌ .env file not found. Run: cp .env.example .env"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v)
echo "✅ Node.js version: $NODE_VERSION"

# Check npm version
NPM_VERSION=$(npm -v)
echo "✅ npm version: $NPM_VERSION"

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo "✅ node_modules directory found"
else
    echo "❌ node_modules not found. Run: npm install"
    exit 1
fi

# Check if Firebase is installed
if npm list firebase > /dev/null 2>&1; then
    echo "✅ Firebase package is installed"
else
    echo "❌ Firebase not installed. Run: npm install firebase"
    exit 1
fi

echo ""
echo "🎉 Setup verification complete!"
echo ""
echo "Next steps:"
echo "1. Start dev server: npm run dev"
echo "2. Navigate to http://localhost:5173"
echo "3. Register a new user with your Firebase project"
echo "4. Check Firebase Console to verify data is being saved"
echo ""
echo "⚠️  Important: Never commit .env file!"

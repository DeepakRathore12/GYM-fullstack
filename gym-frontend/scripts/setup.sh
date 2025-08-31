#!/bin/bash

# GymFlow Setup Script
echo "🏋️ Setting up GymFlow Gym Management System..."

# Check Node.js version
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Copy environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env.local
    echo "⚠️  Please edit .env.local with your configuration before running the app"
fi

# Create necessary directories
mkdir -p public/uploads
mkdir -p logs

echo "✅ Setup complete!"
echo ""
echo "🔧 Next steps:"
echo "1. Edit .env.local with your database and API credentials"
echo "2. Set up your database (PostgreSQL or Neon)"
echo "3. Run 'npm run dev' to start development server"
echo "4. Or run './scripts/deploy.sh' for Docker deployment"
echo ""
echo "📚 Documentation: README.md"
echo "🏋️ Happy coding!"

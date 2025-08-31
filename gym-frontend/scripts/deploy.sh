#!/bin/bash

# GymFlow Deployment Script
echo "🏋️ Starting GymFlow deployment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env.local ]; then
    echo "❌ .env.local file not found. Please copy .env.example to .env.local and configure it."
    exit 1
fi

# Build and start services
echo "🔨 Building Docker images..."
docker-compose build

echo "🚀 Starting services..."
docker-compose up -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run database migrations
echo "📊 Running database migrations..."
docker-compose exec app npm run db:migrate

# Optional: Seed database with sample data
read -p "🌱 Do you want to seed the database with sample data? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    docker-compose exec app npm run db:seed
    echo "✅ Database seeded with sample data"
fi

echo "🎉 GymFlow is now running!"
echo "📱 Access your gym management system at: http://localhost:3000"
echo "📊 Database is running on: localhost:5432"
echo ""
echo "🔧 Useful commands:"
echo "  View logs: docker-compose logs -f"
echo "  Stop services: docker-compose down"
echo "  Restart services: docker-compose restart"
echo ""
echo "🏋️ Happy gym managing!"

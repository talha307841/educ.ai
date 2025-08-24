#!/bin/bash

echo "🚀 Setting up Educ.AI - Learn Smarter, Not Harder"
echo "=================================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "   Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"

# Create environment files if they don't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend environment file..."
    cp backend/env.example backend/.env
    echo "✅ Backend environment file created"
fi

if [ ! -f "frontend/.env.local" ]; then
    echo "📝 Creating frontend environment file..."
    cp frontend/env.example frontend/.env.local
    echo "✅ Frontend environment file created"
fi

echo ""
echo "🔧 Starting services with Docker Compose..."
echo "   This may take a few minutes on first run..."

# Start the services
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."

# Wait for backend to be ready
echo "   Waiting for backend API..."
until curl -s http://localhost:8000/health > /dev/null 2>&1; do
    echo "   Backend not ready yet, waiting..."
    sleep 5
done

echo "✅ Backend API is ready!"

# Wait for frontend to be ready
echo "   Waiting for frontend..."
until curl -s http://localhost:3000 > /dev/null 2>&1; do
    echo "   Frontend not ready yet, waiting..."
    sleep 5
done

echo "✅ Frontend is ready!"

echo ""
echo "🎉 Setup complete! Your Educ.AI app is now running:"
echo ""
echo "   🌐 Frontend: http://localhost:3000"
echo "   🔌 Backend API: http://localhost:8000"
echo "   📚 API Documentation: http://localhost:8000/docs"
echo ""
echo "📱 Open http://localhost:3000 in your browser to start learning!"
echo ""
echo "🛑 To stop the services, run: docker-compose down"
echo "🔄 To restart, run: docker-compose restart"
echo ""
echo "📖 For more information, see the README.md file"

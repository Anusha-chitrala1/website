#!/bin/bash

echo "🚀 Setting up Anuvarnika E-commerce with MongoDB and TypeScript"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Test MongoDB connection
echo "🔍 Testing MongoDB connection..."
node test-mongodb.js

# Seed database
echo "🌱 Seeding database with initial data..."
node seed-database.js

echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Make sure MongoDB is running (local or Atlas)"
echo "2. Update .env with your configuration:"
echo "   - MONGODB_URI=mongodb://localhost:27017/anuvarnika"
echo "   - NEXTAUTH_URL=http://localhost:3000"
echo "   - NEXTAUTH_SECRET=your-secret-key"
echo "3. Run 'npm run dev' to start the development server"
echo "4. Visit http://localhost:3000 to see your application"
echo ""
echo "🎉 Your TypeScript + MongoDB migration is complete!"
echo "📊 Database contains:"
echo "   - 2 Categories (Sarees, Jewellery)"
echo "   - 4 Sample Products"
echo "   - Ready for user registration and authentication"
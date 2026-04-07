#!/bin/bash
set -e

# Setup and test scripts for Wallet DR

echo "🔧 Setting up Wallet DR..."

# Install root dependencies
npm install

# Install contracts 
echo "📦 Installing contracts dependencies..."
cd packages/contracts
npm install
npm run compile
echo "✅ Contracts compiled successfully"

# Run tests
echo "🧪 Running contract tests..."
npm run test
echo "✅ Contract tests passed"

# Install frontend
cd ../frontend
echo "📦 Installing frontend dependencies..."
npm install

# Build frontend
echo "📦 Building frontend..."
npm run build
echo "✅ Frontend build successful"

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. cd packages/contracts && npm run node  (in one terminal)"
echo "2. npm run deploy:local  (in another terminal)"
echo "3. Copy deployed address to packages/frontend/.env (VITE_CONTRACT_ADDRESS)"
echo "4. cd packages/frontend && npm run dev"
echo ""

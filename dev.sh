#!/bin/bash

# Quick dev server starter

echo "Starting dev environment for Wallet DR..."
echo ""
echo "Prerequisites: Deploy the contract first with:"
echo "  cd packages/contracts && npm run node"
echo "  npm run deploy:local (in a new terminal)"
echo ""
echo "Starting frontend..."
cd packages/frontend
npm run dev

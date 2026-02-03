#!/bin/bash
# Deploy script for Apex Dashboard on Ubuntu/Debian server

set -e

echo "🚀 Deploying Apex Dashboard..."

# Update system
echo "📦 Updating system packages..."
sudo apt-get update
sudo apt-get upgrade -y

# Install Node.js 20.x
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 and serve
echo "📦 Installing PM2 and serve..."
sudo npm install -g pm2 serve

# Clone or update repository
echo "📦 Setting up application..."
if [ -d "apex-dashboard" ]; then
    cd apex-dashboard
    git pull origin main
else
    git clone https://github.com/ConfusedM/apex-dashboard.git
    cd apex-dashboard
fi

# Install dependencies and build
echo "📦 Installing dependencies..."
npm install

echo "🔨 Building application..."
npm run build

# Start with PM2
echo "🚀 Starting application with PM2..."
pm2 delete apex-dashboard 2>/dev/null || true
pm2 start serve --name "apex-dashboard" -- -s dist -l 3000

# Save PM2 config
pm2 save
pm2 startup systemd

echo ""
echo "✅ Deployment complete!"
echo "🌐 Dashboard should be accessible at: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):3000"
echo ""
echo "To check status: pm2 status"
echo "To view logs: pm2 logs apex-dashboard"

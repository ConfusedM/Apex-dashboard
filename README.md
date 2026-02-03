# Apex Dashboard

A personal dashboard for tracking GuildHall metrics and personal habits. Built with React + Vite + TypeScript.

![Dashboard Preview](https://via.placeholder.com/800x400/0f0f23/ffffff?text=Apex+Dashboard)

## Features

### 📊 GuildHall Metrics
- Community member count with animated counters
- Revenue tracking with progress indicators
- Sessions hosted, events run, ratings, and goal progress

### 🔥 Habit Tracker
- Daily habit checklist with streak counters
- Smoke-free streak tracker
- Weight progress with visual progress bars
- Energy level visualization (1-10 scale)
- Weekly completion overview

## Tech Stack
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS3** - Styling with animations
- **PM2** - Process management

## Mobile-First Design
The dashboard is fully responsive and optimized for mobile devices.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Option 1: AWS Lightsail (Recommended)

1. **Create Lightsail Instance**:
   ```powershell
   # Run from PowerShell
   .\deploy-aws.ps1
   ```
   Or manually at: https://lightsail.aws.amazon.com/ls/webapp/create/instance
   - Instance name: `apex-dashboard`
   - Region: `ap-southeast-1`
   - Platform: Ubuntu 22.04 LTS
   - Plan: Nano ($3.50/month)

2. **Connect to instance via SSH**:
   ```bash
   ssh ubuntu@<instance-ip>
   ```

3. **Run deploy script**:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/ConfusedM/apex-dashboard/main/deploy.sh | bash
   ```

### Option 2: Any VPS/Server

1. Install Node.js 20+ on your server
2. Clone this repository
3. Run `npm install && npm run build`
4. Serve the `dist` folder using any static file server:
   ```bash
   npx serve -s dist -l 3000
   ```
   Or use PM2 for production:
   ```bash
   npm install -g pm2
   pm2 start serve --name "apex-dashboard" -- -s dist -l 3000
   ```

### Option 3: Static Hosting

The `dist` folder contains static files ready for deployment to:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Any static web host

## Environment Variables

No environment variables required for basic deployment.

## Customization

Edit the data in `src/App.tsx` to customize:
- GuildHall metrics (members, revenue, etc.)
- Habits list
- Weight goals
- Energy levels

## Project Structure

```
apex-dashboard/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # App header
│   │   ├── GuildHallMetrics.tsx # GuildHall dashboard
│   │   ├── HabitTracker.tsx    # Habit tracking
│   │   └── *.css               # Component styles
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # Global styles
│   └── main.tsx                # Entry point
├── dist/                       # Build output
├── deploy.sh                   # Server deployment script
├── deploy-aws.ps1              # AWS Lightsail helper
└── README.md
```

## License

MIT © Gerry

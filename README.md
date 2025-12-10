# 🌳 WildGuard - Wildlife Monitoring Dashboard

AI-powered wildlife monitoring and anti-poaching system using audio-visual detection for real-time forest threat monitoring.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** or **pnpm**

### Installation & Running

1. **Navigate to the project directory:**
   ```bash
   cd wild-watch-dashboard-main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```
   or
   ```bash
   pnpm install
   ```

3. **Start the development servers:**
   
   **Option A: Run both frontend and backend together (Recommended):**
   ```bash
   npm run dev:all
   ```
   
   **Option B: Run separately:**
   
   Terminal 1 (Backend):
   ```bash
   npm run dev:backend
   ```
   
   Terminal 2 (Frontend):
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Frontend: `http://localhost:8080`
   - Backend API: `http://localhost:3001`
   
   The terminal will show you the exact URLs once the servers start.

## 📋 Available Scripts

- `npm run dev` - Start the frontend development server (port 8080)
- `npm run dev:backend` - Start the IMAP backend server (port 3001)
- `npm run dev:all` - Start both frontend and backend together
- `npm run build` - Build the project for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🛠️ Technologies Used

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **React Router** - Client-side routing
- **Framer Motion** - Animation library
- **Leaflet** - Interactive maps
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **TanStack Query** - Data fetching and caching

## 📁 Project Structure

```
wild-watch-dashboard-main/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── dashboard/     # Dashboard-specific components
│   │   ├── layout/        # Layout components (Sidebar, MainLayout)
│   │   └── ui/            # shadcn/ui components
│   ├── pages/             # Page components
│   ├── data/              # Mock data
│   ├── types/             # TypeScript type definitions
│   ├── lib/               # Utility functions
│   ├── hooks/             # Custom React hooks
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎯 Features

- **Real-time Dashboard** - Monitor wildlife events in real-time
- **Interactive Map** - View alert locations on an interactive map
- **Alert Management** - View, filter, and manage wildlife alerts
- **IMAP Email Integration** - Connect to IMAP servers to fetch alert emails automatically
- **Email Parsing** - Automatically parse emails and extract event data
- **Backend API** - Full-featured Node.js/Express backend for IMAP operations
- **Responsive Design** - Works on desktop and mobile devices
- **Dark Mode Ready** - Theme support for dark mode

## 🔧 Configuration

### Port Configuration

The development server runs on port **8080** by default. You can change this in `vite.config.ts`:

```typescript
server: {
  host: "::",
  port: 8080,  // Change this to your preferred port
}
```

### Environment Variables

Currently, the project uses mock data. To connect to a real backend, you would need to:

1. Create a `.env` file in the root directory
2. Add your API endpoints and configuration

## 🐛 Troubleshooting

### Port Already in Use

If port 8080 is already in use, you can:
- Change the port in `vite.config.ts`
- Or kill the process using port 8080

### Dependencies Installation Issues

If you encounter issues installing dependencies:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Build Issues

If you encounter build errors:

```bash
# Check for TypeScript errors
npm run lint

# Clear build cache
rm -rf dist
```

## 📝 Notes

- **IMAP Backend**: The backend server must be running for IMAP functionality. Use `npm run dev:all` to start both frontend and backend.
- **IMAP Settings**: Stored in **localStorage** (browser storage)
- **Email Format**: Emails must have subject containing "ALERT: <eventType>" to be processed. See `src/lib/EMAIL_FORMAT.md` for details.
- **Map**: Uses **Leaflet** with OpenStreetMap tiles
- **Images**: Loaded from **Unsplash** (external URLs)

## 🔌 IMAP Backend

The project includes a fully functional IMAP backend server. See `README_BACKEND.md` for detailed backend documentation.

**Quick Start:**
1. Start backend: `npm run dev:backend`
2. Configure IMAP settings in the Settings page
3. Test connection using the "Test Connection" button
4. Dashboard will automatically poll for new emails every 30 seconds

## 🤝 Contributing

This is a research project by B.M.S. College of Engineering, Department of Computer Science & Engineering.

## 📄 License

This project is for educational and research purposes.

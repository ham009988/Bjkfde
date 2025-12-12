# Mod Manager Desktop Application

A modern desktop application for managing mod generation and deployment. Users can submit mod requests, track the status of generation and building processes, and download completed mods.

## Features

- **Mod Request Form**: Submit detailed descriptions for new mod requests with validation
- **Queued & Generated Mods List**: View mods organized by status (queued, generating, building, downloading, completed, failed)
- **Mod Detail View**: Inspect detailed information about a mod including progress, build information, and metadata
- **Progress Indicators**: Visual progress tracking for generating, building, and downloading mods
- **Download Capability**: Download completed mods with a single click
- **Responsive Design**: Works seamlessly on desktop with responsive layouts
- **Modular Components**: Well-structured, reusable UI components ready for real API integration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server with both React and Electron:

```bash
npm run dev
```

This will:
- Start the React development server on http://localhost:3000
- Launch the Electron app once the React server is ready

### Building

Build the application for production:

```bash
npm run build
```

### Individual Commands

- `npm run react-start` - Start React development server only
- `npm run electron-dev` - Start Electron in development mode
- `npm run react-build` - Build React for production
- `npm run electron-build` - Build Electron app for distribution

## Project Structure

```
├── public/
│   ├── index.html          # Main HTML file
│   └── electron.js         # Electron main process
├── src/
│   ├── components/         # React components
│   │   ├── ModRequestForm.tsx
│   │   ├── ModsList.tsx
│   │   ├── ModCard.tsx
│   │   ├── ModDetail.tsx
│   │   └── ProgressIndicator.tsx
│   ├── services/
│   │   └── backendBridge.ts    # Backend API integration
│   ├── styles/             # CSS stylesheets
│   ├── utils/
│   │   └── validation.ts   # Validation and utility functions
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── App.tsx             # Main app component
│   └── index.tsx           # React entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Component Overview

### ModRequestForm
Allows users to submit new mod requests with detailed descriptions. Includes:
- Character count tracking
- Real-time validation
- Error messages
- Tips sidebar

### ModsList
Displays mods grouped by status:
- Queued
- Generating
- Building
- Downloading
- Completed
- Failed

### ModCard
Compact card view of a mod showing:
- Mod name and ID
- Status badge
- Description preview
- Progress bar (if in progress)
- Error message (if failed)

### ModDetail
Full detailed view of a mod including:
- Complete description
- Progress tracking
- Build information
- Download button
- Status information sidebar

### ProgressIndicator
Animated progress bar component for tracking long-running operations.

## Backend Integration

The `backendBridge.ts` service provides placeholder methods for:
- `getPlaceholderMods()` - Returns mock data for development
- `submitModRequest()` - Submit new mod requests
- `getModStatus()` - Get mod status updates
- `downloadMod()` - Trigger mod downloads

These methods are designed to be easily replaced with real API calls.

## UI/UX Features

- **Color-coded status badges** for quick status identification
- **Animated progress bars** with shimmer effect
- **Responsive grid layouts** that adapt to different screen sizes
- **Sticky sidebars** for persistent action panels
- **Smooth transitions** and hover effects
- **Dark/light theme ready** CSS variables

## Type Safety

The application uses TypeScript throughout with proper type definitions:
- `Mod` - Main mod object type
- `ModStatus` - Enum for mod status states
- `ValidationError` - Error handling type

## Styling

All styles are modular and use CSS custom properties (variables) for:
- Colors (primary, secondary, success, error, warning, info)
- Spacing
- Typography
- Shadows
- Border radius
- Transitions

This makes it easy to customize the theme across the entire application.

## Future Enhancements

- Real backend API integration
- WebSocket support for real-time status updates
- Download progress tracking
- Mod history and statistics
- Advanced filtering and search
- User authentication
- Settings and preferences panel
- Automatic update checking

# Electron App - AI Generation & Build Orchestration Platform

A desktop application built with Electron, Node.js, and TypeScript featuring AI-powered generation and build orchestration capabilities.

## 📁 Project Structure

This is a monorepo organized using npm workspaces:

```
electron-app-monorepo/
├── packages/
│   ├── main/               # Electron main process
│   │   ├── src/
│   │   │   ├── index.ts           # Application entry point
│   │   │   └── ipc-handlers.ts    # IPC communication handlers
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── renderer/           # Electron renderer (UI)
│   │   ├── src/
│   │   │   ├── index.html         # Main HTML file
│   │   │   ├── preload.ts         # Preload script (context bridge)
│   │   │   └── renderer.ts        # Renderer process logic
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── backend/            # Backend services
│   │   ├── src/
│   │   │   ├── index.ts           # Backend exports
│   │   │   ├── server.ts          # Express server
│   │   │   ├── config.ts          # Configuration management
│   │   │   └── services/
│   │   │       ├── generation-service.ts   # AI generation service
│   │   │       └── build-service.ts        # Build orchestration service
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── shared/             # Shared types and utilities
│       ├── src/
│       │   ├── index.ts
│       │   └── types.ts           # Shared TypeScript types
│       ├── package.json
│       └── tsconfig.json
│
├── package.json            # Root package with workspace configuration
├── tsconfig.json           # TypeScript project references
├── tsconfig.base.json      # Base TypeScript configuration
├── .eslintrc.json          # ESLint configuration
├── .gitignore              # Git ignore rules
├── .env.example            # Environment variables template
└── README.md               # This file
```

## 🏗️ Architecture

### Main Process (`packages/main`)
- Entry point for the Electron application
- Manages application lifecycle
- Creates and controls browser windows
- Handles IPC communication between renderer and backend
- Starts the backend server

### Renderer Process (`packages/renderer`)
- Frontend UI built with HTML, CSS, and TypeScript
- Runs in a sandboxed browser context
- Communicates with main process via IPC (context bridge)
- Displays system information and provides UI for triggering generation/build jobs

### Backend Services (`packages/backend`)
- Express-based HTTP server
- AI generation service (placeholder for OpenAI/Anthropic integration)
- Build orchestration service
- Configuration and environment variable management

### Shared Package (`packages/shared`)
- Common TypeScript types and interfaces
- IPC channel definitions
- Shared utilities used across packages

## 🔧 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

This will install dependencies for all workspace packages.

### 2. Configure Environment Variables

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
OPENAI_API_KEY=your_actual_api_key_here
ANTHROPIC_API_KEY=your_actual_api_key_here
NODE_ENV=development
```

**Important**: Never commit `.env` to version control. The `.gitignore` file is configured to exclude it.

### 3. Build the Project

```bash
npm run build
```

This compiles all TypeScript packages.

### 4. Run in Development Mode

```bash
npm run dev
```

This will:
- Build all packages
- Start the backend server on `http://localhost:3000`
- Launch the Electron application with DevTools open

## 📜 Available Scripts

### Root Level Scripts

- `npm run dev` - Run the application in development mode
- `npm run build` - Build all packages
- `npm run start` - Start the built application
- `npm run package` - Create a distributable package
- `npm run lint` - Lint all TypeScript files
- `npm run lint:fix` - Fix linting issues automatically
- `npm run type-check` - Run TypeScript type checking
- `npm run clean` - Clean build artifacts from all packages

### Package-Specific Scripts

Each package has its own scripts. To run them:

```bash
# Build a specific package
npm run build --workspace=packages/main

# Clean a specific package
npm run clean --workspace=packages/backend
```

## 🔐 Secrets Management

### Environment Variables

Secrets like API keys should be stored in the `.env` file in the project root:

1. **Never commit** `.env` to version control
2. Use `.env.example` as a template for required variables
3. The backend package loads these variables using `dotenv`
4. Variables are validated on server startup

### Production Deployment

For production deployments:

1. Set environment variables through your hosting platform's dashboard
2. Use secret management services (AWS Secrets Manager, Azure Key Vault, etc.)
3. Never hardcode secrets in the source code
4. Consider using encrypted environment files for distributed builds

### Available Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for AI generation | Optional* |
| `ANTHROPIC_API_KEY` | Anthropic API key for AI generation | Optional* |
| `NODE_ENV` | Environment mode (`development`/`production`) | No |
| `BACKEND_PORT` | Backend server port (default: 3000) | No |
| `BACKEND_HOST` | Backend server host (default: localhost) | No |
| `LOG_LEVEL` | Logging level (default: info) | No |
| `ENABLE_AI_GENERATION` | Enable AI generation features | No |
| `ENABLE_BUILD_ORCHESTRATION` | Enable build orchestration | No |

\* At least one AI API key is required if `ENABLE_AI_GENERATION=true`

## 🌉 IPC Bridge Architecture

The application uses Electron's IPC (Inter-Process Communication) to safely communicate between the renderer and main processes:

### Flow Diagram

```
Renderer Process (UI)
       ↓
Context Bridge (preload.ts)
       ↓
IPC Main (main/ipc-handlers.ts)
       ↓
HTTP Request → Backend Server (Express)
       ↓
Service Layer (Generation/Build Services)
```

### Exposed APIs

The preload script exposes the following APIs to the renderer:

```typescript
window.electronAPI = {
  platform: string;
  versions: { node, chrome, electron };
  generation: {
    request(data: GenerationRequest): Promise<GenerationResponse>
  };
  build: {
    request(data: BuildRequest): Promise<BuildResponse>
    onStatusUpdate(callback: (status: string) => void): void
  };
}
```

### Security

- **Context Isolation**: Enabled to prevent code injection
- **Node Integration**: Disabled in renderer for security
- **Preload Script**: Acts as a secure bridge with whitelisted APIs
- **Content Security Policy**: Configured in the HTML file

## 📦 Building Distributable Packages

### Development Build

```bash
npm run build
npm run start
```

### Production Package

```bash
npm run package
```

This will create platform-specific distributables in the `release/` directory:

- **macOS**: `.dmg` file
- **Windows**: `.exe` installer (NSIS)
- **Linux**: `.AppImage`

### Customizing Build

Edit `packages/main/package.json` to customize the `build` section for electron-builder:

```json
{
  "build": {
    "appId": "com.yourcompany.yourapp",
    "productName": "Your App Name",
    "directories": {
      "output": "../../release"
    }
  }
}
```

## 🧪 Testing the Application

Once the application is running:

1. **System Information**: View platform details and versions
2. **AI Generation**: Click generation buttons to test the AI service
3. **Build Orchestration**: Click build buttons to test build jobs
4. **Console**: Open DevTools (in dev mode) to see logs

### API Endpoints

The backend server exposes:

- `GET /health` - Health check
- `POST /api/generate` - Trigger AI generation
- `POST /api/build` - Start a build job
- `GET /api/build/:buildId` - Check build status

## 🛠️ Development Tips

### Hot Reload

Currently, changes require a rebuild:

```bash
npm run dev
```

For faster iteration, consider adding:
- `electron-reload` for automatic restarts
- `webpack-dev-server` for hot module replacement

### Debugging

- Main Process: Use `console.log()` or attach Node debugger
- Renderer Process: Use Chrome DevTools (opened automatically in dev mode)
- Backend: Use `console.log()` or Node debugging

### TypeScript Project References

This project uses TypeScript project references for faster builds:

```bash
# Build with watch mode for development
tsc --build --watch
```

## 📝 Adding New Features

### Adding a New Service

1. Create service in `packages/backend/src/services/`
2. Export from `packages/backend/src/index.ts`
3. Add API endpoint in `packages/backend/src/server.ts`
4. Add IPC handler in `packages/main/src/ipc-handlers.ts`
5. Add types to `packages/shared/src/types.ts`
6. Update renderer to use the new service

### Adding Dependencies

```bash
# Add to a specific package
npm install <package> --workspace=packages/main

# Add dev dependency to root
npm install -D <package>
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is in use, change it in `.env`:

```env
BACKEND_PORT=3001
```

### Build Failures

1. Clean all build artifacts: `npm run clean`
2. Remove node_modules: `rm -rf node_modules packages/*/node_modules`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### Electron Won't Start

- Ensure all packages are built: `npm run build`
- Check that renderer HTML exists: `packages/renderer/dist/index.html`
- Check console for errors

## 📄 License

Private - All rights reserved

## 🤝 Contributing

This is an internal project. Please follow the established patterns and conventions when making changes.

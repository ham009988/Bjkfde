# Architecture Documentation

## Overview

This Electron application follows a monorepo architecture with clear separation of concerns between the main process, renderer (UI), backend services, and shared utilities.

## Technology Stack

- **Electron**: Desktop application framework
- **Node.js**: Runtime environment (>=18.0.0)
- **TypeScript**: Type-safe JavaScript (v5.3.3)
- **Express**: Backend HTTP server
- **npm workspaces**: Monorepo management

## Package Structure

### 1. `@electron-app/shared`

**Purpose**: Common types, interfaces, and utilities shared across all packages.

**Key Files**:
- `types.ts`: TypeScript interfaces for requests, responses, and IPC channels

**Dependencies**: None (pure TypeScript)

**Exports**:
- `GenerationRequest`, `GenerationResponse`
- `BuildRequest`, `BuildResponse`, `BuildStatus`
- `IPC_CHANNELS`: Constant object with IPC channel names

### 2. `@electron-app/backend`

**Purpose**: Backend services for AI generation and build orchestration.

**Key Components**:
- `BackendServer`: Express HTTP server
- `GenerationService`: Handles AI code generation requests
- `BuildService`: Manages build jobs and status tracking
- `config.ts`: Environment variable management and validation

**Dependencies**:
- `@electron-app/shared`: Type definitions
- `express`: Web server framework
- `dotenv`: Environment variable loading

**API Endpoints**:
- `GET /health`: Health check
- `POST /api/generate`: AI generation endpoint
- `POST /api/build`: Start build job
- `GET /api/build/:buildId`: Get build status

**Port**: Default 3000 (configurable via `BACKEND_PORT`)

### 3. `@electron-app/renderer`

**Purpose**: User interface (renderer process) for the Electron application.

**Key Files**:
- `index.html`: Main UI with styled components
- `preload.ts`: Context bridge for secure IPC communication
- `renderer.ts`: Client-side JavaScript for UI interactions

**Security Features**:
- Context isolation enabled
- Node integration disabled
- Content Security Policy configured
- Sandboxed environment

**Exposed API** (via context bridge):
```typescript
window.electronAPI = {
  platform: string;
  versions: { node, chrome, electron };
  generation: {
    request(data: GenerationRequest): Promise<GenerationResponse>
  };
  build: {
    request(data: BuildRequest): Promise<BuildResponse>
    onStatusUpdate(callback): void
  };
}
```

### 4. `@electron-app/main`

**Purpose**: Electron main process - application entry point and orchestrator.

**Key Components**:
- `index.ts`: Main application lifecycle management
- `ipc-handlers.ts`: IPC handlers that bridge renderer and backend

**Responsibilities**:
- Create and manage browser windows
- Start/stop backend server
- Register IPC handlers
- Handle application lifecycle events

**Dependencies**:
- `electron`: Desktop framework
- `@electron-app/backend`: Backend services
- `@electron-app/shared`: Type definitions
- `electron-is-dev`: Development mode detection

## Communication Flow

### 1. AI Generation Flow

```
User clicks "Generate Component" button
         ↓
renderer.ts: handleGeneration()
         ↓
Context Bridge: window.electronAPI.generation.request()
         ↓
preload.ts: ipcRenderer.invoke(IPC_CHANNELS.GENERATION_REQUEST)
         ↓
ipc-handlers.ts: ipcMain.handle()
         ↓
HTTP fetch → http://localhost:3000/api/generate
         ↓
server.ts: POST /api/generate endpoint
         ↓
GenerationService.generate()
         ↓
Response flows back through the same chain
```

### 2. Build Orchestration Flow

```
User clicks "Build (Production)" button
         ↓
renderer.ts: handleBuild()
         ↓
Context Bridge: window.electronAPI.build.request()
         ↓
preload.ts: ipcRenderer.invoke(IPC_CHANNELS.BUILD_REQUEST)
         ↓
ipc-handlers.ts: ipcMain.handle()
         ↓
HTTP fetch → http://localhost:3000/api/build
         ↓
server.ts: POST /api/build endpoint
         ↓
BuildService.startBuild()
         ↓
Response + periodic status updates
```

## Security Model

### Renderer Process Security

1. **Context Isolation**: Enabled - prevents renderer from accessing Node.js/Electron internals
2. **Node Integration**: Disabled - renderer cannot use `require()` or Node.js APIs
3. **Sandbox**: Enabled - additional OS-level security
4. **Preload Script**: Controlled API exposure via `contextBridge`

### IPC Security

- Only whitelisted channels defined in `IPC_CHANNELS` are accessible
- All IPC communication goes through validated handlers
- Request/response types are strongly typed

### Backend Security

- Runs in main process (trusted context)
- HTTP server only binds to localhost
- No external network exposure in default configuration

## Build System

### TypeScript Project References

The project uses TypeScript's project references feature for:
- Faster incremental builds
- Better IDE support
- Explicit package dependencies

Build order (managed by `tsc --build`):
1. `shared` (no dependencies)
2. `backend` (depends on shared)
3. `renderer` (depends on shared)
4. `main` (depends on shared, backend)

### Build Commands

- `npm run build`: Build all packages using TypeScript project references
- `npm run clean`: Clean all build artifacts
- `npm run dev`: Build and run in development mode
- `npm run package`: Create distributable packages

## Environment Configuration

### Variables

All environment variables are loaded from `.env` file (not committed):

| Variable | Purpose | Default |
|----------|---------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `BACKEND_PORT` | Backend HTTP port | `3000` |
| `BACKEND_HOST` | Backend bind address | `localhost` |
| `LOG_LEVEL` | Logging verbosity | `info` |
| `OPENAI_API_KEY` | OpenAI API key | - |
| `ANTHROPIC_API_KEY` | Anthropic API key | - |
| `ENABLE_AI_GENERATION` | Enable AI features | `true` |
| `ENABLE_BUILD_ORCHESTRATION` | Enable build features | `true` |

### Configuration Validation

The backend validates configuration on startup and logs warnings for missing required values.

## Development Workflow

### Initial Setup

```bash
npm install          # Install all dependencies
npm run build        # Build all packages
npm run dev          # Run in development mode
```

### Making Changes

1. **Shared types**: Edit `packages/shared/src/types.ts`
2. **Backend logic**: Edit files in `packages/backend/src/`
3. **UI changes**: Edit files in `packages/renderer/src/`
4. **Main process**: Edit files in `packages/main/src/`

After changes:
```bash
npm run build        # Rebuild affected packages
npm run dev          # Test changes
```

### Adding Dependencies

```bash
# Add to specific package
npm install <package> --workspace=packages/backend

# Add dev dependency to root
npm install -D <package>
```

## Production Deployment

### Creating Distributable

```bash
npm run build        # Build all packages
npm run package      # Create platform-specific package
```

Output location: `release/` directory

### Platform-Specific Builds

- **macOS**: `.dmg` installer
- **Windows**: `.exe` NSIS installer
- **Linux**: `.AppImage`

### Environment for Production

Set environment variables through:
1. System environment variables
2. `.env` file (if shipping with app)
3. Secret management service

**Never** include API keys in the packaged application.

## Testing Strategy

### Manual Testing

1. Run application: `npm run dev`
2. Verify system information displays correctly
3. Test generation buttons - check console for requests
4. Test build buttons - verify build ID and status
5. Open DevTools - check for errors

### API Testing

```bash
# Health check
curl http://localhost:3000/health

# Test generation
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"type":"component","description":"test"}'

# Test build
curl -X POST http://localhost:3000/api/build \
  -H "Content-Type: application/json" \
  -d '{"target":"development"}'
```

## Future Enhancements

### Recommended Additions

1. **Hot Reload**: Add `electron-reload` for faster development
2. **State Management**: Add Redux/MobX for complex UI state
3. **Testing**: Add Jest for unit tests, Playwright for E2E
4. **Logging**: Add Winston for structured logging
5. **Error Tracking**: Add Sentry or similar for production errors
6. **Auto-Update**: Add electron-updater for automatic updates
7. **Database**: Add SQLite for local data persistence

### AI Integration

To integrate real AI services:

1. Set `OPENAI_API_KEY` in `.env`
2. Update `GenerationService` to call OpenAI API
3. Add proper error handling and rate limiting
4. Consider adding streaming responses for real-time feedback

### Build Orchestration

To implement real build orchestration:

1. Integrate with actual build tools (webpack, vite, etc.)
2. Add file system monitoring
3. Implement build caching
4. Add build queue management
5. Support parallel builds

## Troubleshooting

### Common Issues

1. **Port 3000 in use**: Change `BACKEND_PORT` in `.env`
2. **Build fails**: Run `npm run clean` then `npm run build`
3. **App won't start**: Check that all packages built successfully
4. **Blank window**: Check DevTools console for errors

### Debug Mode

- Development mode automatically opens DevTools
- Check main process logs in terminal
- Check renderer logs in DevTools console
- Check backend logs in terminal (Express server logs)

## Code Conventions

### TypeScript

- Use strict mode
- Prefer interfaces over types for object shapes
- Use const assertions for constant objects
- Avoid `any` - use `unknown` for truly dynamic types

### Naming

- PascalCase for classes and interfaces
- camelCase for functions and variables
- UPPER_SNAKE_CASE for constants
- kebab-case for file names

### File Organization

- One component/service per file
- Index files for barrel exports
- Keep files small and focused
- Group related functionality in directories

## Maintenance

### Dependency Updates

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update Electron
npm install electron@latest --workspace=packages/main
```

### Security

- Regularly update dependencies
- Run `npm audit` to check for vulnerabilities
- Keep Electron updated for security patches
- Review and update CSP headers

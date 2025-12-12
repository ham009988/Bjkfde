# Quick Start Guide

This guide will help you get the Electron application up and running in minutes.

## Prerequisites

Make sure you have installed:
- Node.js >= 18.0.0
- npm >= 9.0.0

Check your versions:
```bash
node --version
npm --version
```

## Setup (First Time)

### 1. Install Dependencies

From the project root:
```bash
npm install
```

This installs dependencies for all workspace packages.

### 2. Configure Environment (Optional)

For basic testing, you can skip this step. For AI features, configure your API keys:

```bash
cp .env.example .env
# Edit .env and add your API keys
```

### 3. Build the Project

```bash
npm run build
```

This compiles all TypeScript packages in the correct order.

## Running the Application

### Development Mode

```bash
npm run dev
```

This will:
1. Build all packages (if needed)
2. Start the backend server on http://localhost:3000
3. Launch the Electron desktop application
4. Open Chrome DevTools automatically

### Production Mode

```bash
npm run start
```

This runs the already-built application without DevTools.

## Testing the Application

Once the app is running, you should see:

1. **Window Title**: "Electron App - AI Generation & Build Orchestration"
2. **System Information**: Platform, Node version, Electron version
3. **AI Generation Section**: Buttons to test generation features
4. **Build Orchestration Section**: Buttons to test build features

### Try These Actions

1. Click **"Generate Component"** - Tests the AI generation service
2. Click **"Build (Development)"** - Tests the build orchestration service
3. Open **DevTools** (automatically open in dev mode) - Check console logs
4. Check **terminal** - View backend server logs

## Verifying Everything Works

### Check 1: Application Starts
✅ Electron window opens with styled UI
✅ No errors in terminal

### Check 2: Backend Server
Terminal should show:
```
Backend server running at http://localhost:3000
IPC handlers registered
```

### Check 3: System Info Displays
UI should show:
- Platform (darwin/win32/linux)
- Node version
- Electron version

### Check 4: Generation Test
Click "Generate Component":
- Status updates in the generation section
- Console shows request/response
- Terminal shows backend logs

### Check 5: Build Test
Click "Build (Development)":
- Status updates in the build section
- Build ID returned
- Console shows request/response

## Common Issues

### Port 3000 Already in Use

Change the port in `.env`:
```env
BACKEND_PORT=3001
```

### Application Won't Start

1. Make sure everything is built:
   ```bash
   npm run build
   ```

2. Check for errors in terminal

3. If issues persist:
   ```bash
   npm run clean
   npm install
   npm run build
   npm run dev
   ```

### Blank or White Window

1. Open DevTools (Cmd+Option+I on Mac, Ctrl+Shift+I on Windows)
2. Check Console tab for JavaScript errors
3. Verify `packages/renderer/dist/index.html` exists

### Build Errors

Clean and rebuild:
```bash
npm run clean
npm run build
```

If TypeScript errors:
```bash
# Check types without building
npm run type-check
```

## Development Workflow

### Making Code Changes

1. **Edit TypeScript files** in `packages/*/src/`
2. **Rebuild**: `npm run build`
3. **Restart**: `npm run dev`

### Hot Tips

- Keep terminal visible to see backend logs
- Use DevTools Console for frontend debugging
- Check both terminal and DevTools when debugging

### File Locations

- **Frontend (UI)**: `packages/renderer/src/`
- **Backend (Services)**: `packages/backend/src/`
- **Main Process**: `packages/main/src/`
- **Shared Types**: `packages/shared/src/`

## Next Steps

### Learn More

- Read `README.md` for comprehensive documentation
- Read `ARCHITECTURE.md` for detailed architecture info
- Check `.env.example` for all configuration options

### Add Features

1. **New Service**: Add to `packages/backend/src/services/`
2. **New UI Component**: Edit `packages/renderer/src/`
3. **New Types**: Add to `packages/shared/src/types.ts`
4. **New IPC Channel**: Define in shared, implement in main

### Creating Distributable

When ready to package the app:
```bash
npm run package
```

Outputs will be in `release/` directory.

## Getting Help

### Check Logs

1. **Main Process**: Terminal where you ran `npm run dev`
2. **Renderer Process**: DevTools Console
3. **Backend**: Terminal (Express logs)

### Debug Mode

Development mode includes:
- DevTools automatically opened
- Detailed logging
- No code minification

### Useful Commands

```bash
# Full rebuild
npm run clean && npm run build

# Type checking only
npm run type-check

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Check for outdated packages
npm outdated
```

## Success Criteria

You've successfully set up the app when:

✅ Application builds without errors
✅ Electron window opens with UI
✅ System information displays correctly
✅ Generation buttons trigger requests
✅ Build buttons trigger requests
✅ DevTools shows no errors
✅ Backend logs appear in terminal

**Congratulations!** You're ready to develop. 🎉

## What's Included

This bootstrap includes:

- ✅ Electron desktop shell
- ✅ TypeScript configuration
- ✅ Monorepo structure with 4 packages
- ✅ IPC communication bridge
- ✅ Backend HTTP server
- ✅ Styled UI with system info
- ✅ Mock AI generation service
- ✅ Mock build orchestration service
- ✅ Environment variable management
- ✅ ESLint configuration
- ✅ Build and package scripts
- ✅ Development and production modes
- ✅ Security best practices (context isolation, CSP)
- ✅ Comprehensive documentation

## Resources

- [Electron Documentation](https://www.electronjs.org/docs/latest/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [npm Workspaces](https://docs.npmjs.com/cli/v7/using-npm/workspaces)

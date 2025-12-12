import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import isDev from 'electron-is-dev';
import { BackendServer } from '@electron-app/backend';
import { setupIpcHandlers } from './ipc-handlers';

let mainWindow: BrowserWindow | null = null;
let backendServer: BackendServer | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../../renderer/dist/preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
    },
    backgroundColor: '#667eea',
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  const rendererPath = path.join(__dirname, '../../renderer/dist/index.html');
  mainWindow.loadFile(rendererPath);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

async function initializeApp() {
  backendServer = new BackendServer();
  backendServer.start();
  
  setupIpcHandlers(backendServer);
  
  createWindow();
}

app.whenReady().then(initializeApp);

app.on('window-all-closed', () => {
  if (backendServer) {
    backendServer.stop();
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

process.on('SIGINT', () => {
  if (backendServer) {
    backendServer.stop();
  }
  app.quit();
});

process.on('SIGTERM', () => {
  if (backendServer) {
    backendServer.stop();
  }
  app.quit();
});

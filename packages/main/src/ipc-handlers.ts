import { ipcMain } from 'electron';
import { IPC_CHANNELS, GenerationRequest, BuildRequest } from '@electron-app/shared';
import { BackendServer } from '@electron-app/backend';

export function setupIpcHandlers(_backendServer: BackendServer) {
  ipcMain.handle(IPC_CHANNELS.GENERATION_REQUEST, async (_event, request: GenerationRequest) => {
    try {
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      return await response.json();
    } catch (error) {
      console.error('Generation request failed:', error);
      return { success: false, error: String(error) };
    }
  });

  ipcMain.handle(IPC_CHANNELS.BUILD_REQUEST, async (_event, request: BuildRequest) => {
    try {
      const response = await fetch('http://localhost:3000/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      return await response.json();
    } catch (error) {
      console.error('Build request failed:', error);
      return { success: false, error: String(error) };
    }
  });

  console.log('IPC handlers registered');
}

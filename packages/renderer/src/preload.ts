import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS, GenerationRequest, BuildRequest } from '@electron-app/shared';

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
  
  generation: {
    request: (data: GenerationRequest) => ipcRenderer.invoke(IPC_CHANNELS.GENERATION_REQUEST, data),
  },
  
  build: {
    request: (data: BuildRequest) => ipcRenderer.invoke(IPC_CHANNELS.BUILD_REQUEST, data),
    onStatusUpdate: (callback: (status: string) => void) => {
      ipcRenderer.on(IPC_CHANNELS.BUILD_STATUS, (_event, status) => callback(status));
    },
  },
});

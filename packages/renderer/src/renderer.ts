import { GenerationRequest, BuildRequest } from '@electron-app/shared';

interface ElectronAPI {
  platform: string;
  versions: {
    node: string;
    chrome: string;
    electron: string;
  };
  generation: {
    request: (data: GenerationRequest) => Promise<unknown>;
  };
  build: {
    request: (data: BuildRequest) => Promise<unknown>;
    onStatusUpdate: (callback: (status: string) => void) => void;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

function setStatus(elementId: string, message: string, isError = false) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
    element.className = 'status';
    if (isError) {
      element.classList.add('error');
    } else if (message.includes('Success') || message.includes('completed')) {
      element.classList.add('success');
    }
  }
}

async function handleGeneration(type: 'component' | 'feature' | 'page') {
  const request: GenerationRequest = {
    type,
    description: `Sample ${type} for testing`,
  };

  setStatus('generation-status', `Requesting ${type} generation...`);

  try {
    const response = await window.electronAPI.generation.request(request);
    setStatus('generation-status', `Success! Generated ${type}: ${JSON.stringify(response)}`);
  } catch (error) {
    setStatus('generation-status', `Error: ${error}`, true);
  }
}

async function handleBuild(target: 'development' | 'production') {
  const request: BuildRequest = {
    target,
    platform: window.electronAPI.platform as 'win32' | 'darwin' | 'linux',
  };

  setStatus('build-status', `Starting ${target} build...`);

  try {
    const response = await window.electronAPI.build.request(request);
    setStatus('build-status', `Build started: ${JSON.stringify(response)}`);
  } catch (error) {
    setStatus('build-status', `Error: ${error}`, true);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const platformEl = document.getElementById('platform');
  const nodeVersionEl = document.getElementById('node-version');
  const electronVersionEl = document.getElementById('electron-version');

  if (platformEl) platformEl.textContent = window.electronAPI.platform;
  if (nodeVersionEl) nodeVersionEl.textContent = window.electronAPI.versions.node;
  if (electronVersionEl) electronVersionEl.textContent = window.electronAPI.versions.electron;

  document.getElementById('btn-generate-component')?.addEventListener('click', () => handleGeneration('component'));
  document.getElementById('btn-generate-feature')?.addEventListener('click', () => handleGeneration('feature'));
  document.getElementById('btn-generate-page')?.addEventListener('click', () => handleGeneration('page'));

  document.getElementById('btn-build-dev')?.addEventListener('click', () => handleBuild('development'));
  document.getElementById('btn-build-prod')?.addEventListener('click', () => handleBuild('production'));

  window.electronAPI.build.onStatusUpdate((status) => {
    console.log('Build status update:', status);
  });
});

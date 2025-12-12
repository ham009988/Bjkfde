export interface GenerationRequest {
  type: 'component' | 'feature' | 'page';
  description: string;
  options?: Record<string, unknown>;
}

export interface GenerationResponse {
  success: boolean;
  data?: {
    code: string;
    files: GeneratedFile[];
  };
  error?: string;
}

export interface GeneratedFile {
  path: string;
  content: string;
  language: string;
}

export interface BuildRequest {
  target: 'development' | 'production';
  platform?: 'win32' | 'darwin' | 'linux';
}

export interface BuildResponse {
  success: boolean;
  buildId?: string;
  status?: BuildStatus;
  error?: string;
}

export type BuildStatus = 'pending' | 'building' | 'completed' | 'failed';

export interface IPCChannel {
  GENERATION_REQUEST: 'generation:request';
  GENERATION_RESPONSE: 'generation:response';
  BUILD_REQUEST: 'build:request';
  BUILD_RESPONSE: 'build:response';
  BUILD_STATUS: 'build:status';
  APP_READY: 'app:ready';
}

export const IPC_CHANNELS: IPCChannel = {
  GENERATION_REQUEST: 'generation:request',
  GENERATION_RESPONSE: 'generation:response',
  BUILD_REQUEST: 'build:request',
  BUILD_RESPONSE: 'build:response',
  BUILD_STATUS: 'build:status',
  APP_READY: 'app:ready',
};

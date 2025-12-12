import { BuildRequest, BuildResponse, BuildStatus } from '@electron-app/shared';
import { config } from '../config';

export class BuildService {
  private builds: Map<string, BuildStatus> = new Map();

  async startBuild(request: BuildRequest): Promise<BuildResponse> {
    if (!config.features.buildOrchestration) {
      return {
        success: false,
        error: 'Build orchestration feature is not enabled',
      };
    }

    const buildId = `build-${Date.now()}`;
    this.builds.set(buildId, 'pending');

    console.log('Build request:', request, 'Build ID:', buildId);

    setTimeout(() => {
      this.builds.set(buildId, 'building');
      setTimeout(() => {
        this.builds.set(buildId, 'completed');
      }, 2000);
    }, 1000);

    return {
      success: true,
      buildId,
      status: 'pending',
    };
  }

  getBuildStatus(buildId: string): BuildStatus | undefined {
    return this.builds.get(buildId);
  }
}

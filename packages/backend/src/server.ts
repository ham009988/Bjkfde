import express from 'express';
import { config, validateConfig } from './config';
import { GenerationService } from './services/generation-service';
import { BuildService } from './services/build-service';

export class BackendServer {
  private app: express.Application;
  private generationService: GenerationService;
  private buildService: BuildService;
  private server?: ReturnType<typeof this.app.listen>;

  constructor() {
    this.app = express();
    this.generationService = new GenerationService();
    this.buildService = new BuildService();
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware() {
    this.app.use(express.json());
    this.app.use((req, _res, next) => {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
      next();
    });
  }

  private setupRoutes() {
    this.app.get('/health', (_req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    this.app.post('/api/generate', async (req, res) => {
      try {
        const result = await this.generationService.generate(req.body);
        res.json(result);
      } catch (error) {
        res.status(500).json({ success: false, error: String(error) });
      }
    });

    this.app.post('/api/build', async (req, res) => {
      try {
        const result = await this.buildService.startBuild(req.body);
        res.json(result);
      } catch (error) {
        res.status(500).json({ success: false, error: String(error) });
      }
    });

    this.app.get('/api/build/:buildId', (req, res) => {
      const status = this.buildService.getBuildStatus(req.params.buildId);
      if (status) {
        res.json({ success: true, status });
      } else {
        res.status(404).json({ success: false, error: 'Build not found' });
      }
    });
  }

  start() {
    validateConfig();
    this.server = this.app.listen(config.port, config.host, () => {
      console.log(`Backend server running at http://${config.host}:${config.port}`);
    });
    return this.server;
  }

  stop() {
    if (this.server) {
      this.server.close();
    }
  }

  getApp() {
    return this.app;
  }
}

import { GenerationRequest, GenerationResponse } from '@electron-app/shared';
import { config } from '../config';

export class GenerationService {
  async generate(request: GenerationRequest): Promise<GenerationResponse> {
    if (!config.features.aiGeneration) {
      return {
        success: false,
        error: 'AI generation feature is not enabled',
      };
    }

    console.log('Generation request:', request);

    return {
      success: true,
      data: {
        code: `// Generated ${request.type}\n// Description: ${request.description}\n\nexport function helloWorld() {\n  console.log('Hello from generated code!');\n}`,
        files: [
          {
            path: `generated-${request.type}.ts`,
            content: `// ${request.description}`,
            language: 'typescript',
          },
        ],
      },
    };
  }
}

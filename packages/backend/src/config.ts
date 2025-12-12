import dotenv from 'dotenv';

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.BACKEND_PORT || '3000', 10),
  host: process.env.BACKEND_HOST || 'localhost',
  openaiApiKey: process.env.OPENAI_API_KEY,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  logLevel: process.env.LOG_LEVEL || 'info',
  features: {
    aiGeneration: process.env.ENABLE_AI_GENERATION === 'true',
    buildOrchestration: process.env.ENABLE_BUILD_ORCHESTRATION === 'true',
  },
};

export function validateConfig() {
  const errors: string[] = [];

  if (config.features.aiGeneration && !config.openaiApiKey && !config.anthropicApiKey) {
    errors.push('AI generation is enabled but no API keys are configured');
  }

  if (errors.length > 0) {
    console.warn('Configuration warnings:');
    errors.forEach((error) => console.warn(`  - ${error}`));
  }

  return errors.length === 0;
}

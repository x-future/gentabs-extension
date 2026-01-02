// GenTabs Extension Configuration
// This file manages environment-specific settings

const ENV_CONFIG = {
  development: {
    name: 'GenTabs Extension (Dev)',
    baseUrl: 'http://localhost:3000',
    allowedOrigins: [
      'http://localhost:*',
      'http://127.0.0.1:*',
      'http://localhost:3000',
      'http://localhost:3003'
    ]
  },
  production: {
    name: 'GenTabs Extension',
    baseUrl: 'https://gentabs.pro',
    allowedOrigins: [
      'https://gentabs.pro/*',
      'https://www.gentabs.pro/*'
    ]
  }
};

// Auto-detect environment
// You can override this by setting BUILD_ENV environment variable
const currentEnv = process.env.BUILD_ENV || 'development';

const config = ENV_CONFIG[currentEnv];

console.log(`[GenTabs Extension] Environment: ${currentEnv}`);
console.log(`[GenTabs Extension] Base URL: ${config.baseUrl}`);

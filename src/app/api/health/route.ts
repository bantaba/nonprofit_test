import { NextResponse } from 'next/server';

/**
 * Health Check Endpoint
 * 
 * Provides system health status for monitoring and uptime checks.
 * Can be used by external monitoring services like UptimeRobot, Pingdom, etc.
 */
export async function GET() {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || '0.1.0',
    checks: {
      server: 'ok',
      memory: checkMemory(),
      environment: checkEnvironment(),
    },
  };

  // If any check fails, return 503 status
  const isHealthy = Object.values(healthCheck.checks).every(check => check === 'ok');
  const status = isHealthy ? 200 : 503;

  return NextResponse.json(healthCheck, { status });
}

/**
 * Check memory usage
 */
function checkMemory(): string {
  const memoryUsage = process.memoryUsage();
  const heapUsedPercent = (memoryUsage.heapUsed / memoryUsage.heapTotal) * 100;
  
  // Alert if heap usage is above 90%
  if (heapUsedPercent > 90) {
    return 'warning';
  }
  
  return 'ok';
}

/**
 * Check critical environment variables
 */
function checkEnvironment(): string {
  const requiredEnvVars = [
    'NEXT_PUBLIC_SITE_URL',
    'NEXT_PUBLIC_DEFAULT_LOCALE',
  ];
  
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('Missing environment variables:', missingVars);
    return 'error';
  }
  
  return 'ok';
}

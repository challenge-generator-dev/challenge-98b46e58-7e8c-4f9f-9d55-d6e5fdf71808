import type { Server } from 'node:http';
import { startServer } from './server';

// main.ts es el bootstrap del proceso: delega la creación HTTP en server.ts
// y mantiene el ciclo de vida fuera de createApp para que las pruebas no abran puertos.
const server: Server = startServer();
let shutdownStarted = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shutdownStarted) {
    return;
  }

  shutdownStarted = true;
  console.log(`[bootstrap] Received ${signal}; closing the HTTP server.`);

  server.close((error?: Error) => {
    if (error) {
      console.error(
        `[bootstrap] HTTP server closed with an error: ${error.message}`,
      );
      process.exitCode = 1;
      return;
    }

    console.log('[bootstrap] HTTP server closed cleanly.');
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
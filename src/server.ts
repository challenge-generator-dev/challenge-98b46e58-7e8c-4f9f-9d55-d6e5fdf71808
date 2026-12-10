import { createServer, type Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

export function resolvePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const normalizedPort = rawPort.trim();
  const port = Number(normalizedPort);

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError(
      `PORT must be an integer between 0 and 65535; received "${rawPort}".`,
    );
  }

  return port;
}

// Se separa el servidor HTTP de Express para que las pruebas de aceptación
// puedan importar createApp y usar Supertest sin abrir un socket.
export function startServer(
  port: number = resolvePort(process.env.PORT),
): Server {
  const server = createServer(createApp());

  server.on('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ? ` (${error.code})` : '';
    console.error(`[http] Server error${code}: ${error.message}`);
    process.exitCode = 1;
  });

  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      `[http] Product catalog API listening on http://localhost:${listeningPort}`,
    );
  });

  return server;
}

// Permite ejecutar este módulo directamente sin provocar un segundo arranque
// cuando main.ts importa startServer para controlar las señales del proceso.
if (require.main === module) {
  startServer();
}
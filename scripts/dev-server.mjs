import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_HOST = '127.0.0.1';
const DEFAULT_PORT = 3000;

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
});

function getProjectRoot() {
  const currentFilePath = fileURLToPath(import.meta.url);
  return path.resolve(path.dirname(currentFilePath), '..');
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] ?? 'application/octet-stream';
}

function resolveSafeFilePath(rootDir, requestUrl = '/') {
  const parsedUrl = new URL(requestUrl, `http://${DEFAULT_HOST}`);
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(parsedUrl.pathname);
  } catch {
    return null;
  }

  let relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  if (relativePath === 'privacidad') {
    relativePath = 'privacidad.html';
  } else if (relativePath === 'terminos') {
    relativePath = 'terminos.html';
  }

  const resolvedPath = path.resolve(rootDir, relativePath);
  const normalizedRoot = rootDir.endsWith(path.sep) ? rootDir : `${rootDir}${path.sep}`;

  if (resolvedPath !== rootDir && !resolvedPath.startsWith(normalizedRoot)) {
    return null;
  }

  return resolvedPath;
}

function sendPlainResponse(res, statusCode, message) {
  res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
}

function createStaticRequestHandler(rootDir) {
  return async (req, res) => {
    const method = req.method ?? 'GET';

    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, {
        Allow: 'GET, HEAD',
        'Content-Type': 'text/plain; charset=utf-8',
      });
      res.end('Method Not Allowed');
      return;
    }

    const filePath = resolveSafeFilePath(rootDir, req.url);

    if (!filePath) {
      sendPlainResponse(res, 403, 'Forbidden');
      return;
    }

    try {
      let targetPath = filePath;
      const entryStat = await stat(targetPath);

      if (entryStat.isDirectory()) {
        targetPath = path.join(targetPath, 'index.html');
      }

      const content = await readFile(targetPath);
      res.writeHead(200, {
        'Content-Type': getMimeType(targetPath),
        'Cache-Control': 'no-cache',
      });

      if (method === 'HEAD') {
        res.end();
        return;
      }

      res.end(content);
    } catch (error) {
      if (error && error.code === 'ENOENT') {
        if (filePath === path.join(rootDir, 'favicon.ico')) {
          res.writeHead(204);
          res.end();
          return;
        }

        sendPlainResponse(res, 404, 'Not Found');
        return;
      }

      sendPlainResponse(res, 500, 'Internal Server Error');
    }
  };
}

function parsePort(rawPort) {
  if (!rawPort) return DEFAULT_PORT;
  const parsed = Number.parseInt(rawPort, 10);
  if (Number.isNaN(parsed) || parsed < 1 || parsed > 65535) return DEFAULT_PORT;
  return parsed;
}

function startServer() {
  const rootDir = getProjectRoot();
  const host = process.env.HOST || DEFAULT_HOST;
  const port = parsePort(process.env.PORT);

  const server = http.createServer(createStaticRequestHandler(rootDir));

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `El puerto ${port} ya está en uso. Ejecuta con otro puerto, por ejemplo: $env:PORT=${port + 1}; npm run dev`,
      );
      process.exit(1);
    }

    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  });

  server.listen(port, host, () => {
    console.log(`Nido Web ejecutándose en:`);
    console.log(`  Landing:    http://localhost:${port}/`);
    console.log(`  Privacidad: http://localhost:${port}/privacidad.html`);
    console.log(`  Términos:   http://localhost:${port}/terminos.html`);
    console.log('Presiona Ctrl+C para detener el servidor.');
  });
}

startServer();

#!/usr/bin/env node
/**
 * Single-port reverse proxy for local preview.
 *
 * Routes:
 *   /site, /site/*  -> apps/site (public marketing website)  on PORT_SITE
 *   everything else -> apps/web  (BRD CAR WORLD enterprise app) on PORT_WEB
 *
 * This lets both Next.js dev servers be exposed through one Cloudflare
 * quick tunnel / one port.
 */
import http from 'node:http';

const PROXY_PORT = Number(process.env.PROXY_PORT || 8080);
const PORT_WEB = Number(process.env.PORT_WEB || 3000);
const PORT_SITE = Number(process.env.PORT_SITE || 3100);
const SITE_PREFIX = '/site';

function proxy(req, res, targetPort) {
  const options = {
    hostname: '127.0.0.1',
    port: targetPort,
    path: req.url,
    method: req.method,
    headers: req.headers,
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', (err) => {
    console.error(`[proxy] upstream error (port ${targetPort}):`, err.message);
    if (!res.headersSent) {
      res.writeHead(502, { 'content-type': 'text/plain' });
    }
    res.end(`Bad gateway: upstream on port ${targetPort} is not reachable.`);
  });

  req.pipe(proxyReq, { end: true });
}

const server = http.createServer((req, res) => {
  const isSite = req.url === SITE_PREFIX || req.url.startsWith(`${SITE_PREFIX}/`) || req.url.startsWith(`${SITE_PREFIX}?`);
  proxy(req, res, isSite ? PORT_SITE : PORT_WEB);
});

server.on('upgrade', (req, socket, head) => {
  const isSite = req.url.startsWith(SITE_PREFIX);
  const targetPort = isSite ? PORT_SITE : PORT_WEB;

  const proxyReq = http.request({
    hostname: '127.0.0.1',
    port: targetPort,
    path: req.url,
    method: req.method,
    headers: req.headers,
  });

  proxyReq.on('upgrade', (proxyRes, proxySocket, proxyHead) => {
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\n` +
        Object.entries(proxyRes.headers)
          .map(([key, value]) => `${key}: ${value}`)
          .join('\r\n') +
        '\r\n\r\n',
    );
    proxySocket.write(proxyHead);
    proxySocket.pipe(socket);
    socket.pipe(proxySocket);
  });

  proxyReq.on('error', () => socket.destroy());
  proxyReq.end();
});

server.listen(PROXY_PORT, () => {
  console.log(`[proxy] listening on http://127.0.0.1:${PROXY_PORT}`);
  console.log(`[proxy]   /site*  -> 127.0.0.1:${PORT_SITE} (apps/site)`);
  console.log(`[proxy]   /*      -> 127.0.0.1:${PORT_WEB} (apps/web)`);
});

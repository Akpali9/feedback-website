const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { initializeSocket } = require('./lib/socket.ts');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  // Initialize Socket.IO
  try {
    initializeSocket(httpServer);
    console.log('[v0] Socket.IO initialized');
  } catch (error) {
    console.error('[v0] Socket.IO initialization error:', error);
  }

  const port = process.env.PORT || 3000;
  httpServer.listen(port, (err) => {
    if (err) throw err;
    console.log(`[v0] Server running at http://localhost:${port}`);
  });
});

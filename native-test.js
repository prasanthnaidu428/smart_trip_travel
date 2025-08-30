const http = require('http');

const hostname = '127.0.0.1';
const port = 8080;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
});

console.log(`[DEBUG] Attempting to start native server on http://${hostname}:${port}/`);

server.listen(port, hostname, () => {
  console.log(`[SUCCESS] Native server running at http://${hostname}:${port}/`);
});

console.log('[DEBUG] server.listen() has been called.');

process.on('exit', (code) => {
  console.log(`[DEBUG] Process is about to exit with code: ${code}`);
});

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const distDir = path.join(__dirname, 'dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function getContentType(filePath) {
  const ext = path.extname(filePath);
  return mimeTypes[ext] || 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  let pathname = req.url === '/' ? '/index.html' : req.url;

  // Handle /ironyard/ prefix for GitHub Pages simulation
  if (pathname.startsWith('/ironyard/')) {
    pathname = pathname.replace(/^\/ironyard/, '') || '/index.html';
  }

  const filePath = path.join(distDir, pathname);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Serve 404.html for SPA fallback
      fs.readFile(path.join(distDir, '404.html'), (err2, data2) => {
        if (err2) {
          res.writeHead(400);
          res.end('Not found');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data2);
        }
      });
    } else {
      const contentType = getContentType(filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    }
  });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/ironyard/`);
});
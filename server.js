const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = process.env.PORT || 3000;
const root = path.join(__dirname, 'dist');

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
  '.eot': 'application/vnd.ms-fontobject',
};

function getContentType(filePath) {
  const ext = path.extname(filePath);
  return mimeTypes[ext] || 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname;

  // Handle root paths - serve index.html
  if (parsedUrl.pathname === '/' || parsedUrl.pathname === '/ironyard/') {
    pathname = path.join(root, 'index.html');
  } else if (parsedUrl.pathname.startsWith('/ironyard/')) {
    // Strip /ironyard prefix and look for file in dist
    const relativePath = parsedUrl.pathname.replace(/^\/ironyard/, '') || '/';
    pathname = path.join(root, relativePath);
  } else {
    pathname = path.join(root, parsedUrl.pathname);
  }

  fs.readFile(pathname, (err, data) => {
    if (err) {
      // Try 404.html for SPA fallback
      fs.readFile(path.join(root, '404.html'), (err2, data2) => {
        if (err2) {
          res.writeHead(400);
          res.end(JSON.stringify(err));
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data2);
        }
      });
      return;
    }

    const contentType = getContentType(pathname);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
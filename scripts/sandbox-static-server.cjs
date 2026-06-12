const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.cwd(), "dist");
const ports = [3000, 3001, 3002, 3003, 5173, 5174, 5175, 5176, 5180];
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function sendFile(file, res) {
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}

function serve(req, res) {
  const cleanUrl = decodeURIComponent((req.url || "/").split("?")[0]);
  let file = path.resolve(root, cleanUrl === "/" ? "index.html" : cleanUrl.slice(1));

  if (!file.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      file = path.join(root, "index.html");
    }

    sendFile(file, res);
  });
}

function tryPort(index) {
  const port = ports[index] || 0;
  const server = http.createServer(serve);

  server.on("error", () => {
    server.close();
    tryPort(index + 1);
  });

  server.listen(port, "127.0.0.1", () => {
    const address = server.address();
    console.log(`Runevale static server: http://127.0.0.1:${address.port}`);
  });
}

tryPort(0);

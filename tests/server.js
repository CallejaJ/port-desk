// Minimal static server for the `out/` folder produced by `next build` (output: "export").
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml", ".json": "application/json", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2" };

function serve(root, port = 0) {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || "/").split("?")[0]);
    let file = path.join(root, url);
    if (!file.startsWith(root)) return res.writeHead(403).end();
    // A route such as /es exports both es.html and an es/ folder of payloads; the page wins, as on Vercel.
    if (fs.existsSync(file + ".html")) file += ".html";
    else if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) return res.writeHead(404).end("not found");
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

module.exports = { serve };

if (require.main === module) {
  serve(path.resolve(process.argv[2] || "out"), Number(process.argv[3] || 4173)).then((s) => console.log(`http://localhost:${s.address().port}`));
}

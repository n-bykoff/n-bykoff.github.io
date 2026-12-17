import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf"
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(rootDir, reqPath === "/" ? "index.html" : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      }
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  const assetsDir = path.join(__dirname, "assets");
  fs.mkdirSync(assetsDir, { recursive: true });
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-pdf-"));
  const { server, port } = await startServer(__dirname);

  try {
    const targets = [
      { url: `http://127.0.0.1:${port}/`, out: path.join(assetsDir, "Nikita_Bykov_CV_RU.pdf") },
      { url: `http://127.0.0.1:${port}/en/`, out: path.join(assetsDir, "Nikita_Bykov_CV_EN.pdf") }
    ];

    for (const { url, out } of targets) {
      const targetProfile = path.join(profileDir, path.basename(out, ".pdf"));
      fs.mkdirSync(targetProfile, { recursive: true });
      await execFileAsync(
        CHROME_PATH,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-first-run",
          "--no-sandbox",
          "--disable-background-networking",
          `--user-data-dir=${targetProfile}`,
          "--no-pdf-header-footer",
          `--print-to-pdf=${out}`,
          url
        ],
        { timeout: 25000 }
      );
      const size = fs.statSync(out).size;
      console.log(`Generated ${path.relative(__dirname, out)} (${size} bytes)`);
    }
  } finally {
    server.close();
    fs.rmSync(profileDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

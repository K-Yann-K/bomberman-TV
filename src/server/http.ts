import { createServer, type Server } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PUBLIC_DIR = resolve(fileURLToPath(new URL("../../public", import.meta.url)));

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".map": "application/json",
};

export function createHttpServer(): Server {
  return createServer(async (req, res) => {
    const pathname = new URL(req.url ?? "/", "http://localhost").pathname;
    const file = pathname === "/" ? "/tv.html" : pathname === "/pad" ? "/controller.html" : pathname;
    const fullPath = join(PUBLIC_DIR, file);

    if (fullPath !== PUBLIC_DIR && !fullPath.startsWith(PUBLIC_DIR + sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    try {
      const data = await readFile(fullPath);
      res.writeHead(200, {
        "Content-Type": MIME[extname(fullPath)] ?? "application/octet-stream",
        "Cache-Control": "no-store", 
      });
      res.end(data);
    } catch {
      res.writeHead(404).end("Not found");
    }
  });
}
import { createServer, type Server } from "node:http";

export function createHttpServer(): Server {
  return createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("test");
  });
}
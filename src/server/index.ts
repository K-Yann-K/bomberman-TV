import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("test");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Serveur prêt : http://localhost:3000");
});
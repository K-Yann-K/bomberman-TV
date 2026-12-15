import { WebSocketServer, type WebSocket } from "ws";
import { createHttpServer } from "./http";
import { decodeClient, encode, type ServerMsg } from "../shared/protocol";

const PORT = Number(process.env.PORT ?? 3000);
const server = createHttpServer();
const wss = new WebSocketServer({ server }); // partage le port du serveur HTTP

const send = (socket: WebSocket, msg: ServerMsg) => socket.send(encode(msg));

wss.on("connection", (socket) => {
  console.log("Client connecté");

  socket.on("message", (data) => {
    const msg = decodeClient(data.toString());
    if (!msg) return send(socket, { t: "error", message: "message invalide" });

    switch (msg.t) {
      case "ping":
        send(socket, { t: "pong", at: msg.at });
        break;
    }
  });

  socket.on("close", () => console.log("Client déconnecté"));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur prêt : http://localhost:${PORT}`);
});
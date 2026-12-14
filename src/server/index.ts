import { WebSocketServer } from "ws";
import { createHttpServer } from "./http";

const PORT = Number(process.env.PORT ?? 3000);
const server = createHttpServer();
const wss = new WebSocketServer({ server }); // partage le port du serveur HTTP

wss.on("connection", (socket) => {
  console.log("Client connecté");
  socket.on("message", (data) => {
    console.log("Reçu :", data.toString());
    socket.send("écho : " + data.toString());
  });
  socket.on("close", () => console.log("Client déconnecté"));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur prêt : http://localhost:${PORT}`);
});
import { decodeServer, encode } from "../shared/protocol";

const protocol = location.protocol === "https:" ? "wss" : "ws";
const socket = new WebSocket(`${protocol}://${location.host}`);

socket.addEventListener("open", () => socket.send(encode({ t: "ping", at: Date.now() })));

socket.addEventListener("message", (event) => {
  const msg = decodeServer(String(event.data));

  if (msg?.t === "pong") console.log(`Manette : aller-retour ${Date.now() - msg.at} ms`);
});
const protocol = location.protocol === "https:" ? "wss" : "ws";
const socket = new WebSocket(`${protocol}://${location.host}`);

socket.addEventListener("open", () => socket.send("Bonjour, je suis la TV"));
socket.addEventListener("message", (event) => console.log("Serveur :", event.data));
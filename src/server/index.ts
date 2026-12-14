import { createHttpServer } from "./http";

const PORT = Number(process.env.PORT ?? 3000);
const server = createHttpServer();

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur prêt : http://localhost:${PORT}`);
});
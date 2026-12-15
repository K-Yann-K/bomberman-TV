export type ClientMsg = { t: "ping"; at: number };

export type ServerMsg =
  | { t: "pong"; at: number }
  | { t: "error"; message: string };

export function encode(msg: ClientMsg | ServerMsg): string {
  return JSON.stringify(msg);
}

export function decodeClient(raw: string): ClientMsg | null {
  try {
    const msg: unknown = JSON.parse(raw);
    if (typeof msg !== "object" || msg === null) return null;
    const m = msg as Record<string, unknown>;
    if (m.t === "ping" && typeof m.at === "number") return { t: "ping", at: m.at };
    return null;
  } catch {
    return null; // JSON invalide
  }
}

export function decodeServer(raw: string): ServerMsg | null {
  try {
    return JSON.parse(raw) as ServerMsg; // le serveur est "de confiance" pour nos clients
  } catch {
    return null;
  }
}
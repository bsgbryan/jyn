import type { Session } from "../types"

import { randomUUIDv7 } from "bun"

export const wants_ws = (req: Request) =>
  req.headers.get("connection") === "Upgrade" && req.headers.get("upgrade") === "websocket"

export default (req: Request, session: Bun.Server<Session>) => {
  return session.upgrade(req, { data: { id: randomUUIDv7() } }) ?
    new Response("🎉")
    :
    new Response("WebSocket upgrade error", { status: 400 })
}
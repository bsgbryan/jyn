import type { Session } from "./types"

import params    from "./params"
import ReST      from "./ReST"
import tls       from "./tls"
import WebSocket from "./WebSocket"

import { publisher } from "./WebSocket"

const main = async () => {
  const args = await params()
  const websocket = await WebSocket(args)
  const server: Bun.Server<Session> = Bun.serve({
    tls: tls(args),
    hostname: args.host,
    port: args.port,
    fetch: ReST,
    websocket,
  })
  publisher(server)
}

main()

import type {
  BufferSource,
  TLSOptions,
} from "bun"

import type {
  Message,
  Session,
} from "./types"

import madul from "@bsgbryan/madul"

import params from "./params"
import ReST   from "./ReST"
import ROOT   from "./root"

const send = (
  server: Bun.Server<Session>,
  ws: Bun.ServerWebSocket<Session>,
) => ({
  binary: (msg: BufferSource) => ws.sendBinary(msg),
  error:  (msg: Message     ) => ws.sendText(JSON.stringify(msg)),
  json:   (msg: Message     ) => ws.sendText(JSON.stringify(msg)),
  text:   (msg: Message     ) => ws.sendText(JSON.stringify(msg)),

  subscribe: (channel: string                 ) => ws.subscribe(channel),
  publish:   (channel: string, content: string) => server.publish(channel, content),
})

const main = async () => {
  const args = await params()
  const casian = await madul('+RogueOne', args, ROOT)

  const tls: TLSOptions = {}

  if (args.tlsCa)   tls.ca   = Bun.file(args.tlsCa)
  if (args.tlsCert) tls.cert = Bun.file(args.tlsCert)
  if (args.tlsKey)  tls.key  = Bun.file(args.tlsKey)

  if (args.tlsKeyPassphrase) tls.passphrase = args.tlsKeyPassphrase
  
  const server = Bun.serve({
    tls,
    hostname: args.host,
    port: args.port,
    fetch: ReST,
    websocket: {
      data: {} as Session,
      perMessageDeflate: true,

      close(ws) { console.log(`session ${ws.data.id} closed`) },
      open(ws)  { console.log(`session ${ws.data.id} opened`) },

      async message(ws, message) {
        const { madul, content } = JSON.parse(message as string)
        await casian.handle!({
          madul,
          message: content,
          send: send(server, ws),
          session_id: ws.data.id,
        })
      },
    },
  })
}

main()

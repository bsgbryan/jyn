import type { BufferSource } from "bun"
import type { ParameterSet } from "@bsgbryan/madul"

import type {
  Message,
  Session,
} from "./types"

import madul from "@bsgbryan/madul"

import ROOT from "./root"

export const send = (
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

let server: Bun.Server<Session>

export const publisher = (source: Bun.Server<Session>) => { server = source }

export default async (args: ParameterSet) => {
  const casian = await madul('+RogueOne', args, ROOT)
  const output: Readonly<Bun.WebSocketHandler<Session>> = {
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
  }

  return output
}

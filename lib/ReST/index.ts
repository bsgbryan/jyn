import type { Session     } from "../types"
import type { VerbHandler } from "./types"

import connect from "./handlers/connect"
import del     from "./handlers/del"
import head    from "./handlers/head"
import get     from "./handlers/get"
import options from "./handlers/options"
import patch   from "./handlers/patch"
import post    from "./handlers/post"
import put     from "./handlers/put"
import query   from "./handlers/query"
import trace   from "./handlers/trace"

import upgrade, { wants_ws } from "./upgrade"

export const handlers: Readonly<VerbHandler> = {
  CONNECT: connect,
  DELETE:  del,
  HEAD:    head,
  GET:     get,
  OPTIONS: options,
  PATCH:   patch,
  POST:    post,
  PUT:     put,
  QUERY:   query,
  TRACE:   trace,
}

export default async (req: Request, session: Bun.Server<Session>) => {
  const can_handle = Object.keys(handlers).includes(req.method)
  if (can_handle   ) return await handlers[req.method as keyof typeof handlers](req)
  if (wants_ws(req)) return upgrade(req, session)
  return new Response("Unsupported request", { status: 400 })
}

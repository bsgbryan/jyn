import type { Result } from "../types"

import mime_types from "./mime_types"

export const sad       = new Response("😢", { status: 400 })
export const not_found = new Response("🔎", { status: 404 })

export const ok = (result: Result) => {
  const mime = mime_types[(typeof result === 'object' ? result.format : "plain") as keyof object]
  return new Response(
    typeof result === 'string' ? result : result.content,
    { headers: { "Content-Type": `text/${mime}` } }
  )
}
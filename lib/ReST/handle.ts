import type { Verb } from "./types"

import mime_types from "./mime_types"
import {
  not_found,
  ok,
  sad,
} from "./response"

export const resolve = (segments: string[]) =>
  segments[1] === 'jyn' ?
    `${__dirname}/../${segments.slice(2).join('/')}`
    :
    `${process.cwd()}${segments.join(('/'))}`

export default async (
  verb: Verb,
  path: string,
  params: object,
  headers: Headers,
) => {
  const segments = path.split('/')
  const tokens = segments[segments.length - 1]?.split('.')
  if (tokens && tokens?.length > 1) {
    const content = Bun.file(resolve(segments))
    if (await content.exists()) {
      const ext = tokens[tokens.length - 1] ?? "unknown"
      return new Response(
        await content.text(),
        { headers: { "Content-Type": `text/${mime_types[ext as keyof object]}` } }
      )
    }
    else new Response("Not Found", { status: 404 })
  }
  else if (segments.length > 1) {
    const location = resolve(segments)
    if (await Bun.file(`${location}.ts`).exists()) {
      const mad = await import(location)
      return mad[verb] ? ok(await mad[verb](params, headers)) : not_found
    }
    return not_found
  }
  return sad
}

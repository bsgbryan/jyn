import handle  from "../handle"
import { sad } from "../response"

export default async (req: Request) => {
  const url = new URL(req.url)
  if (!req.body) return sad
  return await handle('post', url.pathname, await req.json(), req.headers)
}

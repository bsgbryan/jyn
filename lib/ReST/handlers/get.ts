import handle from "../handle"

export default async (req: Request) => {
  const url = new URL(req.url)
  return await handle('get', url.pathname, url.searchParams.toJSON(), req.headers)
}
import bootstrap from "@bsgbryan/madul"

export default async (req: Request) => {
  const url = new URL(req.url)
  const [name, format] = url.pathname.substring(1).split(".")
  const verb = req.method.toLocaleLowerCase()
  const params = req.body ? await req.json() : url.searchParams.toJSON()
  const madul = await bootstrap(`${name}:${verb}`)
  const result = await madul[format!]!(params)

  return Response.json(result)
}

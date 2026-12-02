import type { TLSOptions } from "bun"
import type { TlsOptions } from "./types"

export default (args: TlsOptions): TLSOptions => {
const tls: TLSOptions = {}

  if (args.tlsCa)   tls.ca   = Bun.file(args.tlsCa)
  if (args.tlsCert) tls.cert = Bun.file(args.tlsCert)
  if (args.tlsKey)  tls.key  = Bun.file(args.tlsKey)

  if (args.tlsKeyPassphrase) tls.passphrase = args.tlsKeyPassphrase

  return tls
}
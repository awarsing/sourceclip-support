// The connection string of the POSTGRES Hyperdrive binding on Cloudflare Workers.
export function hyperdriveConnectionString(): string {
  const scope = globalThis as typeof globalThis & {
    __env__?: { POSTGRES?: { connectionString: string } }
    POSTGRES?: { connectionString: string }
  }
  const binding = scope.__env__?.POSTGRES || scope.POSTGRES
  if (!binding) throw new Error('POSTGRES Hyperdrive binding not found')
  return binding.connectionString
}

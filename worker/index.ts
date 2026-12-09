import { handleAnswer } from './answer'
import { handleDaily } from './daily'

interface Env {
  /** Static site (Vite build output), bound by the [assets] block in wrangler.toml */
  ASSETS: Fetcher
}

function notAllowed(allow: string): Response {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: allow } })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/daily') return request.method === 'GET' ? handleDaily() : notAllowed('GET')
    if (pathname === '/api/answer') return request.method === 'POST' ? handleAnswer(request) : notAllowed('POST')
    // Anything else is the static site.
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>

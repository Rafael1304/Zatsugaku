import { BANK } from '../_data'
import { dayInfo, pickDaily } from '../_lib/daily'
import { buildIndex, matchAnswer, type PromptIndex } from '../_lib/match'
import { TIER_POINTS, type AnswerResponse } from '../../src/shared/tiers'

const indexCache = new Map<string, PromptIndex>()

function bad(status: number, error: string) {
  return Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } })
}

// POST /api/answer  { promptId, answer } -> { valid, tier, points, canonical? }
export const onRequestPost: PagesFunction = async ({ request }) => {
  let body: { promptId?: unknown; answer?: unknown }
  try {
    body = await request.json()
  } catch {
    return bad(400, 'Invalid JSON')
  }
  const promptId = typeof body.promptId === 'string' ? body.promptId : ''
  const answer = typeof body.answer === 'string' ? body.answer : ''
  if (!promptId || answer.length > 80) return bad(400, 'Bad request')

  // Only today's prompts can be checked, so the bank can't be probed wholesale.
  const today = pickDaily(BANK, dayInfo().day)
  const prompt = today.find((p) => p.id === promptId)
  if (!prompt) return bad(400, 'Not a prompt for today')

  let index = indexCache.get(promptId)
  if (!index) {
    index = buildIndex(prompt.def)
    indexCache.set(promptId, index)
  }
  const hit = matchAnswer(index, answer)
  const res: AnswerResponse = hit
    ? { valid: true, tier: hit.tier, points: TIER_POINTS[hit.tier], canonical: hit.canonical }
    : { valid: false, tier: 0, points: 0 }
  return Response.json(res, { headers: { 'Cache-Control': 'no-store' } })
}

// Anything but POST is a mistake (otherwise Pages would fall through to the SPA's index.html).
export const onRequest: PagesFunction = async () =>
  new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } })

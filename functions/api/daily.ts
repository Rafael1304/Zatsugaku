import { BANK } from '../_data'
import { dayInfo, pickDaily } from '../_lib/daily'
import { SECONDS_PER_PROMPT, type DailyResponse } from '../../src/shared/tiers'

// GET /api/daily -> today's prompts (text only; answers never leave the server)
export const onRequestGet: PagesFunction = async () => {
  const { day, date } = dayInfo()
  const prompts = pickDaily(BANK, day).map((p) => ({ id: p.id, series: p.series, text: p.text }))
  const body: DailyResponse = { day, date, prompts, secondsPerPrompt: SECONDS_PER_PROMPT }
  return Response.json(body, { headers: { 'Cache-Control': 'no-store' } })
}

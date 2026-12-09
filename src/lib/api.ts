import type { AnswerResponse, DailyResponse } from '../shared/tiers'

export async function fetchDaily(): Promise<DailyResponse> {
  const res = await fetch('/api/daily', { cache: 'no-store' })
  if (!res.ok) throw new Error(`daily ${res.status}`)
  return res.json()
}

export async function checkAnswer(promptId: string, answer: string): Promise<AnswerResponse> {
  const res = await fetch('/api/answer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ promptId, answer }),
  })
  if (!res.ok) throw new Error(`answer ${res.status}`)
  return res.json()
}

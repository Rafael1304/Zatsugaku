// Rarity tiers shared by the API (scoring) and the UI (labels).
// 0 = not in the answer bank (no points).
export type Tier = 0 | 1 | 2 | 3 | 4 | 5

export const TIER_POINTS: Record<Tier, number> = { 0: 0, 1: 10, 2: 30, 3: 60, 4: 85, 5: 100 }

export const TIER_NAMES: Record<Tier, string> = {
  0: 'No effect',
  1: 'Rookie',
  2: 'Fighter',
  3: 'Elite',
  4: 'Legend',
  5: 'Mythic',
}

export const TIER_EMOJI: Record<Tier, string> = {
  0: '⬛',
  1: '🟩',
  2: '🟦',
  3: '🟪',
  4: '🟧',
  5: '🟥',
}

export const PROMPTS_PER_DAY = 7
export const SECONDS_PER_PROMPT = 25
export const MAX_SCORE = PROMPTS_PER_DAY * 100

// Rank titles for the final score (out of MAX_SCORE).
export const RANKS: { min: number; title: string }[] = [
  { min: 600, title: 'Zatsugaku God' },
  { min: 480, title: 'Trivia Sage' },
  { min: 360, title: 'Veteran Fan' },
  { min: 240, title: 'Rising Rival' },
  { min: 120, title: 'Apprentice' },
  { min: 0, title: 'Fresh Recruit' },
]

export function rankFor(score: number): string {
  return RANKS.find((r) => score >= r.min)!.title
}

// API shapes
export interface DailyPrompt {
  id: string
  series: string
  text: string
}
export interface DailyResponse {
  day: number
  date: string // UTC date, YYYY-MM-DD
  prompts: DailyPrompt[]
  secondsPerPrompt: number
}
export interface AnswerResponse {
  valid: boolean
  tier: Tier
  points: number
  canonical?: string // the answer's canonical name when matched
}

import type { Tier } from '../shared/tiers'

export interface RoundResult {
  promptId: string
  series: string
  text: string
  answer: string
  valid: boolean
  tier: Tier
  points: number
  canonical?: string
  timedOut: boolean
}

export type Theme = 'hero' | 'villain' | 'ink'
export type Brightness = 'dim' | 'normal' | 'bright'

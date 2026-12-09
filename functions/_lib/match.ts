import type { Tier } from '../../src/shared/tiers'

// Answer entry as written in the data files: [tier, canonicalName, ...aliases]
export type AnswerTuple = [Tier, string, ...string[]]

export interface PromptDef {
  id: string
  text: string
  answers: AnswerTuple[]
}
export interface SeriesDef {
  series: string
  prompts: PromptDef[]
}

export interface MatchResult {
  tier: Tier
  canonical: string
}

/** Lowercase, strip accents/punctuation, unify spacing. "Son Gokū!" -> "son goku" */
export function normalize(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // combining accents
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’`".,!?:;()\[\]{}*_\-–—/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Remove spaces too, so "ken kaneki" == "kenkaneki". */
function squash(s: string): string {
  return s.replace(/ /g, '')
}

/** Optimal-string-alignment distance (insert, delete, substitute, adjacent swap). */
export function editDistance(a: string, b: string, max = 3): number {
  if (a === b) return 0
  if (Math.abs(a.length - b.length) > max) return max + 1
  const al = a.length
  const bl = b.length
  const d: number[][] = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0))
  for (let i = 0; i <= al; i++) d[i][0] = i
  for (let j = 0; j <= bl; j++) d[0][j] = j
  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
      }
    }
  }
  return d[al][bl]
}

/** How many typos we forgive, by length of the (squashed) answer. */
function allowedTypos(len: number): number {
  if (len <= 4) return 0
  if (len <= 7) return 1
  return 2
}

interface IndexEntry {
  key: string // squashed alias
  canonical: string
  tier: Tier
}

export interface PromptIndex {
  exact: Map<string, IndexEntry>
  all: IndexEntry[]
}

export function buildIndex(prompt: PromptDef): PromptIndex {
  const exact = new Map<string, IndexEntry>()
  const all: IndexEntry[] = []
  for (const [tier, canonical, ...aliases] of prompt.answers) {
    for (const name of [canonical, ...aliases]) {
      const key = squash(normalize(name))
      if (!key) continue
      const entry: IndexEntry = { key, canonical, tier }
      if (!exact.has(key)) exact.set(key, entry)
      all.push(entry)
    }
  }
  return { exact, all }
}

/** Find the answer in a prompt's bank. Exact alias first, then a conservative typo match. */
export function matchAnswer(index: PromptIndex, rawInput: string): MatchResult | null {
  const key = squash(normalize(rawInput))
  if (!key || key.length > 60) return null

  const hit = index.exact.get(key)
  if (hit) return { tier: hit.tier, canonical: hit.canonical }

  const max = allowedTypos(key.length)
  if (max === 0) return null

  let best: IndexEntry | null = null
  let bestDist = max + 1
  let tie = false
  for (const e of index.all) {
    // only compare against aliases of similar length and also allowed typos for THEIR length
    const dist = editDistance(key, e.key, max)
    if (dist > max || dist > allowedTypos(e.key.length)) continue
    if (dist < bestDist) {
      best = e
      bestDist = dist
      tie = false
    } else if (dist === bestDist && best && e.canonical !== best.canonical) {
      tie = true
    }
  }
  if (!best || tie) return null
  return { tier: best.tier, canonical: best.canonical }
}

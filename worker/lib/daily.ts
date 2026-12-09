// Deterministic daily selection: same 7 prompts for everyone on a given UTC day.
import { PROMPTS_PER_DAY } from '../../src/shared/tiers'

/** First daily game is "Day 1" on this UTC date. */
export const LAUNCH_DATE = '2026-12-10'

export function dayInfo(now: Date = new Date()): { day: number; date: string } {
  const date = now.toISOString().slice(0, 10)
  const ms = Date.parse(date + 'T00:00:00Z') - Date.parse(LAUNCH_DATE + 'T00:00:00Z')
  const day = Math.max(1, Math.floor(ms / 86_400_000) + 1)
  return { day, date }
}

// mulberry32 PRNG
function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Pickable {
  id: string
  series: string
}

/**
 * Pick PROMPTS_PER_DAY prompts for a day. The bank is shuffled once per "cycle" and handed out
 * in consecutive slices of PROMPTS_PER_DAY, so nothing repeats until the whole bank has been used.
 * (Series are not forced to be distinct within a day; with 20 series that is rare anyway.)
 */
export function pickDaily<T extends Pickable>(bank: T[], day: number, n = PROMPTS_PER_DAY): T[] {
  if (bank.length === 0) return []
  const perCycle = Math.max(1, Math.floor(bank.length / n))
  const cycle = Math.floor((day - 1) / perCycle)
  const slot = (day - 1) % perCycle

  // Stable shuffle for this cycle, then take this day's slice so prompts don't repeat within a cycle.
  const order = [...bank].sort((a, b) => (a.id < b.id ? -1 : 1))
  const rand = rng(0x9e3779b1 ^ (cycle * 2654435761))
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const pool = order.slice(slot * n, slot * n + n)
  // If the bank is smaller than n, pad from the front.
  for (let i = 0; pool.length < n && i < order.length; i++) {
    if (!pool.includes(order[i])) pool.push(order[i])
  }

  // Mix the order a little per day so the hardest/most-popular series don't always lead.
  const r2 = rng(day * 7919)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r2() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool
}

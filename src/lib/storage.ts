import type { Brightness, RoundResult, Theme } from './types'

// localStorage can throw (private mode, blocked storage) — never let it break the game.
function get(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function set(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

export function loadTheme(): Theme {
  const t = get('zatsugaku:theme')
  return t === 'villain' || t === 'ink' ? t : 'hero'
}
export function saveTheme(t: Theme) {
  set('zatsugaku:theme', t)
}
export function loadBrightness(): Brightness {
  const b = get('zatsugaku:brightness')
  return b === 'dim' || b === 'bright' ? b : 'normal'
}
export function saveBrightness(b: Brightness) {
  set('zatsugaku:brightness', b)
}
export function loadMuted(): boolean {
  return get('zatsugaku:muted') === '1'
}
export function saveMuted(m: boolean) {
  set('zatsugaku:muted', m ? '1' : '0')
}

export interface SavedGame {
  day: number
  results: RoundResult[]
  done: boolean
  /** epoch ms when the current prompt's timer started (for resume after refresh) */
  promptStartedAt?: number
}

export function loadGame(day: number): SavedGame | null {
  const raw = get('zatsugaku:game')
  if (!raw) return null
  try {
    const g = JSON.parse(raw) as SavedGame
    return g && g.day === day && Array.isArray(g.results) ? g : null
  } catch {
    return null
  }
}
export function saveGame(g: SavedGame) {
  set('zatsugaku:game', JSON.stringify(g))
}

export function loadStreak(): { streak: number; lastDay: number } {
  try {
    const s = JSON.parse(get('zatsugaku:streak') ?? '')
    if (typeof s.streak === 'number' && typeof s.lastDay === 'number') return s
  } catch {
    /* fall through */
  }
  return { streak: 0, lastDay: 0 }
}
export function bumpStreak(day: number): number {
  const { streak, lastDay } = loadStreak()
  if (lastDay === day) return streak
  const next = lastDay === day - 1 ? streak + 1 : 1
  set('zatsugaku:streak', JSON.stringify({ streak: next, lastDay: day }))
  return next
}

import { describe, expect, it } from 'vitest'
import { buildIndex, editDistance, matchAnswer, normalize } from '../worker/lib/match'
import { BANK } from '../worker/data'
import { dayInfo, pickDaily, pickDailyBalanced, DAILY_QUOTAS } from '../worker/lib/daily'

const idx = buildIndex({
  id: 't',
  text: 't',
  answers: [
    [1, 'Naruto Uzumaki', 'Naruto'],
    [3, 'Shisui Uchiha', 'Shisui'],
    [2, 'Sasori'],
    [2, 'Sasuke Uchiha', 'Sasuke'],
    [4, 'Kabuto Yakushi', 'Kabuto'],
  ],
})

describe('normalize', () => {
  it('strips accents, punctuation, case', () => {
    expect(normalize('  Son Gokū!! ')).toBe('son goku')
    expect(normalize("Jin-e  Udo")).toBe('jin e udo')
    expect(normalize('Tom & Jerry')).toBe('tom and jerry')
  })
})

describe('editDistance', () => {
  it('counts swaps as one edit', () => {
    expect(editDistance('naurto', 'naruto')).toBe(1)
    expect(editDistance('abc', 'abc')).toBe(0)
    expect(editDistance('abcdef', 'xyzxyz', 2)).toBeGreaterThan(2)
  })
})

describe('matchAnswer', () => {
  it('matches canonical names and aliases, ignoring case and spacing', () => {
    expect(matchAnswer(idx, 'NARUTO')?.tier).toBe(1)
    expect(matchAnswer(idx, 'naruto uzumaki')?.canonical).toBe('Naruto Uzumaki')
    expect(matchAnswer(idx, 'NarutoUzumaki')?.canonical).toBe('Naruto Uzumaki')
  })
  it('forgives small typos on longer names', () => {
    expect(matchAnswer(idx, 'Shisuii')?.canonical).toBe('Shisui Uchiha')
    expect(matchAnswer(idx, 'Naurto')?.canonical).toBe('Naruto Uzumaki')
    expect(matchAnswer(idx, 'Kabuot')?.tier).toBe(4)
  })
  it('does not forgive typos on very short answers', () => {
    const short = buildIndex({ id: 's', text: 's', answers: [[1, 'Gon'], [2, 'Ging']] })
    expect(matchAnswer(short, 'Gom')).toBeNull()
  })
  it('refuses ambiguous typos instead of guessing', () => {
    const amb = buildIndex({ id: 'a', text: 'a', answers: [[1, 'Haruto'], [2, 'Harute']] })
    // "Haruta" is exactly one edit from both names, so we don't pick one
    expect(matchAnswer(amb, 'Haruta')).toBeNull()
    // but a clearly closer match still wins
    expect(matchAnswer(idx, 'Sasuri')?.canonical).toBe('Sasori')
  })
  it('rejects unknown and empty answers', () => {
    expect(matchAnswer(idx, 'Goku')).toBeNull()
    expect(matchAnswer(idx, '   ')).toBeNull()
    expect(matchAnswer(idx, 'x'.repeat(200))).toBeNull()
  })
})

describe('balanced daily selection', () => {
  it('mixes the kinds every day and never repeats a prompt in a day', () => {
    for (let day = 1; day <= 60; day++) {
      const picks = pickDailyBalanced(BANK, day)
      expect(picks).toHaveLength(7)
      expect(new Set(picks.map((p) => p.id)).size).toBe(7)
      for (const k of ['trivia', 'themed', 'character'] as const) {
        expect(picks.filter((p) => p.kind === k)).toHaveLength(DAILY_QUOTAS[k])
      }
    }
  })
  it('is deterministic', () => {
    expect(pickDailyBalanced(BANK, 9).map((p) => p.id)).toEqual(pickDailyBalanced(BANK, 9).map((p) => p.id))
  })
})

describe('daily selection', () => {
  it('is deterministic and returns 7 distinct prompts', () => {
    const a = pickDaily(BANK, 5)
    const b = pickDaily(BANK, 5)
    expect(a.map((p) => p.id)).toEqual(b.map((p) => p.id))
    expect(a).toHaveLength(7)
    expect(new Set(a.map((p) => p.id)).size).toBe(7)
  })
  it('does not repeat a prompt within one cycle', () => {
    const perCycle = Math.floor(BANK.length / 7)
    const seen = new Set<string>()
    for (let day = 1; day <= perCycle; day++) for (const p of pickDaily(BANK, day)) seen.add(p.id)
    expect(seen.size).toBe(perCycle * 7)
  })
  it('numbers days from launch', () => {
    expect(dayInfo(new Date('2026-12-10T05:00:00Z')).day).toBe(1)
    expect(dayInfo(new Date('2026-12-11T00:00:01Z')).day).toBe(2)
    expect(dayInfo(new Date('2026-12-01T00:00:00Z')).day).toBe(1)
  })
})

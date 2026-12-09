// Tiny synthesized sound effects (Web Audio) — no audio files, no licensing.
// Browsers only allow audio after a user gesture, so the context is created lazily on first use.
import type { Tier } from '../shared/tiers'
import type { Theme } from './types'

let ctx: AudioContext | null = null
let muted = false
let pitch = 1 // villain theme plays everything lower and heavier

export function setMuted(m: boolean) {
  muted = m
}
export function setSfxTheme(t: Theme) {
  pitch = t === 'villain' ? 0.75 : 1
}

function ac(): AudioContext | null {
  if (muted) return null
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!C) return null
    try {
      ctx = new C()
    } catch {
      return null
    }
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0, slideTo?: number) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq * pitch, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo * pitch, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g).connect(c.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

function noise(dur: number, gain: number, delay = 0, cutoff = 1800) {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + delay
  const len = Math.floor(c.sampleRate * dur)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = c.createBufferSource()
  src.buffer = buf
  const filter = c.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = cutoff * pitch
  const g = c.createGain()
  g.gain.setValueAtTime(gain, t0)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(filter).connect(g).connect(c.destination)
  src.start(t0)
}

export const sfx = {
  /** Soft click for UI buttons / theme switch. */
  click() {
    tone(520, 0.06, 'square', 0.05)
  },
  /** Game start: rising whoosh. */
  start() {
    tone(180, 0.35, 'sawtooth', 0.07, 0, 720)
    noise(0.3, 0.08, 0, 3000)
  },
  /** Timer tick for the last seconds. */
  tick(urgent = false) {
    tone(urgent ? 1100 : 880, 0.05, 'square', 0.05)
  },
  /** Invalid / unrecognised answer. */
  buzz() {
    tone(150, 0.28, 'sawtooth', 0.09, 0, 90)
  },
  /** Scored answer — the higher the tier, the bigger the hit. */
  hit(tier: Tier) {
    if (tier === 0) return this.buzz()
    noise(0.12 + tier * 0.03, 0.1 + tier * 0.03, 0, 900 + tier * 500)
    const base = 300 + tier * 40
    tone(base, 0.12, 'square', 0.07)
    if (tier >= 2) tone(base * 1.25, 0.12, 'square', 0.07, 0.09)
    if (tier >= 3) tone(base * 1.5, 0.16, 'square', 0.07, 0.18)
    if (tier >= 4) {
      tone(220, 0.5, 'sawtooth', 0.08, 0.1, 880) // power-up sweep
      noise(0.35, 0.16, 0.12, 4000)
    }
    if (tier >= 5) {
      tone(base * 2, 0.6, 'triangle', 0.1, 0.3)
      tone(base * 2.5, 0.6, 'triangle', 0.08, 0.3)
      tone(base * 3, 0.7, 'triangle', 0.08, 0.3)
    }
  },
  /** Final result fanfare, scaled by how well the player did (0..1). */
  finish(quality: number) {
    const notes = quality > 0.6 ? [523, 659, 784, 1047] : quality > 0.3 ? [440, 523, 659] : [392, 440]
    notes.forEach((f, i) => tone(f, 0.22, 'square', 0.07, i * 0.13))
  },
}

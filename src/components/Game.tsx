import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Logo from './Logo'
import { checkAnswer } from '../lib/api'
import { sfx } from '../lib/sfx'
import {
  MAX_SCORE,
  TIER_NAMES,
  type DailyResponse,
} from '../shared/tiers'
import type { RoundResult } from '../lib/types'

// Manga sound-effect lettering that pops beside the tier name
const IMPACT_SFX: Record<number, string> = { 0: 'シーン…', 1: 'ペチッ', 2: 'ビシッ!', 3: 'ズバッ!!', 4: 'ドォン!!', 5: 'ゴゴゴゴ!!' }

interface Props {
  daily: DailyResponse
  initialResults: RoundResult[]
  initialStartedAt?: number
  onProgress: (results: RoundResult[], promptStartedAt: number) => void
  onFinish: (results: RoundResult[]) => void
}

const REVEAL_MS = 2000

export default function Game({ daily, initialResults, initialStartedAt, onProgress, onFinish }: Props) {
  const total = daily.prompts.length
  const secs = daily.secondsPerPrompt

  const [results, setResults] = useState<RoundResult[]>(initialResults)
  const [idx, setIdx] = useState(initialResults.length)
  const [phase, setPhase] = useState<'ask' | 'reveal'>('ask')
  const [input, setInput] = useState('')
  const [remaining, setRemaining] = useState(secs)
  const [last, setLast] = useState<RoundResult | null>(null)
  const [netError, setNetError] = useState(false)

  const prompt = daily.prompts[idx]
  const inputRef = useRef<HTMLInputElement>(null)
  const valueRef = useRef('')
  const startRef = useRef<number>(initialStartedAt ?? Date.now())
  const busyRef = useRef(false)
  const resultsRef = useRef(results)
  resultsRef.current = results
  const lastTickRef = useRef(-1)
  const advanceTimer = useRef<number | null>(null)

  const score = useMemo(() => results.reduce((a, r) => a + r.points, 0), [results])

  // Start (or resume) the timer for each prompt.
  useEffect(() => {
    if (idx >= total) return
    const resumed = idx === initialResults.length && initialStartedAt !== undefined
    startRef.current = resumed ? initialStartedAt! : Date.now()
    onProgress(resultsRef.current, startRef.current)
    lastTickRef.current = -1
    setPhase('ask')
    setInput('')
    valueRef.current = ''
    setRemaining(secs)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx])

  useEffect(() => {
    if (phase === 'ask') inputRef.current?.focus()
  }, [phase, idx])

  const advance = useCallback(
    (all: RoundResult[]) => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current)
      advanceTimer.current = null
      if (all.length >= total) onFinish(all)
      else setIdx(all.length)
    },
    [onFinish, total],
  )

  const submit = useCallback(
    async (timedOut: boolean) => {
      if (busyRef.current || !prompt) return
      const text = valueRef.current.trim()
      // An accidental Enter on an empty box shouldn't burn the round; only the timer may submit nothing.
      if (!text && !timedOut) return
      busyRef.current = true
      let result: RoundResult
      if (!text) {
        result = {
          promptId: prompt.id, series: prompt.series, text: prompt.text,
          answer: '', valid: false, tier: 0, points: 0, timedOut,
        }
      } else {
        try {
          setNetError(false)
          const r = await checkAnswer(prompt.id, text)
          result = {
            promptId: prompt.id, series: prompt.series, text: prompt.text,
            answer: text, valid: r.valid, tier: r.tier, points: r.points, canonical: r.canonical, timedOut,
          }
        } catch {
          if (!timedOut) {
            // Network hiccup: let the player retry without losing their prompt.
            setNetError(true)
            busyRef.current = false
            return
          }
          result = {
            promptId: prompt.id, series: prompt.series, text: prompt.text,
            answer: text, valid: false, tier: 0, points: 0, timedOut,
          }
        }
      }
      const next = [...resultsRef.current, result]
      setResults(next)
      setLast(result)
      setPhase('reveal')
      sfx.hit(result.tier)
      onProgress(next, Date.now())
      busyRef.current = false
      advanceTimer.current = window.setTimeout(() => advance(next), REVEAL_MS)
    },
    [advance, onProgress, prompt],
  )

  // Countdown. Uses wall-clock so a refresh (or a throttled background tab) can't stretch the time.
  useEffect(() => {
    if (phase !== 'ask') return
    const id = window.setInterval(() => {
      const left = secs - (Date.now() - startRef.current) / 1000
      setRemaining(Math.max(0, left))
      const whole = Math.ceil(left)
      if (left <= 5 && left > 0 && whole !== lastTickRef.current) {
        lastTickRef.current = whole
        sfx.tick(left <= 3)
      }
      if (left <= 0) {
        window.clearInterval(id)
        void submit(true)
      }
    }, 100)
    return () => window.clearInterval(id)
  }, [phase, idx, secs, submit])

  useEffect(
    () => () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current)
    },
    [],
  )

  if (!prompt) return null

  const urgent = remaining <= 5
  const impactTier = phase === 'reveal' && last ? last.tier : 0

  return (
    <main className={`screen game${impactTier >= 4 ? ' shake' : ''}`} data-impact={impactTier}>
      {phase === 'reveal' && impactTier >= 3 && <div key={idx} className="speedflash" aria-hidden="true" />}

      <header className="hud">
        <Logo small />
        <div className="power" aria-label={`Power ${score} of ${MAX_SCORE}`}>
          <span className="power-label">POWER</span>
          <span className="power-num">{score}</span>
          <span className="power-bar">
            <span className="power-fill" style={{ width: `${(score / MAX_SCORE) * 100}%` }} />
          </span>
        </div>
      </header>

      <ol className="pips" aria-label="Progress">
        {daily.prompts.map((p, i) => {
          const r = results[i]
          const cls = r ? `pip tier-${r.tier}` : i === idx ? 'pip current' : 'pip'
          return <li key={p.id} className={cls} />
        })}
      </ol>

      <section className="prompt-card cut-br" aria-live="polite">
        <p className="prompt-meta">
          <span>
            Round {idx + 1} / {total}
          </span>
          <span className="series-badge">{prompt.series}</span>
        </p>
        <h1 className="prompt-text">{prompt.text}</h1>

        <div className={`timer${urgent ? ' urgent' : ''}`} role="timer" aria-label="Time left">
          <span className="timer-bar">
            <span className="timer-fill" style={{ width: `${(remaining / secs) * 100}%` }} />
          </span>
          <span className="timer-num">{Math.ceil(remaining)}</span>
        </div>

        {phase === 'reveal' && last ? (
          <div
            className={`reveal tier-${last.tier}`}
            onClick={() => advance(resultsRef.current)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && advance(resultsRef.current)}
          >
            <div className="reveal-burst" key={`b${idx}`} aria-hidden="true" />
            <div className="reveal-sfx" key={`s${idx}`} aria-hidden="true">{IMPACT_SFX[last.tier]}</div>
            <div className="reveal-tier" key={idx}>{TIER_NAMES[last.tier]}</div>
            <div className="reveal-points">{last.points > 0 ? `+${last.points}` : '0'}</div>
            <div className="reveal-name">
              {last.valid
                ? last.canonical
                : !last.answer
                  ? 'Time ran out!'
                  : `“${last.answer}” isn't in the database`}
            </div>
            <div className="reveal-hint">tap to continue</div>
          </div>
        ) : (
          <form
            className="answer-form"
            onSubmit={(e) => {
              e.preventDefault()
              void submit(false)
            }}
          >
            <input
              ref={inputRef}
              className="answer-input"
              value={input}
              maxLength={60}
              placeholder="Type an answer…"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="words"
              spellCheck={false}
              enterKeyHint="send"
              aria-label="Your answer"
              onChange={(e) => {
                setInput(e.target.value)
                valueRef.current = e.target.value
              }}
            />
            <button type="submit" className="btn-strike">STRIKE</button>
          </form>
        )}
        {netError && <p className="net-error">Couldn't reach the server — hit STRIKE to retry.</p>}
      </section>
    </main>
  )
}

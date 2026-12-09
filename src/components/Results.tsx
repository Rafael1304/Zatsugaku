import { useEffect, useState } from 'react'
import Logo from './Logo'
import {
  MAX_SCORE,
  TIER_EMOJI,
  TIER_NAMES,
  rankFor,
} from '../shared/tiers'
import type { RoundResult } from '../lib/types'

interface Props {
  day: number
  results: RoundResult[]
  streak: number
}

function msToNext(): number {
  const now = new Date()
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
  return next - now.getTime()
}
function fmt(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}:${m}:${sec}`
}

export default function Results({ day, results, streak }: Props) {
  const total = results.reduce((a, r) => a + r.points, 0)
  const rank = rankFor(total)
  const [left, setLeft] = useState(msToNext())
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  useEffect(() => {
    const id = setInterval(() => setLeft(msToNext()), 1000)
    return () => clearInterval(id)
  }, [])

  const shareText =
    `雑 ZATSUGAKU #${day} — ${total}/${MAX_SCORE} · ${rank}\n` +
    results.map((r) => TIER_EMOJI[r.tier]).join('') +
    `\n${window.location.origin}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    setTimeout(() => setCopied('idle'), 2200)
  }

  return (
    <main className="screen results">
      <Logo small />
      <section className="panel p-score cut-tr">
        <p className="eyebrow">Daily #{day} complete</p>
        <div className="big-score">
          <span className="big-num">{total}</span>
          <span className="big-of">/ {MAX_SCORE}</span>
        </div>
        <p className="rank">{rank}</p>
        {streak > 1 && <p className="streak">🔥 {streak} day streak</p>}
      </section>

      <ol className="breakdown">
        {results.map((r, i) => (
          <li key={r.promptId} className={`row tier-${r.tier}`}>
            <span className="row-n">{i + 1}</span>
            <span className="row-body">
              <span className="row-prompt">{r.text}</span>
              <span className="row-answer">
                {r.timedOut && !r.answer ? 'Time ran out' : r.canonical ?? (r.answer || '—')}
              </span>
            </span>
            <span className="row-score">
              <span className={`chip tier-${r.tier}`}>{TIER_NAMES[r.tier]}</span>
              <b>+{r.points}</b>
            </span>
          </li>
        ))}
      </ol>

      <pre className="share-preview" aria-label="Share text">{shareText}</pre>
      <button type="button" className="btn-primary" onClick={copy}>
        {copied === 'ok' ? 'COPIED!' : copied === 'fail' ? 'COPY FAILED — SELECT TEXT ABOVE' : 'COPY RESULT'}
      </button>

      <p className="next">
        Next battle in <b>{fmt(left)}</b>
      </p>
    </main>
  )
}

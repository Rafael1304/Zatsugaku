import Logo from './Logo'
import { PROMPTS_PER_DAY, SECONDS_PER_PROMPT, TIER_NAMES, type Tier } from '../shared/tiers'

interface Props {
  day: number
  streak: number
  resuming: boolean
  onBegin: () => void
}

const LEGEND: Tier[] = [1, 2, 3, 4, 5]

export default function Landing({ day, streak, resuming, onBegin }: Props) {
  return (
    <main className="screen landing">
      <Logo />
      <p className="tagline">
        {PROMPTS_PER_DAY} prompts · {SECONDS_PER_PROMPT} seconds each.
        <br />
        The rarer your answer, the harder it hits.
      </p>

      <div className="daily-chip">
        <span>Daily #{day}</span>
        {streak > 0 && <span className="streak">🔥 {streak} day streak</span>}
      </div>

      <button type="button" className="btn-primary" onClick={onBegin}>
        {resuming ? 'RESUME BATTLE' : 'BEGIN BATTLE'}
      </button>

      <section className="howto" aria-label="How to play">
        <h2>How it works</h2>
        <p>
          Every prompt has lots of right answers. Obvious ones barely scratch the enemy — deep cuts land
          critical hits. Type one answer per prompt before the clock runs out.
        </p>
        <ul className="tier-legend">
          {LEGEND.map((t) => (
            <li key={t} className={`chip tier-${t}`}>
              {TIER_NAMES[t]}
            </li>
          ))}
        </ul>
        <p className="fine">A new set drops every day at 00:00 UTC. Same prompts for everyone.</p>
      </section>
    </main>
  )
}

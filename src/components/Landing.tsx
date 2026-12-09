import Logo from './Logo'
import { PROMPTS_PER_DAY, SECONDS_PER_PROMPT, TIER_NAMES, type Tier } from '../shared/tiers'

interface Props {
  day: number
  streak: number
  resuming: boolean
  /** Today's daily is already complete */
  finished: boolean
  onBegin: () => void
  onViewResult: () => void
}

const LEGEND: Tier[] = [1, 2, 3, 4, 5]

export default function Landing({ day, streak, resuming, finished, onBegin, onViewResult }: Props) {
  return (
    <main className="screen landing">
      <section className="panel p-title cut-br">
        <Logo />
      </section>

      <section className="panel p-action cut-tl">
        <p className="tagline">
          {PROMPTS_PER_DAY} prompts · {SECONDS_PER_PROMPT} seconds each.
          <br />
          The rarer your answer, the harder it hits.
        </p>

        <div className="daily-chip">
          <span className="chapter" aria-hidden="true">第{day}話</span>
          <span>Daily #{day}</span>
          {streak > 0 && <span className="streak">🔥 {streak} day streak</span>}
        </div>

        <div className="cta">
          <span className="cta-burst" aria-hidden="true" />
          <button type="button" className="btn-primary" onClick={finished ? onViewResult : onBegin}>
            {finished ? "VIEW TODAY'S RESULT" : resuming ? 'RESUME BATTLE' : 'BEGIN BATTLE'}
          </button>
        </div>
      </section>

      <ul className="modes" aria-label="Game modes">
        <li className="mode on">
          <b>Daily</b>
          <span>{finished ? 'Done for today' : 'Play now'}</span>
        </li>
        <li className="mode soon" aria-disabled="true">
          <b>Unlimited</b>
          <span>Soon</span>
        </li>
        <li className="mode soon" aria-disabled="true">
          <b>Versus</b>
          <span>Soon</span>
        </li>
      </ul>

      <section className="howto cut-bl" aria-label="How to play">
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

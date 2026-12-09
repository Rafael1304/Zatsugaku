import type { Theme } from '../lib/types'

interface Props {
  theme: Theme
  muted: boolean
  onTheme: (t: Theme) => void
  onMuted: (m: boolean) => void
  /** When set, a Home button is shown on the left. */
  onHome?: () => void
}

// Hero / Villain / Ink (black & white) switcher + mute toggle, shown on every screen.
export default function Controls({ theme, muted, onTheme, onMuted, onHome }: Props) {
  return (
    <div className="controls">
      {onHome && (
        <button type="button" className="home-btn" onClick={onHome} aria-label="Back to home">
          ← Home
        </button>
      )}
      <div className="theme-switch" role="group" aria-label="Theme">
        <button
          type="button"
          className={theme === 'hero' ? 'on' : ''}
          aria-pressed={theme === 'hero'}
          onClick={() => onTheme('hero')}
        >
          Hero
        </button>
        <button
          type="button"
          className={theme === 'villain' ? 'on' : ''}
          aria-pressed={theme === 'villain'}
          onClick={() => onTheme('villain')}
        >
          Villain
        </button>
        <button
          type="button"
          className={theme === 'ink' ? 'on' : ''}
          aria-pressed={theme === 'ink'}
          onClick={() => onTheme('ink')}
        >
          Ink
        </button>
      </div>
      <button
        type="button"
        className="icon-btn"
        aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
        aria-pressed={muted}
        onClick={() => onMuted(!muted)}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}

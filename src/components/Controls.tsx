import type { Brightness, Theme } from '../lib/types'

interface Props {
  theme: Theme
  muted: boolean
  onTheme: (t: Theme) => void
  onMuted: (m: boolean) => void
  brightness: Brightness
  onBrightness: (b: Brightness) => void
  /** When set, a Home button is shown on the left. */
  onHome?: () => void
}

// Hero / Villain / Ink (black & white) switcher + mute toggle, shown on every screen.
const NEXT: Record<Brightness, Brightness> = { dim: 'normal', normal: 'bright', bright: 'dim' }
const GLYPH: Record<Brightness, string> = { dim: '🌙', normal: '☀️', bright: '🔆' }
const LABEL: Record<Brightness, string> = { dim: 'Dim', normal: 'Normal', bright: 'Bright' }

export default function Controls({ theme, muted, onTheme, onMuted, brightness, onBrightness, onHome }: Props) {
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
        aria-label={`Brightness: ${LABEL[brightness]}. Tap to change`}
        title={`Brightness: ${LABEL[brightness]}`}
        data-testid="brightness"
        onClick={() => onBrightness(NEXT[brightness])}
      >
        {GLYPH[brightness]}
      </button>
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

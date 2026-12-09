import { useCallback, useEffect, useState } from 'react'
import Controls from './components/Controls'
import Game from './components/Game'
import Landing from './components/Landing'
import Results from './components/Results'
import { fetchDaily } from './lib/api'
import { sfx, setMuted as setSfxMuted, setSfxTheme } from './lib/sfx'
import { bumpStreak, loadBrightness, loadGame, loadMuted, loadStreak, loadTheme, saveBrightness, saveGame, saveMuted, saveTheme } from './lib/storage'
import type { Brightness, RoundResult, Theme } from './lib/types'
import type { DailyResponse } from './shared/tiers'
import { MAX_SCORE } from './shared/tiers'

type Phase = 'loading' | 'error' | 'landing' | 'playing' | 'results'

export default function App() {
  const [theme, setTheme] = useState<Theme>(loadTheme)
  const [muted, setMuted] = useState<boolean>(loadMuted)
  const [brightness, setBrightness] = useState<Brightness>(loadBrightness)
  const [phase, setPhase] = useState<Phase>('loading')
  const [daily, setDaily] = useState<DailyResponse | null>(null)
  const [results, setResults] = useState<RoundResult[]>([])
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined)
  const [streak, setStreak] = useState(loadStreak().streak)
  const [finished, setFinished] = useState(false)

  // Theme + mute are applied to the document / sound engine and persisted.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    saveTheme(theme)
    setSfxTheme(theme)
  }, [theme])
  useEffect(() => {
    document.documentElement.dataset.brightness = brightness
    saveBrightness(brightness)
  }, [brightness])
  useEffect(() => {
    setSfxMuted(muted)
    saveMuted(muted)
  }, [muted])

  const load = useCallback(async () => {
    setPhase('loading')
    try {
      const d = await fetchDaily()
      setDaily(d)
      const saved = loadGame(d.day)
      if (saved?.done) {
        setResults(saved.results)
        setFinished(true)
        setPhase('results')
      } else {
        setResults(saved?.results ?? [])
        setStartedAt(saved?.promptStartedAt)
        setPhase('landing')
      }
    } catch {
      setPhase('error')
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const onProgress = useCallback(
    (r: RoundResult[], promptStartedAt: number) => {
      if (!daily) return
      saveGame({ day: daily.day, results: r, done: false, promptStartedAt })
    },
    [daily],
  )

  const onFinish = useCallback(
    (r: RoundResult[]) => {
      if (!daily) return
      saveGame({ day: daily.day, results: r, done: true })
      setStreak(bumpStreak(daily.day))
      setResults(r)
      setFinished(true)
      setPhase('results')
      const total = r.reduce((a, x) => a + x.points, 0)
      sfx.finish(total / MAX_SCORE)
    },
    [daily],
  )

  // Back to the landing screen. A round in progress keeps its wall-clock timer, so leaving doesn't pause it.
  const goHome = useCallback(() => {
    if (!daily) return
    const saved = loadGame(daily.day)
    if (saved && !saved.done && saved.results.length >= daily.prompts.length) {
      // Left during the last reveal: the daily is actually complete.
      onFinish(saved.results)
      setPhase('landing')
      return
    }
    setResults(saved?.results ?? [])
    setStartedAt(saved?.promptStartedAt)
    setPhase('landing')
  }, [daily, onFinish])

  let body
  if (phase === 'loading') {
    body = <main className="screen center"><p className="loading">Charging up…</p></main>
  } else if (phase === 'error' || !daily) {
    body = (
      <main className="screen center">
        <p>Couldn't load today's battle.</p>
        <button type="button" className="btn-primary" onClick={() => void load()}>TRY AGAIN</button>
      </main>
    )
  } else if (phase === 'landing') {
    body = (
      <Landing
        day={daily.day}
        streak={streak}
        resuming={results.length > 0 && !finished}
        finished={finished}
        onBegin={() => {
          sfx.start()
          setPhase('playing')
        }}
        onViewResult={() => setPhase('results')}
      />
    )
  } else if (phase === 'playing') {
    body = (
      <Game
        daily={daily}
        initialResults={results}
        initialStartedAt={startedAt}
        onProgress={onProgress}
        onFinish={onFinish}
      />
    )
  } else {
    body = <Results day={daily.day} results={results} streak={streak} />
  }

  return (
    <div className="app">
      <div className="bg" aria-hidden="true" />
      <div className="sfx-layer" aria-hidden="true">
        <span className="sfx sfx-l">ゴゴゴゴゴ</span>
        <span className="sfx sfx-r">ドドドドド</span>
      </div>
      <div className="frame" aria-hidden="true" />
      <Controls
        theme={theme}
        muted={muted}
        onTheme={(t) => {
          setTheme(t)
          sfx.click()
        }}
        onMuted={setMuted}
        brightness={brightness}
        onBrightness={(b) => {
          setBrightness(b)
          sfx.click()
        }}
        onHome={phase === 'playing' || phase === 'results' ? goHome : undefined}
      />
      {body}
    </div>
  )
}

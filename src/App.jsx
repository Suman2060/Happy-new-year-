import { useEffect, useState } from 'react'
import './App.css'

const petals = Array.from({ length: 10 }, (_, index) => ({
  left: `${(index * 31 + 7) % 100}%`,
  top: `${(index * 23 + 4) % 72}%`,
  delay: `${(index % 5) * -1.6}s`,
  duration: `${9 + (index % 4) * 2}s`,
}))

const burstSparks = Array.from({ length: 28 }, (_, index) => {
  const angle = (index / 28) * Math.PI * 2
  const distance = 90 + (index % 4) * 25

  return {
    x: `${Math.cos(angle) * distance}px`,
    y: `${Math.sin(angle) * distance}px`,
    color: ['#ffe7a9', '#ffb9c9', '#a8ddf1', '#fff4dc'][index % 4],
    delay: `${(index % 5) * 0.025}s`,
  }
})

function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {burstSparks.map((spark, index) => (
        <span
          key={index}
          style={{
            '--spark-x': spark.x,
            '--spark-y': spark.y,
            '--spark-color': spark.color,
            '--spark-delay': spark.delay,
          }}
        />
      ))}
    </div>
  )
}

function App() {
  const [phase, setPhase] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'burst'
      : 'sky',
  )

  useEffect(() => {
    if (phase === 'burst') return undefined

    const timer = window.setTimeout(
      () => setPhase(phase === 'sky' ? 'launch' : 'burst'),
      phase === 'sky' ? 1000 : 1250,
    )
    return () => window.clearTimeout(timer)
  }, [phase])

  return (
    <main className="celebration" id="home">
      <picture className="scene-art" aria-hidden="true">
        <source media="(max-width: 600px)" srcSet="/city-river-night-mobile.svg" />
        <img className="city-scene" src="/city-river-night.svg" alt="" />
      </picture>
      <div className="scene-shade" aria-hidden="true" />
      <div className="river-glimmer" aria-hidden="true" />

      <div className="floating-petals" aria-hidden="true">
        {petals.map((petal, index) => (
          <span
            key={index}
            style={{
              left: petal.left,
              top: petal.top,
              '--petal-delay': petal.delay,
              '--petal-duration': petal.duration,
            }}
          />
        ))}
      </div>

      {phase === 'launch' && (
        <div className="sky-shot" aria-hidden="true">
          <span className="sky-shot__trail" />
          <span className="sky-shot__light" />
        </div>
      )}
      {phase === 'burst' && <Burst />}

      <header className="topline">
        <a className="wordmark" href="#home" aria-label="शुभ नयाँ वर्ष">
          <span className="wordmark__icon" aria-hidden="true">✳</span>
          <span className="wordmark__np" lang="ne">शुभ नयाँ वर्ष</span>
          <span className="wordmark__en">NEPAL</span>
        </a>
        <span className="edition">
          <span /> NEW YEAR 2027 · <span lang="ne">नेपाल</span>
        </span>
      </header>

      {phase === 'burst' && (
        <section className="greeting" id="greeting" aria-labelledby="greeting-title">
          <div className="greeting__inner">
            {/* <p className="greeting__eyebrow" lang="ne">शुभ नयाँ वर्ष · २०२७</p> */}
            <h1 className="greeting__title" id="greeting-title">
              <span className="greeting__happy">Happy</span>
              <span className="greeting__new">New Year</span>
              <span className="greeting__new">Miss </span>
             
            </h1>
            <div className="greeting__year" aria-label="2027">2027</div>
            <div className="greeting__divider" aria-hidden="true">
              <span />
              <i>✦</i>
              <span />
            </div>
        
          </div>
        </section>
      )}

      <footer className="footer">
        <span lang="ne">काठमाडौं · नेपाल</span>
        <span className="footer__center"><i /> HAPPY NEW YEAR 2027 <i /></span>
        <span className="footer__center"><i /> Created By: Suman Dongol <i /></span>
        <span lang="ne">१ जनवरी २०२७</span>
      </footer>
    </main>
  )
}

export default App

import { useEffect, useRef, useState } from 'react'
import type { DifficultyChoice } from '../types/quiz'
import { PRIZES, addPoints } from '../utils/points'

interface PrizeWheelProps {
  difficulty: DifficultyChoice
}

const COLOURS: Record<DifficultyChoice, string[]> = {
  easy: ['#22c55e', '#facc15', '#38bdf8', '#f472b6'],
  medium: ['#7c2ff0', '#ff4b8b', '#f59e0b', '#14b8a6', '#3b82f6'],
  hard: ['#b45309', '#7c2ff0', '#dc2626', '#0f766e'],
  all: ['#7c2ff0', '#ff4b8b', '#f59e0b', '#14b8a6', '#3b82f6'],
}

const LEVEL_NAME: Record<DifficultyChoice, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard', all: 'All Levels' }

// Confetti pieces are fixed up front (not random during render).
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i % 7) * 0.08,
  colour: ['#ffd93d', '#ff4b8b', '#7c2ff0', '#22c55e', '#38bdf8'][i % 5],
  rotate: (i * 53) % 360,
}))

const R = 120
const SPIN_MS = 4500

/** Point on the wheel edge at `deg` degrees clockwise from the top. */
const at = (deg: number, r = R) => {
  const rad = (deg * Math.PI) / 180
  return [r * Math.sin(rad), -r * Math.cos(rad)]
}

export default function PrizeWheel({ difficulty }: PrizeWheelProps) {
  const prizes = PRIZES[difficulty]
  const colours = COLOURS[difficulty]
  const seg = 360 / prizes.length
  const [rotation, setRotation] = useState(0)
  const [phase, setPhase] = useState<'ready' | 'spinning' | 'won'>('ready')
  const [won, setWon] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function spin() {
    if (phase !== 'ready') return
    const index = Math.floor(Math.random() * prizes.length)
    const jitter = (Math.random() - 0.5) * seg * 0.6
    const mid = index * seg + seg / 2
    // Turn 6 full times, then stop with the chosen segment under the pointer at the top.
    setRotation(360 * 6 + (360 - mid) + jitter)
    setPhase('spinning')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => {
      addPoints(prizes[index])
      setWon(prizes[index])
      setPhase('won')
    }, reduceMotion ? 300 : SPIN_MS + 200)
  }

  return (
    <section className={`card prize-card prize-card--${difficulty}`} aria-labelledby="prize-title">
      <h2 id="prize-title" className="prize-title">🎡 Prize Wheel unlocked!</h2>
      <p className="prize-subtitle">
        A perfect 10 out of 10! Spin the {LEVEL_NAME[difficulty]} wheel to win bonus points.
      </p>

      <div className="prize-wheel-wrap">
        <div className="prize-pointer" aria-hidden="true" />
        <svg
          className="prize-wheel"
          viewBox="-130 -130 260 260"
          aria-hidden="true"
          style={{
            transform: `rotate(${rotation}deg)`,
            transitionDuration: phase === 'ready' ? '0s' : `${SPIN_MS}ms`,
          }}
        >
          <circle r="128" fill="#fff" stroke="var(--primary-dk)" strokeWidth="6" />
          {prizes.map((p, i) => {
            const [x1, y1] = at(i * seg)
            const [x2, y2] = at((i + 1) * seg)
            const mid = i * seg + seg / 2
            return (
              <g key={p}>
                <path d={`M0,0 L${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2} Z`} fill={colours[i % colours.length]} stroke="#fff" strokeWidth="3" />
                <text
                  transform={`rotate(${mid}) translate(0 ${-R * 0.62})`}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="prize-label"
                >
                  +{p}
                </text>
              </g>
            )
          })}
          {Array.from({ length: prizes.length * 2 }, (_, i) => {
            const [x, y] = at(i * (seg / 2), 124)
            return <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" />
          })}
        </svg>
        <button
          className="prize-spin"
          onClick={spin}
          disabled={phase !== 'ready'}
          aria-label={phase === 'ready' ? 'Spin the prize wheel' : 'The wheel has been spun'}
        >
          {phase === 'ready' ? 'SPIN!' : phase === 'spinning' ? '…' : '★'}
        </button>
      </div>

      <div className="prize-result" role="status" aria-live="polite">
        {phase === 'won' && won !== null && (
          <>
            <div className="prize-confetti" aria-hidden="true">
              {CONFETTI.map((c, i) => (
                <span
                  key={i}
                  style={{ left: `${c.left}%`, animationDelay: `${c.delay}s`, background: c.colour, rotate: `${c.rotate}deg` }}
                />
              ))}
            </div>
            <p className="prize-won">+{won} points!</p>
            <p className="prize-won-sub">Added to your total. Amazing work! ⭐</p>
          </>
        )}
        {phase === 'ready' && <p className="prize-hint">Press SPIN to try your luck!</p>}
        {phase === 'spinning' && <p className="prize-hint">Round and round it goes…</p>}
      </div>
    </section>
  )
}

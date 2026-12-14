import { useEffect, useRef, useState } from 'react'
import type { DifficultyChoice } from '../types/quiz'
import { PRIZES, addPoints, type Slice } from '../utils/points'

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

/** Each slice's start and end angle (degrees clockwise from the top), sized by weight. */
function toArcs(slices: Slice[]) {
  const total = slices.reduce((t, s) => t + s.weight, 0)
  const ends = slices.map((_, i) => (slices.slice(0, i + 1).reduce((t, s) => t + s.weight, 0) / total) * 360)
  return slices.map((s, i) => {
    const start = i === 0 ? 0 : ends[i - 1]
    return { ...s, start, end: ends[i], mid: (start + ends[i]) / 2, size: ends[i] - start }
  })
}

type Arc = ReturnType<typeof toArcs>[number]

/** Picks a slice at random: bigger slices are more likely, matching what the wheel shows. */
function pickArc(arcs: Arc[]) {
  let r = Math.random() * arcs.reduce((t, a) => t + a.weight, 0)
  for (const a of arcs) {
    if (r < a.weight) return a
    r -= a.weight
  }
  return arcs[arcs.length - 1]
}

/** Total turn so the slice stops under the top pointer, with a little wobble inside the slice. */
function spinTo(arc: Arc) {
  const jitter = (Math.random() - 0.5) * arc.size * 0.6
  return 360 * 6 + (360 - arc.mid) + jitter
}

export default function PrizeWheel({ difficulty }: PrizeWheelProps) {
  const colours = COLOURS[difficulty]
  const arcs = toArcs(PRIZES[difficulty])
  const [rotation, setRotation] = useState(0)
  const [phase, setPhase] = useState<'ready' | 'spinning' | 'won'>('ready')
  const [won, setWon] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function spin() {
    if (phase !== 'ready') return
    const arc = pickArc(arcs)
    setRotation(spinTo(arc))
    setPhase('spinning')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => {
      if (arc.value > 0) addPoints(arc.value)
      setWon(arc.value)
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
          {arcs.map((a, i) => {
            const [x1, y1] = at(a.start)
            const [x2, y2] = at(a.end)
            const nothing = a.value === 0
            const small = a.size < 50
            return (
              <g key={i}>
                <path
                  d={`M0,0 L${x1},${y1} A${R},${R} 0 ${a.size > 180 ? 1 : 0} 1 ${x2},${y2} Z`}
                  fill={nothing ? '#cbd5e1' : colours[i % colours.length]}
                  stroke="#fff"
                  strokeWidth="3"
                />
                {nothing ? (
                  <text transform={`rotate(${a.mid}) translate(0 ${-R * 0.6})`} textAnchor="middle" className="prize-label prize-label--none">
                    <tspan x="0" dy="-0.2em">No</tspan>
                    <tspan x="0" dy="1.1em">points</tspan>
                  </text>
                ) : (
                  <text
                    transform={`rotate(${a.mid}) translate(0 ${-R * (small ? 0.7 : 0.62)})`}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`prize-label${small ? ' prize-label--small' : ''}`}
                  >
                    +{a.value}
                  </text>
                )}
              </g>
            )
          })}
          {arcs.map((a, i) => {
            const [x, y] = at(a.start, 124)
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
        {phase === 'won' && won !== null && won > 0 && (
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
        {phase === 'won' && won === 0 && (
          <>
            <p className="prize-none">No points this time 🙈</p>
            <p className="prize-won-sub">A perfect 10/10 is still brilliant. Get another 10/10 for another spin!</p>
          </>
        )}
        {phase === 'ready' && <p className="prize-hint">Press SPIN to try your luck!</p>}
        {phase === 'spinning' && <p className="prize-hint">Round and round it goes…</p>}
      </div>
    </section>
  )
}

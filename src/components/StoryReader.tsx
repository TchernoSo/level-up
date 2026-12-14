import { useEffect, useRef } from 'react'
import { ourStories } from '../data/our-stories'

interface StoryReaderProps {
  index: number
  onNavigate: (index: number) => void
  onBack: () => void
}

export default function StoryReader({ index, onNavigate, onBack }: StoryReaderProps) {
  const story = ourStories[index]
  const heading = useRef<HTMLHeadingElement>(null)

  // Start each story at the top, with focus on its title
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus()
  }, [index])

  if (!story) return null
  const prev = index > 0 ? index - 1 : null
  const next = index < ourStories.length - 1 ? index + 1 : null

  return (
    <article className="story-reader">
      <button className="btn btn-ghost story-back" onClick={onBack}>
        ← All stories
      </button>

      <header className="card story-header">
        <span className="story-header-emoji" aria-hidden="true">{story.emoji}</span>
        <span className="story-header-number">Story {story.number}</span>
        <h1 ref={heading} tabIndex={-1}>{story.title}</h1>
      </header>

      <section className="card story-section story-section--situation">
        <h2><span aria-hidden="true">📖</span> The situation</h2>
        {story.situation.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <section className="card story-section story-section--steps">
        <h2><span aria-hidden="true">✅</span> What I can do</h2>
        <ol className="story-steps">
          {story.steps.map((s, i) => (
            <li key={i}>
              <span className="story-step-do">{s.do}</span>
              <span className="story-step-why"><strong>Why?</strong> {s.why}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="card story-section story-section--why">
        <h2><span aria-hidden="true">💡</span> Why it matters</h2>
        <ul>
          {story.whyItMatters.map((w, i) => <li key={i}>{w}</li>)}
        </ul>
      </section>

      <section className="story-remember" aria-label="Remember">
        <span aria-hidden="true">⭐</span>
        <p><strong>Remember:</strong> {story.remember}</p>
      </section>

      <nav className="story-nav" aria-label="Other stories">
        <button className="btn btn-secondary" onClick={() => prev !== null && onNavigate(prev)} disabled={prev === null}>
          ← Previous
        </button>
        <button className="btn btn-primary" onClick={() => next !== null && onNavigate(next)} disabled={next === null}>
          Next story →
        </button>
      </nav>
    </article>
  )
}

import { ourStories, STORY_GOAL } from '../data/our-stories'

interface StoryLibraryProps {
  onOpen: (index: number) => void
  onBack: () => void
}

export default function StoryLibrary({ onOpen, onBack }: StoryLibraryProps) {
  const written = ourStories.length
  return (
    <div className="story-library">
      <div className="welcome-banner">
        <h1>📖 77 Social Stories</h1>
        <p>Our very own stories, written together. Pick one to read. There's no quiz, just read and think about it.</p>
      </div>

      <div className="story-progress" aria-label={`${written} of ${STORY_GOAL} stories written`}>
        <div className="story-progress-text">
          <strong>{written}</strong> of {STORY_GOAL} stories written
        </div>
        <div className="story-progress-bar" aria-hidden="true">
          <div className="story-progress-fill" style={{ width: `${Math.min(100, (written / STORY_GOAL) * 100)}%` }} />
        </div>
      </div>

      <ol className="story-list">
        {ourStories.map((s, i) => (
          <li key={s.number}>
            <button className="card story-list-item" onClick={() => onOpen(i)}>
              <span className="story-list-number" aria-hidden="true">{s.number}</span>
              <span className="story-list-emoji" aria-hidden="true">{s.emoji}</span>
              <span className="story-list-title">{s.title}</span>
              <span className="story-list-arrow" aria-hidden="true">›</span>
            </button>
          </li>
        ))}
      </ol>

      <button className="btn btn-ghost story-back" onClick={onBack}>
        ← Back to Social Stories
      </button>
    </div>
  )
}

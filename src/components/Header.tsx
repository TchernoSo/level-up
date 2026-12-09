import type { Screen } from '../types/quiz'
import { usePoints } from '../utils/points'

interface HeaderProps {
  screen: Screen
  topicName?: string
  onHome: () => void
}

export default function Header({ screen, topicName, onHome }: HeaderProps) {
  const showBack = screen !== 'home'
  const points = usePoints()

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <button
            className="header-brand"
            onClick={onHome}
            aria-label="Go to home page"
          >
            <div className="header-logo-block" aria-hidden="true">
              <span className="logo-level">LEVEL</span>
              <span className="logo-up">UP↑</span>
            </div>
            <span className="header-tagline">Level up your learning every day</span>
          </button>

          <div className="header-right">
            <span className="points-chip" aria-label={`Your points: ${points}`} key={points}>
              <span aria-hidden="true">⭐</span> {points.toLocaleString('en-GB')}
            </span>
          {showBack && (
            <button
              className="header-back"
              onClick={onHome}
              aria-label="Return to topic selection"
            >
              ← {topicName ? 'Topics' : 'Home'}
            </button>
          )}
          </div>
        </div>
      </div>
    </header>
  )
}

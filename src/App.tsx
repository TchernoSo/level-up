import { useState, useCallback } from 'react'
import './styles/global.css'

import type { Topic, Question, Mistake, Screen, DifficultyChoice } from './types/quiz'
import { topics } from './data/topics'
import { allQuestions } from './data/questions'
import { shuffle } from './utils/shuffle'
import { pickSessionQuestions } from './utils/sessionHistory'

import Header from './components/Header'
import TopicSelection from './components/TopicSelection'
import DifficultySelection from './components/DifficultySelection'
import QuizCard from './components/QuizCard'
import ResultsScreen from './components/ResultsScreen'
import MistakeReview from './components/MistakeReview'
import StoryLibrary from './components/StoryLibrary'
import StoryReader from './components/StoryReader'

const QUESTIONS_PER_SESSION = 10

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null)
  const [activeDifficulty, setActiveDifficulty] = useState<DifficultyChoice | null>(null)
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([])
  const [score, setScore] = useState(0)
  const [mistakes, setMistakes] = useState<Mistake[]>([])
  const [storyIndex, setStoryIndex] = useState(0)

  const chooseTopic = useCallback((topic: Topic) => {
    setActiveTopic(topic)
    setScreen('difficulty')
  }, [])

  const startQuiz = useCallback((topic: Topic, difficulty: DifficultyChoice) => {
    const pool = allQuestions.filter(
      (q) => q.topic === topic.id && (difficulty === 'all' || q.difficulty === difficulty)
    )
    const picked = pickSessionQuestions(pool, QUESTIONS_PER_SESSION, `${topic.id}:${difficulty}`, shuffle)
    // Shuffle the answer options every game, so the right answer's position can't be memorised
    const selected = picked.map((q) => (q.type === 'multiple-choice' ? { ...q, options: shuffle(q.options) } : q))
    setActiveTopic(topic)
    setActiveDifficulty(difficulty)
    setSessionQuestions(selected)
    setScore(0)
    setMistakes([])
    setScreen('quiz')
  }, [])

  const handleQuizComplete = useCallback((finalScore: number, finalMistakes: Mistake[]) => {
    setScore(finalScore)
    setMistakes(finalMistakes)
    setScreen('results')
  }, [])

  const handleTryAgain = useCallback(() => {
    if (activeTopic && activeDifficulty) startQuiz(activeTopic, activeDifficulty)
  }, [activeTopic, activeDifficulty, startQuiz])

  const goHome = useCallback(() => {
    setScreen('home')
    setActiveTopic(null)
    setActiveDifficulty(null)
    setSessionQuestions([])
    setScore(0)
    setMistakes([])
  }, [])

  const quizKey = activeTopic ? `${activeTopic.id}-${sessionQuestions[0]?.id ?? ''}` : ''

  return (
    <div className="app">
      <Header
        screen={screen}
        topicName={activeTopic?.name}
        onHome={goHome}
      />

      <main className="main-content" id="main">
        <div className="container">
          {screen === 'home' && (
            <TopicSelection topics={topics} onStart={chooseTopic} />
          )}

          {screen === 'difficulty' && activeTopic && (
            <DifficultySelection
              topic={activeTopic}
              questions={allQuestions.filter((q) => q.topic === activeTopic.id)}
              onSelect={(difficulty) => startQuiz(activeTopic, difficulty)}
              onOpenLibrary={activeTopic.id === 'social-stories' ? () => setScreen('library') : undefined}
            />
          )}

          {screen === 'quiz' && activeTopic && sessionQuestions.length > 0 && (
            <QuizCard
              key={quizKey}
              topicName={activeTopic.name}
              questions={sessionQuestions}
              onQuizComplete={handleQuizComplete}
            />
          )}

          {screen === 'results' && activeTopic && (
            <ResultsScreen
              score={score}
              total={sessionQuestions.length}
              topicName={activeTopic.name}
              difficulty={activeDifficulty ?? 'all'}
              mistakes={mistakes}
              onReviewMistakes={() => setScreen('mistakes')}
              onTryAgain={handleTryAgain}
              onHome={goHome}
            />
          )}

          {screen === 'library' && (
            <StoryLibrary
              onOpen={(i) => {
                setStoryIndex(i)
                setScreen('story')
              }}
              onBack={() => setScreen('difficulty')}
            />
          )}

          {screen === 'story' && (
            <StoryReader index={storyIndex} onNavigate={setStoryIndex} onBack={() => setScreen('library')} />
          )}

          {screen === 'mistakes' && activeTopic && (
            <MistakeReview
              mistakes={mistakes}
              topicName={activeTopic.name}
              onTryAgain={handleTryAgain}
              onHome={goHome}
            />
          )}
        </div>
      </main>
    </div>
  )
}

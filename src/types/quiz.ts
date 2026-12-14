import type { FaceName } from '../data/faces'

export type Subject = 'English' | 'Maths' | 'Social Skills'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type DifficultyChoice = Difficulty | 'all'

export interface Topic {
  id: string
  subject: Subject
  name: string
  description: string
  emoji: string
}

interface BaseQuestion {
  id: string
  subject: Subject
  topic: string
  subTopic: string
  difficulty: Difficulty
  hint: string
  explanation: string
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice'
  question: string
  /** Story-style questions: a short title shown above the scenario (sentence), with the question asked after it. */
  title?: string
  sentence?: string
  /** Feelings Faces: the cartoon face to show with the question. */
  face?: FaceName
  options: string[]
  correctAnswer: string
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching'
  question: string
  matches: Array<{ left: string; right: string }>
}

export type Question = MultipleChoiceQuestion | MatchingQuestion

export interface Mistake {
  question: Question
  userAnswer: string
}

export type Screen = 'home' | 'difficulty' | 'quiz' | 'results' | 'mistakes' | 'library' | 'story'

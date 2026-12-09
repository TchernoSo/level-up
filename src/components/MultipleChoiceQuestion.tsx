import type { MultipleChoiceQuestion as MCQ } from '../types/quiz'
import FeelingFace from './FeelingFace'

interface MultipleChoiceQuestionProps {
  question: MCQ
  selectedAnswer: string | null
  answered: boolean
  onAnswer: (answer: string) => void
}

export default function MultipleChoiceQuestion({
  question,
  selectedAnswer,
  answered,
  onAnswer,
}: MultipleChoiceQuestionProps) {
  return (
    <div>
      {question.title ? (
        <>
          <h3 className="story-title">{question.title}</h3>
          {question.sentence && <p className="story-scenario">{question.sentence}</p>}
          {question.face && <FeelingFace name={question.face} />}
          <p className="question-text story-question">{question.question}</p>
        </>
      ) : (
        <>
          <p className="question-text">{question.question}</p>
          {question.face && <FeelingFace name={question.face} />}
          {question.sentence && (
            <blockquote className="question-sentence">{question.sentence}</blockquote>
          )}
        </>
      )}

      <div className="options-grid" role="group" aria-label="Answer options">
        {question.options.map((option) => {
          let stateClass = ''
          if (answered) {
            if (option === question.correctAnswer) stateClass = 'correct'
            else if (option === selectedAnswer) stateClass = 'wrong'
          }

          return (
            <button
              key={option}
              className={`btn-option ${stateClass}`}
              onClick={() => !answered && onAnswer(option)}
              disabled={answered}
              aria-pressed={selectedAnswer === option}
              aria-label={`${option}${answered && option === question.correctAnswer ? ' — correct answer' : ''}${answered && option === selectedAnswer && option !== question.correctAnswer ? ' — your answer, not correct' : ''}`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

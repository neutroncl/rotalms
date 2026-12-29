'use client'

import { useEffect, useState } from 'react'

import {
  listQuizzes,
  type ApiQuiz,
  type ApiQuizQuestion,
} from '@/lib/api/quizzes'

import QuizReview, {
  type QuizQuestion,
  type QuizQuestionType,
} from './quiz-review'

export interface QuizReviewLoaderProps {
  /** Optional quiz id from the query string (`/quiz/review?quiz=3`). */
  quizId?: string
}

function optionLetter(index: number): string {
  return String.fromCharCode(65 + index)
}

function mapApiQuestion(
  question: ApiQuizQuestion,
  index: number
): QuizQuestion {
  const answers = question.answers ?? []
  const allImages =
    answers.length > 0 && answers.every((answer) => Boolean(answer.picture))

  let type: QuizQuestionType = 'text'
  if (allImages) {
    type = 'image-list'
  } else if (question.picture) {
    type = 'text-with-thumb'
  }

  return {
    id: `quiz-question-${question.id}`,
    number: index + 1,
    type,
    thumb: question.picture ?? undefined,
    title: question.title,
    helper: question.description ?? '',
    options: answers.map((answer, answerIndex) => ({
      letter: optionLetter(answerIndex),
      label: answer.title,
      image: answer.picture ?? undefined,
    })),
    // The public quiz API never exposes which answer is correct and there is
    // no attempt endpoint yet, so no option is pre-selected.
    selectedLetter: '',
  }
}

/**
 * Loads public quizzes (`GET /v1/quiz/quizzes/`) and renders the first quiz
 * (or `?quiz=<id>`) with the Figma `QuizReview` component. Falls back to the
 * built-in demo quiz when the API has no quizzes or the request fails.
 */
export default function QuizReviewLoader({ quizId }: QuizReviewLoaderProps) {
  const [quiz, setQuiz] = useState<ApiQuiz | null>(null)

  useEffect(() => {
    let cancelled = false

    listQuizzes()
      .then((quizzes) => {
        if (cancelled || quizzes.length === 0) return
        const selected = quizId
          ? quizzes.find((item) => String(item.id) === quizId) ?? quizzes[0]
          : quizzes[0]
        setQuiz(selected)
      })
      .catch(() => {
        // Keep the Figma demo quiz when the API is unavailable.
      })

    return () => {
      cancelled = true
    }
  }, [quizId])

  const questions = quiz?.questions?.length
    ? quiz.questions.map(mapApiQuestion)
    : undefined

  if (!quiz || !questions) {
    return <QuizReview />
  }

  const total = String(questions.length)

  return (
    <QuizReview
      questions={questions}
      totalQuestions={total}
      answered='0'
      scorePercent='0%'
      correctCount='0'
      wrongCount='0'
      skippedCount={total}
    />
  )
}

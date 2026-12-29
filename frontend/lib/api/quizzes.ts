import { apiFetch, apiFetchAllPages } from './browser'
import { ENDPOINTS } from './endpoints'

export interface ApiQuizAnswer {
  id: number
  title: string
  picture?: string | null
}

export interface ApiQuizQuestion {
  id: number
  title: string
  description?: string | null
  picture?: string | null
  answers: ApiQuizAnswer[]
}

export interface ApiQuiz {
  id: number
  title: string
  picture?: string | null
  random?: boolean
  store_answers?: boolean
  single_attempt?: boolean
  pass_score?: number | null
  questions: ApiQuizQuestion[]
}

export async function listQuizzes(signal?: AbortSignal): Promise<ApiQuiz[]> {
  const page = await apiFetchAllPages<ApiQuiz>(
    ENDPOINTS.QUIZ.GET_ALL_QUIZZES.path,
    { signal }
  )
  return page.results
}

export function getQuiz(quizId: number | string, signal?: AbortSignal): Promise<ApiQuiz> {
  return apiFetch<ApiQuiz>(
    ENDPOINTS.QUIZ.GET_QUIZ_BY_ID.path({ id: Number(quizId) }),
    { signal }
  )
}

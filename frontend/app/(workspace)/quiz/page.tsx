import QuizPlay from '@/components/courses/quiz-play'

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<{ quiz?: string }>
}) {
  const { quiz } = await searchParams

  return <QuizPlay quizId={quiz} />
}

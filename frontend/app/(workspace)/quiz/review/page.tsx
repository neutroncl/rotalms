import QuizReviewLoader from '@/components/courses/quiz-review-loader'

export default async function QuizReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ quiz?: string }>
}) {
  const { quiz } = await searchParams

  return <QuizReviewLoader quizId={quiz} />
}

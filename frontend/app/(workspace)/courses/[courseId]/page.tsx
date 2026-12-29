import CourseDetailLoader from '@/components/courses/course-detail-loader'
import { type CourseDetailVariant } from '@/components/courses/course-detail'

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>
  searchParams: Promise<{ view?: string; related?: string }>
}) {
  const { courseId } = await params
  const { view, related } = await searchParams
  const variant: CourseDetailVariant = view === 'enrolled' ? 'enrolled' : 'preview'

  return (
    <CourseDetailLoader
      slug={decodeURIComponent(courseId)}
      variant={variant}
      showRelated={variant === 'preview' && related !== '0'}
    />
  )
}

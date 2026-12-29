import CourseDetail, {
  type CourseDetailVariant,
} from '@/components/courses/course-detail'

export default async function CoursePage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; related?: string }>
}) {
  const { view, related } = await searchParams
  const variant: CourseDetailVariant = view === 'enrolled' ? 'enrolled' : 'preview'

  return (
    <CourseDetail
      variant={variant}
      showRelated={variant === 'preview' && related !== '0'}
    />
  )
}

'use client'

import { useEffect, useState } from 'react'

import {
  formatCoursePrice,
  listAllCourses,
  type ApiCourse,
} from '@/lib/api/courses'

import CourseDetail, { type CourseDetailVariant } from './course-detail'
import type { RelatedCourse } from './related-courses-section'

export interface CourseDetailLoaderProps {
  /** Course slug from the route (`/courses/[courseId]`). */
  slug: string
  variant?: CourseDetailVariant
  showRelated?: boolean
}

const FALLBACK_IMAGE = '/images/figma/course-uiux.jpg'

function toRelatedCourse(course: ApiCourse): RelatedCourse {
  return {
    id: course.slug,
    title: course.title ?? course.slug,
    price: formatCoursePrice(course.price) ?? '',
    image: course.picture ?? FALLBACK_IMAGE,
  }
}

/**
 * Loads the public course catalogue (`GET /v1/course/list/`) and feeds the
 * matching course (by slug) into the Figma `CourseDetail` component. When the
 * catalogue is empty or the slug is unknown the component keeps its built-in
 * demo content so the design stays intact.
 */
export default function CourseDetailLoader({
  slug,
  variant = 'preview',
  showRelated = false,
}: CourseDetailLoaderProps) {
  const [courses, setCourses] = useState<ApiCourse[] | null>(null)

  useEffect(() => {
    let cancelled = false

    listAllCourses()
      .then((items) => {
        if (!cancelled) setCourses(items)
      })
      .catch(() => {
        // Keep the demo content when the catalogue cannot be loaded.
      })

    return () => {
      cancelled = true
    }
  }, [])

  const course = courses?.find((item) => item.slug === slug)

  const relatedCourses =
    courses && courses.length > 0
      ? courses
          .filter((item) => item.slug !== slug)
          .slice(0, 3)
          .map(toRelatedCourse)
      : undefined

  return (
    <CourseDetail
      variant={variant}
      showRelated={showRelated}
      title={course?.title ?? undefined}
      image={course?.picture ?? undefined}
      price={formatCoursePrice(course?.price)}
      relatedCourses={
        relatedCourses && relatedCourses.length > 0 ? relatedCourses : undefined
      }
    />
  )
}

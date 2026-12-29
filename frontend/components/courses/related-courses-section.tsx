'use client'

import { ArrowRight } from 'lucide-react'

export interface RelatedCourse {
  id: string
  title: string
  description?: string
  price: string
  oldPrice?: string
  discount?: string
  students?: string
  image: string
}

export const DEFAULT_RELATED_COURSES: RelatedCourse[] = Array.from({
  length: 3,
}).map((_, index) => ({
  id: `related-course-${index + 1}`,
  title: 'UI/UX Product Design From Zero to Pro',
  description:
    'Learn the fundamentals of UI/UX design and build a complete, portfolio‑ready product.',
  price: '$79,00',
  oldPrice: '$129',
  discount: '-12%',
  students: '+5000',
  image: '/images/figma/course-uiux.jpg',
}))

const FEEDBACK_AVATARS = [
  '/images/figma/feedback-avatar-1.png',
  '/images/figma/feedback-avatar-2.png',
  '/images/figma/feedback-avatar-3.png',
]

export interface RelatedCoursesSectionProps {
  title?: string
  courses?: RelatedCourse[]
  onCourseClick?: (course: RelatedCourse) => void
  onEnrollClick?: (course: RelatedCourse) => void
}

/**
 * "You might also like" section from Figma frame 6:76822 (1329x614).
 */
export default function RelatedCoursesSection({
  title = 'You might also like',
  courses = DEFAULT_RELATED_COURSES,
  onCourseClick,
  onEnrollClick,
}: RelatedCoursesSectionProps) {
  return (
    <section className='w-full overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
      <div className='flex h-16 items-center justify-between gap-7 px-6 py-2'>
        <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
          {title}
        </h2>
      </div>

      <div className='grid grid-cols-1 gap-4 rounded-[28px] p-4 sm:p-7 md:grid-cols-3'>
        {courses.map((course) => (
          <article
            key={course.id}
            className='flex min-w-0 flex-col rounded-[24px] bg-[#FAFAFA] p-1 dark:bg-[#141414]'
          >
            <button
              type='button'
              onClick={() => onCourseClick?.(course)}
              aria-label={course.title}
              className='block cursor-pointer overflow-hidden rounded-[20px]'
            >
              <img
                src={course.image}
                alt=''
                width={403}
                height={223}
                className='h-[223px] w-full object-cover'
              />
            </button>

            <div className='flex flex-1 flex-col gap-6 p-6'>
              <div className='flex flex-col gap-3'>
                <h3 className='text-2xl leading-[28.8px] font-normal text-black dark:text-white'>
                  {course.title}
                </h3>
                {course.description ? (
                  <p className='text-xs leading-4 text-[#757575]'>
                    {course.description}
                  </p>
                ) : null}
              </div>

              <div className='flex flex-wrap items-center justify-between gap-1'>
                <div className='flex items-end gap-1'>
                  <span className='font-numeric text-2xl leading-[23.2px] tracking-[-0.72px] text-[#1E1E1E] dark:text-white'>
                    {course.price}
                  </span>
                  {course.oldPrice ? (
                    <span className='font-numeric text-xs leading-[11.6px] tracking-[-0.36px] text-[#1E1E1E] opacity-50 dark:text-white'>
                      {course.oldPrice}
                    </span>
                  ) : null}
                  {course.discount ? (
                    <span className='inline-flex h-4 items-center rounded-[10px] border border-white bg-[#F65355] px-1.5 pb-0.5 text-[10px] leading-[15px] font-bold text-white'>
                      {course.discount}
                    </span>
                  ) : null}
                </div>

                {course.students ? (
                  <div className='flex items-center gap-2'>
                    <div className='flex items-center'>
                      {FEEDBACK_AVATARS.map((avatar, index) => (
                        <img
                          key={avatar}
                          src={avatar}
                          alt=''
                          width={24}
                          height={24}
                          className='size-6 rounded-full border border-white object-cover'
                          style={{ marginLeft: index === 0 ? 0 : -6 }}
                        />
                      ))}
                      <span className='inline-flex h-6 min-w-10 items-center justify-center rounded-[15px] border border-white bg-[#F5F5F5] px-1.5 text-[10px] leading-[15px] font-bold text-[#3E3E3E]'>
                        {course.students}
                      </span>
                    </div>
                    <span className='text-xs leading-4 font-medium text-[#1E1E1E] dark:text-white'>
                      Students
                    </span>
                  </div>
                ) : null}
              </div>

              <button
                type='button'
                onClick={() => onEnrollClick?.(course)}
                className='flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-full bg-[#95FF00] px-3 py-2 text-xs leading-4 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
              >
                Enroll Now
                <ArrowRight className='size-3.5 shrink-0' strokeWidth={1.2} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

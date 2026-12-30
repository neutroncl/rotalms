'use client'

import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

export type CourseStatusTone = 'in-progress' | 'almost-complete' | 'just-started'

export interface MyCourseItem {
  id: string
  lessonLabel: string
  courseTitle: string
  statusBadge: string
  tone: CourseStatusTone
  progressPercent: number
  thumbnailUrl?: string
  statusGroup?: 'Active' | 'Paused' | 'All'
}

export interface MyCoursesCardProps {
  id?: string
  title?: string
  courses?: MyCourseItem[]
  filters?: string[]
  defaultFilter?: string
  onCourseClick?: (course: MyCourseItem) => void
  onFilterChange?: (filter: string) => void
}

const DEFAULT_COURSES: MyCourseItem[] = [
  {
    id: 'course-1',
    lessonLabel: 'Lesson 1 : Typography',
    courseTitle: 'Creative Thinking Workshop',
    statusBadge: 'In Progress',
    tone: 'in-progress',
    progressPercent: 0,
    thumbnailUrl: '/images/avatars/avatar.jpg',
    statusGroup: 'Active',
  },
  {
    id: 'course-2',
    lessonLabel: 'Lesson 8: Summary',
    courseTitle: 'Creative Thinking Workshop',
    statusBadge: 'Almost complete',
    tone: 'almost-complete',
    progressPercent: 95,
    thumbnailUrl: '/images/avatars/avatar.jpg',
    statusGroup: 'Active',
  },
  {
    id: 'course-3',
    lessonLabel: 'Lesson 3: Introduction to UX',
    courseTitle: 'Creative Thinking Workshop',
    statusBadge: 'Just Started',
    tone: 'just-started',
    progressPercent: 25,
    thumbnailUrl: '/images/avatars/avatar.jpg',
    statusGroup: 'Active',
  },
]

function getBadgeClasses(tone: CourseStatusTone): string {
  switch (tone) {
    case 'in-progress':
      return 'bg-[#FFF5E2] dark:bg-[#2B200D] text-[#D98218] dark:text-[#F5A623]'
    case 'almost-complete':
      return 'bg-[#E6F8EC] dark:bg-[#102918] text-[#22A04B] dark:text-[#34C759]'
    case 'just-started':
      return 'bg-[#E8F1FF] dark:bg-[#122036] text-[#2F72E8] dark:text-[#5A9CFF]'
  }
}

export default function MyCoursesCard({
  id,
  title = 'My Courses',
  courses = DEFAULT_COURSES,
  filters = ['Active', 'All'],
  defaultFilter = 'Active',
  onCourseClick,
  onFilterChange,
}: MyCoursesCardProps) {
  const [selectedFilter, setSelectedFilter] = useState(defaultFilter)

  const handleFilterChange = (next: string) => {
    setSelectedFilter(next)
    onFilterChange?.(next)
  }

  const list = courses.length > 0 ? courses : DEFAULT_COURSES
  const visibleCourses =
    selectedFilter === 'All'
      ? list
      : list.filter((item) => !item.statusGroup || item.statusGroup === selectedFilter)

  const displayItems = visibleCourses.length > 0 ? visibleCourses : list

  return (
    <section
      id={id}
      className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between h-full scroll-mt-6 max-md:rounded-[32px] max-md:border-0 max-md:p-5 max-md:pb-0'
    >
      {/* Header */}
      <div className='flex items-center justify-between gap-3 pb-4 border-b border-[#F2F2F2] dark:border-white/[0.05] max-md:px-2 max-md:pt-0 max-md:pb-3'>
        <h2 className='text-xl sm:text-[22px] font-normal text-[#111111] dark:text-white tracking-[-0.01em] max-md:leading-7'>
          {title}
        </h2>

        <div className='relative shrink-0'>
          <select
            aria-label='Filter my courses'
            value={selectedFilter}
            onChange={(e) => handleFilterChange(e.target.value)}
            className='appearance-none h-9 pl-4 pr-8 rounded-full bg-white dark:bg-[#121212] border border-[#E6E6E6] dark:border-white/[0.08] text-xs font-normal text-[#4A4A4A] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40 transition cursor-pointer'
          >
            {filters.map((filter) => (
              <option
                key={filter}
                value={filter}
                className='bg-white dark:bg-[#141414] text-[#111111] dark:text-white'
              >
                {filter}
              </option>
            ))}
          </select>
          <ChevronDown className='size-3.5 text-[#8E8E93] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2' />
        </div>
      </div>

      {/* Course Rows */}
      <div className='divide-y divide-[#F2F2F2] dark:divide-white/[0.05] flex-1 flex flex-col justify-between'>
        {displayItems.map((course) => {
          const clamped = Math.max(0, Math.min(100, course.progressPercent))

          return (
            <div
              key={course.id}
              onClick={() => onCourseClick?.(course)}
              className='py-4 first:pt-4 last:pb-1 flex items-center justify-between gap-4 sm:gap-6 group cursor-pointer max-md:gap-4 max-md:py-5'
            >
              {/* Left: Thumbnail + Lesson/Course/Badge */}
              <div className='flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1 max-md:gap-[18px]'>
                <div className='w-20 sm:w-24 h-12 sm:h-14 rounded-xl overflow-hidden bg-[#141414] border border-[#EAEAEA] dark:border-white/[0.06] shrink-0 max-md:h-16 max-md:w-[114px]'>
                  {course.thumbnailUrl ? (
                    <img
                      src={course.thumbnailUrl}
                      alt={course.courseTitle}
                      className='w-full h-full object-cover'
                    />
                  ) : null}
                </div>

                <div className='min-w-0 flex flex-col gap-1 max-md:gap-0.5'>
                  <span className='text-[11px] sm:text-xs font-light text-[#8E8E93] dark:text-[#71717A] truncate max-md:text-xs max-md:leading-4'>
                    {course.lessonLabel}
                  </span>

                  <h3 className='text-sm sm:text-[15px] font-normal text-[#1A1A1A] dark:text-white truncate max-md:text-sm max-md:leading-5'>
                    {course.courseTitle}
                  </h3>

                  <div className='pt-0.5 max-md:pt-1'>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-normal leading-tight max-md:px-3 max-md:py-1 max-md:text-xs max-md:leading-4 ${getBadgeClasses(course.tone)}`}
                    >
                      {course.statusBadge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Progress % + Track + Action Circle */}
              <div className='flex items-center gap-4 sm:gap-6 shrink-0 max-md:hidden'>
                <div className='w-20 sm:w-28 flex flex-col gap-2'>
                  <div className='flex items-baseline gap-1'>
                    <span className='font-numeric text-sm sm:text-[15px] font-normal text-[#111111] dark:text-white leading-none'>
                      {clamped}%
                    </span>
                    <span className='text-[11px] font-light text-[#8E8E93] dark:text-[#71717A]'>
                      Done
                    </span>
                  </div>

                  <div className='w-full h-1.5 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] overflow-hidden'>
                    <div
                      className='h-full rounded-full bg-[#FF9500] transition-all duration-300'
                      style={{ width: `${clamped}%` }}
                    />
                  </div>
                </div>

                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation()
                    onCourseClick?.(course)
                  }}
                  aria-label={`Open ${course.courseTitle}`}
                  className='size-10 sm:size-11 rounded-full border border-[#EAEAEA] dark:border-white/[0.08] bg-white dark:bg-[#121212] group-hover:border-[#CCCCCC] dark:group-hover:border-white/20 flex items-center justify-center text-[#1A1A1A] dark:text-white/90 transition shrink-0'
                >
                  <ArrowRight className='size-4 stroke-[1.75]' />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
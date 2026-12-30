'use client'

import { useState } from 'react'
import { Clock, Award } from 'lucide-react'

export interface CompletedCourseItem {
  id: string
  title: string
  tags: string[]
  durationLabel: string
  completedLabel: string
  bannerUrl?: string
}

export interface CompletedCoursesCardProps {
  id?: string
  title?: string
  items?: CompletedCourseItem[]
  onSelectCourse?: (course: CompletedCourseItem) => void
}

const DEFAULT_COMPLETED_COURSES: CompletedCourseItem[] = [
  {
  id: 'completed-1',
  title: 'G.C.E. O/L Science Grade 11 — Lesson 01: Chemical Basis of Life',
  tags: ['G.C.E. O/L', 'Science', 'Sri Lanka K-12', 'Past Papers'],
  durationLabel: 'Full Lesson & Past Papers Discussion',
  completedLabel: 'Target A+ Grade Program',
  bannerUrl: '/images/chemistry.jpeg',
  },
  {
    id: 'completed-2',
    title: 'Design Systems & Token Architecture',
    tags: ['Design Systems', 'UI Design', 'Prototyping'],
    durationLabel: '6-week program',
    completedLabel: 'Completed in Apr 2026',
    bannerUrl: '/images/avatars/avatar.jpg',
  },
  {
    id: 'completed-3',
    title: 'Interactive Prototyping & Handoff',
    tags: ['Wireframing', 'User Testing', 'UI Design'],
    durationLabel: '4-week program',
    completedLabel: 'Completed in Mar 2026',
    bannerUrl: '/images/avatars/avatar.jpg',
  },
]

export default function CompletedCoursesCard({
  id,
  title = 'Completed Courses',
  items = DEFAULT_COMPLETED_COURSES,
  onSelectCourse,
}: CompletedCoursesCardProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const list = items.length > 0 ? items : DEFAULT_COMPLETED_COURSES
  const current = list[activeIndex] ?? list[0]

  return (
    <section
      id={id}
      className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 h-full scroll-mt-6'
    >
      {/* Header */}
      <h2 className='text-xl sm:text-[22px] font-normal text-[#111111] dark:text-white tracking-[-0.01em]'>
        {title}
      </h2>

      {/* Featured Course Banner */}
      <div
        onClick={() => onSelectCourse?.(current)}
        className='relative w-full h-44 sm:h-48 rounded-[20px] overflow-hidden bg-[#141414] border border-[#EAEAEA] dark:border-white/[0.06] cursor-pointer'
      >
        {current.bannerUrl ? (
          <img
            src={current.bannerUrl}
            alt={current.title}
            className='w-full h-full object-cover'
          />
        ) : null}
        <div
          aria-hidden='true'
          className='absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent'
        />
      </div>

      {/* Tags + Title + Metadata */}
      <div className='flex flex-col gap-3'>
        <div className='flex items-center gap-2 flex-wrap'>
          {current.tags.map((tag) => (
            <span
              key={tag}
              className='px-3 py-1 rounded-full bg-[#FFF2EE] dark:bg-[#261712] text-[#E66A45] dark:text-[#FF8562] text-[11px] sm:text-xs font-normal leading-none'
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className='text-lg sm:text-xl font-normal text-[#1A1A1A] dark:text-white leading-[1.3] tracking-[-0.01em]'>
          {current.title}
        </h3>

        <div className='flex items-center justify-between gap-3 flex-wrap text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93] pt-0.5'>
          <div className='flex items-center gap-1.5 min-w-0'>
            <Clock className='size-3.5 stroke-[1.65] shrink-0' />
            <span className='font-numeric truncate'>{current.durationLabel}</span>
          </div>

          <div className='flex items-center gap-1.5 min-w-0'>
            <Award className='size-3.5 stroke-[1.65] shrink-0' />
            <span className='font-numeric truncate'>
              {current.completedLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Carousel Dots */}
      <div className='flex items-center justify-center gap-2 pt-1'>
        {list.map((course, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={course.id}
              type='button'
              onClick={() => setActiveIndex(idx)}
              aria-label={`View completed course ${idx + 1}: ${course.title}`}
              className={`rounded-full transition-all cursor-pointer ${
                isActive
                  ? 'size-2 bg-[#1A1A1A] dark:bg-white'
                  : 'size-1.5 bg-[#D4D4D8] dark:bg-white/25 hover:bg-[#A1A1AA] dark:hover:bg-white/45'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}
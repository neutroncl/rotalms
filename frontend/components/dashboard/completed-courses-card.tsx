'use client'

import { useState } from 'react'
import { Calendar, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const COMPLETED_COURSES = [
  {
    id: '1',
    tags: ['UX Research', 'Wireframing', 'UI Design'],
    title: 'UI/UX Product Design From Zero to Pro',
    duration: '8-week program',
    completedDate: 'Completed in May 2026',
    bannerGradient: 'from-indigo-950 via-purple-900 to-violet-800',
  },
  {
    id: '2',
    tags: ['Design Systems', 'Figma Tokens'],
    title: 'Scalable Design Systems Architecture',
    duration: '6-week program',
    completedDate: 'Completed in April 2026',
    bannerGradient: 'from-slate-900 via-emerald-950 to-teal-900',
  },
  {
    id: '3',
    tags: ['Product Strategy', 'User Testing'],
    title: 'Product Discovery & Prototyping Sprint',
    duration: '4-week program',
    completedDate: 'Completed in March 2026',
    bannerGradient: 'from-zinc-900 via-rose-950 to-orange-900',
  },
]

export default function CompletedCoursesCard() {
  const [activeIndex, setActiveIndex] = useState(0)
  const item = COMPLETED_COURSES[activeIndex]

  return (
    <div className='bg-card rounded-3xl p-6 flex flex-col justify-between gap-4 border border-border/50 h-full'>
      <h2 className='text-xl font-medium'>Completed Courses</h2>

      <div className='flex flex-col gap-3.5 flex-1'>
        <div
          className={`relative h-44 w-full rounded-2xl overflow-hidden bg-gradient-to-r ${item.bannerGradient} p-4 flex flex-col justify-between text-white`}
        >
          <span className='text-[10px] uppercase tracking-wider text-white/70'>
            Certificate Earned
          </span>
          <div>
            <p className='text-sm font-semibold leading-snug max-w-[14rem]'>
              {item.title}
            </p>
            <p className='text-[11px] text-white/75 mt-1'>
              Verified completion credential
            </p>
          </div>
        </div>

        <div className='flex flex-wrap gap-1.5 pt-0.5'>
          {item.tags.map((tag) => (
            <Badge
              key={tag}
              variant='secondary'
              className='bg-muted/70 text-foreground/80 font-normal text-[10px] px-2.5 py-0.5 h-auto rounded-full'
            >
              {tag}
            </Badge>
          ))}
        </div>

        <h3 className='text-lg font-medium leading-snug'>{item.title}</h3>

        <div className='flex items-center justify-between text-xs text-muted-foreground pt-1 mt-auto'>
          <span className='inline-flex items-center gap-1.5'>
            <Clock className='size-3.5' />
            {item.duration}
          </span>
          <span className='inline-flex items-center gap-1.5'>
            <Calendar className='size-3.5' />
            {item.completedDate}
          </span>
        </div>
      </div>

      <div className='flex items-center justify-center gap-1.5 pt-1'>
        {COMPLETED_COURSES.map((course, idx) => (
          <button
            key={course.id}
            type='button'
            aria-label={`Completed course ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            className={`size-1.5 rounded-full transition-colors ${
              idx === activeIndex ? 'bg-foreground' : 'bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
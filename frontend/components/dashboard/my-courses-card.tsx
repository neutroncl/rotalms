'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const COURSES = [
  {
    id: '1',
    lessonLabel: 'Lesson 1 . Typography',
    title: 'Creative Thinking Workshop',
    status: 'In Progress',
    statusClass: 'bg-amber-50 text-amber-600 border-transparent',
    progress: 0,
    thumbGradient: 'from-slate-900 via-indigo-950 to-sky-900',
    thumbTitle: 'THUMBNAILS',
  },
  {
    id: '2',
    lessonLabel: 'Lesson 8. Summary',
    title: 'Creative Thinking Workshop',
    status: 'Almost complete',
    statusClass: 'bg-emerald-50 text-emerald-600 border-transparent',
    progress: 95,
    thumbGradient: 'from-zinc-900 via-neutral-800 to-stone-900',
    thumbTitle: 'Dynamic',
  },
  {
    id: '3',
    lessonLabel: 'Lesson 3. Introduction to UX',
    title: 'Creative Thinking Workshop',
    status: 'Just Started',
    statusClass: 'bg-sky-50 text-sky-600 border-transparent',
    progress: 25,
    thumbGradient: 'from-violet-950 via-purple-900 to-indigo-950',
    thumbTitle: 'UX Intro',
  },
  {
    id: '4',
    lessonLabel: 'Lesson 8. Summary',
    title: 'Creative Thinking Workshop',
    status: 'Almost complete',
    statusClass: 'bg-emerald-50 text-emerald-600 border-transparent',
    progress: 95,
    thumbGradient: 'from-zinc-900 via-neutral-800 to-stone-900',
    thumbTitle: 'Dynamic',
  },
]

export default function MyCoursesCard() {
  const [filter, setFilter] = useState('active')

  return (
    <div className='bg-card rounded-3xl p-6 flex flex-col justify-between gap-4 border border-border/50 h-full'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-medium'>My Courses</h2>

        <Select value={filter} onValueChange={(val) => val && setFilter(val)}>
          <SelectTrigger
            size='sm'
            className='rounded-full px-3 text-xs text-muted-foreground bg-background'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='active'>Active</SelectItem>
            <SelectItem value='completed'>Completed</SelectItem>
            <SelectItem value='all'>All</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='flex flex-col divide-y divide-border/50'>
        {COURSES.map((course) => (
          <div
            key={course.id}
            className='py-3.5 first:pt-1 last:pb-1 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4'
          >
            <div className='flex items-center gap-3.5 min-w-0'>
              <div
                className={`w-24 h-14 rounded-xl shrink-0 bg-gradient-to-br ${course.thumbGradient} flex items-center justify-center text-white text-xs font-semibold tracking-tight px-2 text-center`}
              >
                {course.thumbTitle}
              </div>

              <div className='flex flex-col gap-1 min-w-0'>
                <span className='text-[11px] text-muted-foreground truncate'>
                  {course.lessonLabel}
                </span>
                <span className='text-sm font-medium leading-tight truncate'>
                  {course.title}
                </span>
                <Badge
                  variant='secondary'
                  className={`mt-0.5 text-[10px] px-2 py-0.5 h-auto rounded-full ${course.statusClass}`}
                >
                  {course.status}
                </Badge>
              </div>
            </div>

            <div className='flex items-center gap-4 ml-auto'>
              <div className='flex flex-col gap-1.5 w-24'>
                <div className='flex items-baseline gap-1'>
                  <span className='text-sm font-semibold'>
                    {course.progress}%
                  </span>
                  <span className='text-[11px] text-muted-foreground'>
                    Done
                  </span>
                </div>
                <div className='w-full h-1.5 rounded-full bg-muted overflow-hidden'>
                  <div
                    className='h-full rounded-full bg-amber-400 transition-all'
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <Button
                variant='outline'
                size='icon-lg'
                className='rounded-full bg-background/60 shrink-0'
              >
                <ArrowRight className='size-4' />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from '@/components/ui/avatar'

const UPCOMING_LIVES = [
  {
    id: '1',
    status: 'Live Now',
    title: 'How to communicate with the employer',
    course: 'Design System Mastery',
    schedule: 'Monday, May 11 • 15:30 Pm',
    watchingCount: 98,
    bannerGradient: 'from-indigo-950 via-purple-900 to-violet-800',
  },
  {
    id: '2',
    status: 'Starts Soon',
    title: 'Component tokens & multi-brand Figma systems',
    course: 'Design System Mastery',
    schedule: 'Wednesday, May 13 • 18:00 Pm',
    watchingCount: 64,
    bannerGradient: 'from-slate-900 via-emerald-950 to-teal-900',
  },
  {
    id: '3',
    status: 'Upcoming',
    title: 'Portfolio case study teardown live Q&A',
    course: 'Product Design Career',
    schedule: 'Friday, May 15 • 16:00 Pm',
    watchingCount: 112,
    bannerGradient: 'from-zinc-900 via-rose-950 to-orange-900',
  },
]

export default function UpcomingLivesCard() {
  const [activeIndex, setActiveIndex] = useState(0)
  const slide = UPCOMING_LIVES[activeIndex]

  return (
    <div className='bg-card rounded-3xl p-5 flex flex-col justify-between gap-4 border border-border/50'>
      <h2 className='text-lg font-medium'>Upcoming Lives</h2>

      <div className='flex flex-col gap-3 flex-1'>
        <div
          className={`relative h-32 w-full rounded-2xl overflow-hidden bg-gradient-to-r ${slide.bannerGradient} p-4 flex flex-col justify-between text-white`}
        >
          <span className='text-[10px] uppercase tracking-wider text-white/70'>
            Live Session Preview
          </span>
          <div className='max-w-[13rem]'>
            <p className='text-sm font-semibold leading-tight'>
              {slide.course}
            </p>
            <p className='text-[11px] text-white/75 mt-0.5'>
              Interactive workshop &amp; live feedback
            </p>
          </div>
        </div>

        <div className='flex flex-col gap-1.5'>
          <Badge
            variant='outline'
            className='border-emerald-300 bg-emerald-50/70 text-emerald-600 text-[11px] px-2.5 py-0.5'
          >
            {slide.status}
          </Badge>

          <h3 className='text-sm font-semibold leading-snug'>{slide.title}</h3>

          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
            <GraduationCap className='size-3.5' />
            <span>{slide.course}</span>
          </div>

          <p className='text-xs text-foreground/80 mt-0.5'>{slide.schedule}</p>
        </div>

        <div className='flex items-center justify-between pt-1 mt-auto'>
          <div className='flex items-center gap-2'>
            <AvatarGroup>
              <Avatar size='sm'>
                <AvatarImage src='' alt='Viewer 1' />
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size='sm'>
                <AvatarImage src='' alt='Viewer 2' />
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <Avatar size='sm'>
                <AvatarImage src='' alt='Viewer 3' />
                <AvatarFallback>SR</AvatarFallback>
              </Avatar>
            </AvatarGroup>
            <span className='text-xs text-muted-foreground'>
              +{slide.watchingCount}{' '}
              <strong className='text-foreground font-medium'>Watching</strong>
            </span>
          </div>

          <Button className='rounded-full bg-[#9EF01A] hover:bg-[#8CE00A] text-black font-medium px-3.5 h-8 text-xs gap-1.5'>
            Join Now
            <ArrowRight className='size-3.5' />
          </Button>
        </div>
      </div>

      <div className='flex items-center justify-center gap-1.5 pt-1'>
        {UPCOMING_LIVES.map((item, idx) => (
          <button
            key={item.id}
            type='button'
            aria-label={`Slide ${idx + 1}`}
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
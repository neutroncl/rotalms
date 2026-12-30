'use client'

import { ArrowUpRight, ArrowRight, ListVideo, CheckSquare } from 'lucide-react'

export interface ContinueLearningCardProps {
  id?: string
  title?: string
  courseTitle?: string
  lessonsCount?: number
  tasksCount?: number
  progressPercent?: number
  startDate?: string
  onExpandClick?: () => void
  onResumeClick?: () => void
}

export default function ContinueLearningCard({
  id,
  title = 'Where You Left Off',
  courseTitle = 'Design thinking in product design',
  lessonsCount = 20,
  tasksCount = 6,
  progressPercent = 32,
  startDate = '10 May',
  onExpandClick,
  onResumeClick,
}: ContinueLearningCardProps) {
  const clampedProgress = Math.max(0, Math.min(100, progressPercent))

  const footerContent = (
    <>
      <div className='flex items-center gap-2 text-xs sm:text-sm min-w-0 max-md:text-sm'>
        <span className='font-light text-muted-foreground shrink-0'>
          Start Date:
        </span>
        <span className='font-numeric font-normal text-foreground truncate'>
          {startDate}
        </span>
      </div>

      <button
        type='button'
        onClick={onResumeClick}
        className='h-10 px-5 rounded-full bg-[#95FF00] hover:bg-[#88EB00] active:scale-[0.99] text-[#0F1A00] text-sm font-normal inline-flex items-center gap-2 transition shrink-0 max-md:h-9 max-md:px-3.5 max-md:gap-1.5'
      >
        <span>Resume</span>
        <ArrowRight className='size-4 stroke-[2]' />
      </button>
    </>
  )

  return (
    <section
      id={id}
      className='bg-card dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-border/50 dark:border-white/[0.04] flex flex-col justify-between gap-5 h-full scroll-mt-6 max-md:rounded-[32px] max-md:gap-0 max-md:border-0 max-md:p-1'
    >
      {/* Header */}
      <div className='flex items-center justify-between gap-3 max-md:px-6 max-md:pt-1 max-md:pb-4'>
        <h2 className='text-lg sm:text-xl font-normal text-foreground tracking-[-0.01em] max-md:text-base max-md:leading-6'>
          {title}
        </h2>

        <button
          type='button'
          onClick={onExpandClick}
          aria-label='Expand course details'
          className='size-10 rounded-full border border-border/70 dark:border-white/10 bg-transparent hover:bg-muted/60 dark:hover:bg-white/[0.04] flex items-center justify-center text-foreground/80 transition shrink-0 max-md:size-11'
        >
          <ArrowUpRight className='size-4 stroke-[1.75]' />
        </button>
      </div>

      {/* Inner Spotlight Container */}
      <div className='relative rounded-[22px] p-5 sm:p-6 overflow-hidden border border-border/50 dark:border-white/[0.04] bg-muted/40 dark:bg-[#090909] flex-1 flex flex-col justify-between gap-6 max-md:rounded-[28px] max-md:border-0 max-md:bg-[linear-gradient(150deg,#FBF2D5_0%,#FCF8EA_40%,#FFFFFF_100%)] max-md:gap-7 max-md:px-7 max-md:pt-[72px] max-md:pb-7 dark:max-md:bg-[#090909]'>
        {/* Warm Amber/Olive Ambient Glow Top-Left */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -top-16 -left-16 w-72 h-48 rounded-full opacity-75 blur-2xl max-md:hidden'
          style={{
            background:
              'radial-gradient(circle, rgba(168, 128, 16, 0.28) 0%, rgba(168, 128, 16, 0.08) 50%, transparent 75%)',
          }}
        />

        {/* Course Title */}
        <div className='relative z-10 max-w-md'>
          <h3 className='text-2xl sm:text-[32px] font-normal leading-[1.18] tracking-[-0.02em] text-foreground max-md:text-[36px] max-md:leading-10'>
            {courseTitle}
          </h3>
        </div>

        {/* Lessons, Tasks & Progress */}
        <div className='relative z-10 flex flex-col gap-3'>
          <div className='flex items-end justify-between gap-4'>
            <div className='flex items-center gap-5 sm:gap-7 flex-wrap'>
              <div className='flex items-center gap-2 text-sm'>
                <ListVideo className='size-4 stroke-[1.75] text-muted-foreground shrink-0' />
                <span className='font-numeric text-base sm:text-lg font-normal text-foreground'>
                  {lessonsCount}
                </span>
                <span className='font-light text-muted-foreground'>
                  Lessons
                </span>
              </div>

              <div className='flex items-center gap-2 text-sm'>
                <CheckSquare className='size-4 stroke-[1.75] text-muted-foreground shrink-0' />
                <span className='font-numeric text-base sm:text-lg font-normal text-foreground'>
                  {tasksCount}
                </span>
                <span className='font-light text-muted-foreground'>Tasks</span>
              </div>
            </div>

            <span className='font-numeric text-2xl sm:text-[28px] font-normal leading-none tracking-[-0.02em] text-foreground shrink-0 max-md:text-[32px]'>
              {clampedProgress}%
            </span>
          </div>

          {/* Progress Track */}
          <div className='w-full h-1.5 rounded-full bg-border/80 dark:bg-white/[0.08] overflow-hidden max-md:h-2 max-md:bg-[#F0F0F0]'>
            <div
              className='h-full rounded-full bg-[#FF9500] transition-all duration-300'
              style={{ width: `${clampedProgress}%` }}
            />
          </div>
        </div>

        {/* Mobile footer lives inside the spotlight box (Figma mobile frame) */}
        <div className='relative z-10 hidden items-center justify-between gap-3 max-md:flex'>
          {footerContent}
        </div>
      </div>

      {/* Desktop Footer: Start Date + Resume Pill */}
      <div className='flex items-center justify-between gap-3 pt-0.5 max-md:hidden'>
        {footerContent}
      </div>
    </section>
  )
}
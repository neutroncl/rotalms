'use client'

export interface MobileStreakScoreCardsProps {
  dayStreak?: number
  streakDays?: number
  avgScore?: number
  scoreLabel?: string
}

/**
 * Compact Day Streak + Avg. Score pair from the mobile dashboard frame
 * (iPhone 13 & 14 - 1). Shown below `md`; the desktop StatsRow carries the
 * same Day Streak information.
 */
export default function MobileStreakScoreCards({
  dayStreak = 16,
  streakDays = 31,
  avgScore = 85,
  scoreLabel = 'Quiz Performance',
}: MobileStreakScoreCardsProps) {
  const totalDots = Math.max(streakDays, dayStreak)

  return (
    <div className='grid grid-cols-2 gap-2'>
      {/* Day Streak */}
      <section className='flex min-h-[190px] flex-col rounded-[32px] bg-white p-6 text-[#1e1e1e] dark:bg-[#0A0A0A] dark:text-white'>
        <div className='flex items-center gap-1.5'>
          <span aria-hidden='true' className='text-base leading-none'>
            🔥
          </span>
          <span className='text-sm leading-6 font-normal'>Day Streak</span>
        </div>

        <div className='mt-5 flex items-baseline gap-2'>
          <span className='font-numeric text-[40px] leading-none font-normal tracking-[-0.02em]'>
            {dayStreak}
          </span>
          <span className='text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            Days
          </span>
        </div>

        <div
          className='mt-auto grid w-fit grid-cols-10 gap-1'
          aria-label={`${dayStreak} day streak`}
        >
          {Array.from({ length: totalDots }).map((_, index) => (
            <span
              key={index}
              className={`size-2 rounded-full ${
                index < dayStreak
                  ? 'bg-[#95FF00]'
                  : 'bg-[#EEEEEE] dark:bg-white/[0.12]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Avg. Score */}
      <section className='flex min-h-[190px] flex-col rounded-[32px] bg-white p-6 text-[#1e1e1e] dark:bg-[#0A0A0A] dark:text-white'>
        <span className='text-sm leading-6 font-normal'>Avg. Score</span>

        <span className='mt-5 font-numeric text-[40px] leading-none font-normal tracking-[-0.02em]'>
          {avgScore}%
        </span>

        <span className='mt-1 text-xs font-light text-[#767676] dark:text-[#8E8E93]'>
          {scoreLabel}
        </span>

        <div className='mt-auto flex h-5 items-center gap-1'>
          <span
            className='h-5 w-[65%] rounded-full bg-[#95FF00]'
            aria-hidden='true'
          />
          <span
            className='h-5 flex-1 rounded-full bg-[#EEEEEE] dark:bg-white/[0.12]'
            aria-hidden='true'
          />
        </div>
      </section>
    </div>
  )
}

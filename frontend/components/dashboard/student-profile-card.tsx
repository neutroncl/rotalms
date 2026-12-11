import { Award, CheckCircle2, Sparkles, SquarePen } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import type { CurrentUser } from './dashboard-shell'

const PROFILE_STATS = [
  {
    label: 'Enrolled',
    value: '6',
    icon: Sparkles,
    badgeBg: 'bg-amber-50 text-amber-500',
  },
  {
    label: 'Completed',
    value: '35',
    icon: CheckCircle2,
    badgeBg: 'bg-emerald-50 text-emerald-500',
  },
  {
    label: 'Certificates',
    value: '3',
    icon: Award,
    badgeBg: 'bg-rose-50 text-rose-500',
  },
]

interface StudentProfileCardProps {
  user?: CurrentUser | null
  onEditClick?: () => void
}

export default function StudentProfileCard({
  user,
  onEditClick,
}: StudentProfileCardProps) {
  const fullName =
    [user?.first_name, user?.last_name].filter(Boolean).join(' ').trim() ||
    'Mohammad Hossein Valizadeh'

  const initials =
    fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'MH'

  const bioText =
    user?.bio?.trim() ||
    'UI/UX Designer focused on crafting intuitive digital experiences. I bridge the gap between user needs and business goals through research-driven design and functional prototyping. Dedicated to continuous learning and building products that matter'

  return (
    <div className='bg-card rounded-3xl overflow-hidden flex flex-col justify-between border border-border/50 h-full'>
      <div className='relative'>
        {/* Top soft confetti gradient header */}
        <div className='h-36 w-full bg-gradient-to-br from-lime-100/70 via-emerald-50/40 to-amber-50/60 relative overflow-hidden'>
          <span className='absolute top-5 left-8 size-2 rotate-45 bg-rose-400 rounded-xs' />
          <span className='absolute top-12 left-16 size-1.5 rounded-full bg-sky-400' />
          <span className='absolute top-7 left-1/3 size-2 -rotate-12 bg-amber-400 rounded-xs' />
          <span className='absolute top-16 right-20 size-2 rotate-45 bg-purple-400 rounded-xs' />
          <span className='absolute top-6 right-28 size-1.5 rounded-full bg-emerald-400' />
          <span className='absolute bottom-4 left-12 size-2 rotate-12 bg-orange-400 rounded-xs' />

          <Button
            variant='outline'
            size='icon-lg'
            onClick={onEditClick}
            className='absolute top-4 right-4 rounded-full bg-card/90'
          >
            <SquarePen className='size-4' />
          </Button>
        </div>

        {/* Avatar with open coral arc ring */}
        <div className='-mt-16 flex justify-center relative z-10'>
          <div className='relative size-34 flex items-center justify-center'>
            <svg
              viewBox='0 0 136 136'
              className='absolute inset-0 size-full -rotate-35'
            >
              <circle
                cx='68'
                cy='68'
                r='62'
                fill='none'
                stroke='#FF5A36'
                strokeWidth='5'
                strokeLinecap='round'
                strokeDasharray='292 390'
              />
            </svg>
            <div className='size-28 rounded-full bg-card p-1'>
              <Avatar className='size-full'>
                <AvatarImage src={user?.avatar || ''} alt={fullName} />
                <AvatarFallback className='text-2xl font-semibold bg-orange-500 text-white'>
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Name & Bio */}
      <div className='px-6 pt-4 pb-6 flex flex-col items-center text-center gap-2'>
        <span className='text-xs text-muted-foreground'>Student</span>
        <h2 className='text-2xl font-medium leading-tight max-w-[16rem]'>
          {fullName}
        </h2>
        <p className='text-xs text-muted-foreground leading-relaxed mt-2 max-w-[17rem]'>
          {bioText}
        </p>
      </div>

      {/* Bottom 3 Stats */}
      <div className='grid grid-cols-3 gap-2 px-6 pb-7 pt-2'>
        {PROFILE_STATS.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className='flex flex-col items-center text-center gap-1.5'
            >
              <div
                className={`size-9 rounded-full flex items-center justify-center ${stat.badgeBg}`}
              >
                <Icon className='size-4' />
              </div>
              <span className='text-2xl font-semibold leading-none mt-1'>
                {stat.value}
              </span>
              <span className='text-[11px] text-muted-foreground'>
                {stat.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
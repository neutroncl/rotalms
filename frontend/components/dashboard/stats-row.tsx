import {
  Award,
  BookOpen,
  CalendarDays,
  Clock,
  GraduationCap,
} from 'lucide-react'

const STATS = [
  {
    label: 'Total Courses',
    value: '24',
    icon: BookOpen,
    iconBg: 'bg-amber-50 text-amber-500',
  },
  {
    label: 'Certificates',
    value: '3',
    icon: Award,
    iconBg: 'bg-lime-50 text-lime-600',
  },
  {
    label: 'QuizzesPassed',
    value: '95',
    icon: GraduationCap,
    iconBg: 'bg-rose-50 text-rose-500',
  },
  {
    label: 'Watchtime',
    value: '42.5',
    unit: 'min/day',
    icon: Clock,
    iconBg: 'bg-sky-50 text-sky-500',
  },
  {
    label: 'Day Streak',
    value: '16',
    icon: CalendarDays,
    iconBg: 'bg-emerald-50 text-emerald-500',
  },
]

export default function StatsRow() {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3'>
      {STATS.map((item) => {
        const Icon = item.icon
        return (
          <div
            key={item.label}
            className='bg-card rounded-3xl p-5 flex flex-col justify-between gap-4 border border-border/50'
          >
            <div
              className={`size-9 rounded-xl flex items-center justify-center ${item.iconBg}`}
            >
              <Icon className='size-4' />
            </div>

            <div className='flex flex-col gap-1'>
              <span className='text-xs text-muted-foreground'>{item.label}</span>
              <div className='flex items-baseline gap-1'>
                <span className='text-3xl font-semibold tracking-tight'>
                  {item.value}
                </span>
                {item.unit ? (
                  <span className='text-xs text-muted-foreground'>
                    {item.unit}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
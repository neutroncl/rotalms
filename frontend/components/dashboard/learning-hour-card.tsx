'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface MonthlyLearningPoint {
  month: string
  /** Value on the 5–28+ Hour scale */
  hours: number
}

export interface LearningHourCardProps {
  title?: string
  summaryLabel?: string
  hoursCount?: number
  hoursUnit?: string
  minutesCount?: number
  minutesUnit?: string
  data?: MonthlyLearningPoint[]
  periods?: string[]
  defaultPeriod?: string
  onPeriodChange?: (period: string) => void
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

const DEFAULT_MONTHLY_DATA: MonthlyLearningPoint[] = [
  { month: 'Jan', hours: 9.8 },
  { month: 'Feb', hours: 15.5 },
  { month: 'Mar', hours: 15.4 },
  { month: 'Apr', hours: 5.5 },
  { month: 'May', hours: 17.3 },
  { month: 'Jun', hours: 10.0 },
  { month: 'Jul', hours: 14.9 },
  { month: 'Aug', hours: 9.9 },
  { month: 'Sep', hours: 14.2 },
  { month: 'Oct', hours: 5.4 },
  { month: 'Nov', hours: 7.2 },
  { month: 'Dec', hours: 10.5 },
]

const Y_AXIS_MIN = 5
const Y_AXIS_MAX = 28
const Y_TICKS = [25, 20, 15, 10, 5]

function formatShortMonth(month: string, fallbackIndex: number): string {
  const cleaned = month.trim()
  if (!cleaned) return SHORT_MONTHS[fallbackIndex % 12]
  const slice = cleaned.slice(0, 3)
  return slice.charAt(0).toUpperCase() + slice.slice(1).toLowerCase()
}

function clampToScale(val: number): number {
  const clamped = Math.max(Y_AXIS_MIN, Math.min(Y_AXIS_MAX, val))
  return ((clamped - Y_AXIS_MIN) / (Y_AXIS_MAX - Y_AXIS_MIN)) * 100
}

export default function LearningHourCard({
  title = 'Learning Hour',
  summaryLabel = 'All the time you spent learning',
  hoursCount = 24,
  hoursUnit = 'Hour',
  minutesCount = 41,
  minutesUnit = 'Minute',
  data = DEFAULT_MONTHLY_DATA,
  periods = ['Monthly', 'Weekly', 'Yearly'],
  defaultPeriod = 'Monthly',
  onPeriodChange,
}: LearningHourCardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriod)

  const handlePeriodChange = (next: string) => {
    setSelectedPeriod(next)
    onPeriodChange?.(next)
  }

  const chartPoints = (data.length > 0 ? data : DEFAULT_MONTHLY_DATA).map(
    (item, idx) => ({
      ...item,
      shortMonth: formatShortMonth(item.month, idx),
    })
  )

  return (
    <section className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 h-full max-md:rounded-[32px] max-md:border-0 max-md:p-1 max-md:gap-2'>
      {/* Header */}
      <div className='flex items-center justify-between gap-3 max-md:px-6 max-md:pt-5 max-md:pb-2'>
        <h2 className='text-xl sm:text-[22px] font-normal text-[#111111] dark:text-white tracking-[-0.01em] max-md:leading-7'>
          {title}
        </h2>

        <div className='relative shrink-0'>
          <select
            aria-label='Select learning hour period'
            value={selectedPeriod}
            onChange={(e) => handlePeriodChange(e.target.value)}
            className='appearance-none h-9 pl-4 pr-8 rounded-full bg-white dark:bg-[#121212] border border-[#E6E6E6] dark:border-white/[0.08] text-xs font-normal text-[#666666] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-[#95FF00]/40 transition cursor-pointer max-md:h-7 max-md:pl-3 max-md:pr-7'
          >
            {periods.map((period) => (
              <option
                key={period}
                value={period}
                className='bg-white dark:bg-[#141414] text-[#111111] dark:text-white'
              >
                {period}
              </option>
            ))}
          </select>
          <ChevronDown className='size-3.5 text-[#8E8E93] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2' />
        </div>
      </div>

      {/* Summary Banner Pill */}
      <div className='rounded-[24px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap border border-[#EBF5E0]/80 dark:border-[#243614] bg-[linear-gradient(90deg,rgba(248,250,247,0.96)_0%,rgba(235,250,214,0.88)_100%)] dark:bg-[linear-gradient(90deg,rgba(14,14,14,0.98)_0%,rgba(34,52,18,0.68)_100%)] max-md:flex-nowrap max-md:gap-2 max-md:border-0 max-md:px-6 max-md:py-4'>
        <span className='text-xs sm:text-sm font-normal text-[#1A1A1A] dark:text-white/90 max-md:text-base max-md:leading-5'>
          {summaryLabel}
        </span>

        <div className='flex items-baseline gap-4'>
          <div className='flex items-baseline gap-1'>
            <span className='font-numeric text-[22px] sm:text-2xl font-normal text-[#111111] dark:text-white leading-none tracking-[-0.02em] max-md:text-[32px]'>
              {hoursCount}
            </span>
            <span className='text-[11px] font-light text-[#555555] dark:text-[#A1A1AA] max-md:text-xs'>
              {hoursUnit}
            </span>
          </div>

          <div className='flex items-baseline gap-1'>
            <span className='font-numeric text-[22px] sm:text-2xl font-normal text-[#111111] dark:text-white leading-none tracking-[-0.02em] max-md:text-[32px]'>
              {minutesCount}
            </span>
            <span className='text-[11px] font-light text-[#555555] dark:text-[#A1A1AA] max-md:text-xs'>
              {minutesUnit}
            </span>
          </div>
        </div>
      </div>

      {/* Inner Chart Container */}
      <div className='rounded-[24px] bg-[#FAFAFA] dark:bg-[#101010] border border-[#F0F0F0] dark:border-white/[0.04] px-3.5 sm:px-4 pt-4 pb-3 flex-1 flex flex-col justify-between min-h-[270px] max-md:min-h-[250px] max-md:rounded-[28px] max-md:border-0 max-md:px-5 max-md:pt-5 max-md:pb-4'>
        <div className='flex-1 flex items-stretch gap-2.5 sm:gap-3'>
          {/* Y-Axis Labels */}
          <div className='flex flex-col justify-between pb-6 pr-0.5 text-[11px] font-light text-[#8E8E93] dark:text-[#71717A] select-none shrink-0 max-md:pb-10 max-md:text-xs'>
            <span className='leading-none'>Hour</span>
            {Y_TICKS.map((tick) => (
              <span key={tick} className='font-numeric leading-none'>
                {tick}
              </span>
            ))}
          </div>

          {/* 12 Monthly Vertical Capsule Tracks + Coral Bars */}
          <div className='flex-1 flex flex-col justify-between'>
            <div className='flex-1 grid grid-cols-12 gap-1.5 sm:gap-2 items-end pt-1 pb-2 min-h-[210px] max-md:min-h-[150px]'>
              {chartPoints.map((point) => {
                const fillPct = clampToScale(point.hours)

                return (
                  <div
                    key={point.shortMonth}
                    className='h-full flex items-end justify-center'
                  >
                    {/* Full-height background capsule */}
                    <div className='relative w-3 sm:w-3.5 h-full rounded-full bg-[#ECECEC] dark:bg-[#1D1D1F] flex items-end justify-center overflow-hidden'>
                      {/* Active coral fill */}
                      <div
                        className='w-full rounded-full transition-all duration-300'
                        style={{
                          height: `${fillPct}%`,
                          minHeight: '14px',
                          background:
                            'linear-gradient(180deg, #FF6D6D 0%, #FF4D4D 100%)',
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Short X-Axis Month Labels */}
            <div className='grid grid-cols-12 gap-1.5 sm:gap-2 pt-1 select-none max-md:pt-2'>
              {chartPoints.map((point) => (
                <span
                  key={`label-${point.shortMonth}`}
                  className='text-center text-[11px] sm:text-xs font-light text-[#7A7A7E] dark:text-[#8E8E93] tracking-tight max-md:justify-self-center max-md:leading-none max-md:tracking-normal max-md:[writing-mode:vertical-rl] max-md:rotate-180'
                >
                  {point.shortMonth}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
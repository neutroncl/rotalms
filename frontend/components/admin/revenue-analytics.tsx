'use client'

import { useState } from 'react'
import { ChevronDown, TrendingDown, TrendingUp } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface AdminRevenueAnalyticsProps {
  /** Zero-data variant of the dashboard (Figma 65:21353). */
  zero?: boolean
  periods?: string[]
  defaultPeriod?: string
  onPeriodChange?: (period: string) => void
  onInstructorsFilterClick?: () => void
  onCoursesFilterClick?: () => void
}

const MONTHS = [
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

const Y_AXIS_TICKS = ['100k', '90k', '70k', '50k', '30k', '10k', '5k'] as const

interface MetricCardProps {
  label: string
  iconSrc: string
  value: string
  trend: 'up' | 'down'
  trendValue: string
  /** Figma puts the trend row above the value for the top row of cards. */
  trendFirst?: boolean
  zero: boolean
}

function MetricCard({
  label,
  iconSrc,
  value,
  trend,
  trendValue,
  trendFirst = false,
  zero,
}: MetricCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown
  const trendColor = zero
    ? 'text-[#8E8E8E]'
    : trend === 'up'
      ? 'text-success'
      : 'text-error'
  const trendIconColor = zero
    ? 'text-[#CACACA]'
    : trend === 'up'
      ? 'text-success'
      : 'text-error'

  const trendRow = (
    <div className='flex items-center gap-1'>
      <TrendIcon className={cn('size-4 shrink-0', trendIconColor)} strokeWidth={1.75} />
      <span
        className={cn(
          'font-numeric text-sm leading-none tracking-[-0.03em]',
          trendColor
        )}
      >
        {zero ? '0' : trendValue}
      </span>
      <span className='text-xs leading-4 font-medium text-[#767676]'>
        Last 30 Days
      </span>
    </div>
  )

  const valueRow = (
    <p className='font-numeric text-[32px] leading-none tracking-[-0.03em] text-[#1e1e1e] dark:text-white'>
      {value}
    </p>
  )

  return (
    <article className='flex flex-1 flex-col rounded-[32px] border border-[#EFEFEF] bg-white p-1 dark:border-white/[0.04] dark:bg-[#0A0A0A]'>
      <div className='flex items-center gap-2 px-5 py-4'>
        <span className='flex size-8 shrink-0 items-center justify-center p-1'>
          <img src={iconSrc} alt='' width={24} height={24} />
        </span>
        <span className='flex-1 text-base leading-6 text-black dark:text-white'>
          {label}
        </span>
      </div>
      <div className='flex flex-1 flex-col gap-4 rounded-[28px] bg-[#FAFAFA] p-5 dark:bg-[#101010]'>
        {trendFirst ? trendRow : valueRow}
        {trendFirst ? valueRow : trendRow}
      </div>
    </article>
  )
}

function FilterPill({
  iconSrc,
  label,
  className,
  onClick,
}: {
  iconSrc: string
  label: string
  className?: string
  onClick?: () => void
}) {
  return (
    <button
      type='button'
      aria-haspopup='listbox'
      onClick={onClick}
      className={cn(
        'flex items-center gap-1 rounded-[500px] border border-[#EFEFEF] py-2 pr-2 pl-3 text-xs leading-4 font-medium text-[#757575] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:hover:bg-white/[0.04]',
        className
      )}
    >
      <img src={iconSrc} alt='' width={16} height={16} />
      <span className='flex-1 text-left'>{label}</span>
      <img src='/icons/chevron-down-icon.svg' alt='' width={16} height={16} />
    </button>
  )
}

interface RevenueChartProps {
  zero: boolean
}

function RevenueChart({ zero }: RevenueChartProps) {
  return (
    <div className='flex min-h-[378px] w-full shrink-0 overflow-x-auto rounded-[28px] border border-[#EFEFEF] xl:min-h-0 xl:w-[538px] xl:self-stretch xl:overflow-hidden dark:border-white/[0.04]'>
      <div className='relative flex min-h-[378px] w-full min-w-[536px] flex-1 items-end p-6 xl:min-h-0'>
      {/* Chart curves */}
      <img
        src='/icons/revenue-analytics-chart.svg'
        alt=''
        width={426}
        height={301}
        className={cn(
          'pointer-events-none absolute top-[20px] left-[32.5px] max-w-none select-none',
          zero && 'opacity-40 grayscale'
        )}
      />

      {/* Legend */}
      <div className='absolute top-[15px] left-5 flex w-[55px] flex-col'>
        <div className='flex items-center gap-1'>
          <img src='/icons/legend-dot-green.svg' alt='' width={4} height={4} />
          <span className='text-xs leading-4 font-medium text-[#757575]'>
            Income
          </span>
        </div>
        <div className='flex items-center gap-1'>
          <img src='/icons/legend-dot-red.svg' alt='' width={4} height={4} />
          <span className='text-xs leading-4 font-medium text-[#757575]'>
            revenue
          </span>
        </div>
      </div>

      {/* X-axis month labels */}
      {MONTHS.map((month) => (
        <div
          key={month}
          className='flex min-w-0 flex-1 flex-col items-center'
        >
          <span className='text-center text-xs leading-4 font-medium whitespace-nowrap text-[#757575]'>
            {month}
          </span>
        </div>
      ))}

      {/* Y-axis labels */}
      <div className='flex shrink-0 flex-col items-center justify-between self-stretch pb-6 text-xs leading-4 font-medium whitespace-nowrap text-[#757575]'>
        {Y_AXIS_TICKS.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>

      {/* Tooltip pin for May */}
      {!zero ? (
        <div className='absolute top-[58px] left-[285px] z-10 flex w-[217px] flex-col gap-3 rounded-[12px] border border-[#EFEFEF] bg-white p-4 drop-shadow-[0px_25px_25px_#00000040] dark:border-white/[0.08] dark:bg-[#141414]'>
          <div className='absolute top-[-22px] left-[108px] flex h-[21px] w-0 items-center justify-center'>
            <img
              src='/icons/tooltip-pointer-line.svg'
              alt=''
              width={21}
              height={1}
              className='max-w-none rotate-90'
            />
          </div>

          <div className='flex items-center justify-between text-sm leading-5 text-[#1f1f1f] dark:text-white'>
            <span>May</span>
            <span>2026</span>
          </div>

          <div className='flex w-full items-center justify-center'>
            <img
              src='/icons/tooltip-divider.svg'
              alt=''
              width={185}
              height={1}
              className='max-w-none rotate-180'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <div className='flex items-center gap-1'>
              <img
                src='/icons/legend-dot-green.svg'
                alt=''
                width={4}
                height={4}
              />
              <span className='flex-1 text-xs leading-4 font-medium text-[#757575]'>
                revenue
              </span>
              <span className='text-right text-xs leading-4 font-medium text-[#1f1f1f] dark:text-white'>
                $101.950
              </span>
            </div>
            <div className='flex items-center gap-1'>
              <img
                src='/icons/legend-dot-red.svg'
                alt=''
                width={4}
                height={4}
              />
              <span className='flex-1 text-xs leading-4 font-medium text-[#757575]'>
                Refund
              </span>
              <span className='text-right text-xs leading-4 font-medium text-[#1f1f1f] dark:text-white'>
                $12.500
              </span>
            </div>
          </div>
        </div>
      ) : null}
      </div>
    </div>
  )
}

export default function AdminRevenueAnalytics({
  zero = false,
  periods = ['Monthly', 'Weekly', 'Yearly'],
  defaultPeriod = 'Monthly',
  onPeriodChange,
  onInstructorsFilterClick,
  onCoursesFilterClick,
}: AdminRevenueAnalyticsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriod)

  const handlePeriodChange = (next: string) => {
    setSelectedPeriod(next)
    onPeriodChange?.(next)
  }

  return (
    <section
      aria-label='Revenue Analytics'
      className='rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'
    >
      <div className='flex flex-wrap items-center gap-2 px-6 py-4'>
        <h2 className='flex-1 text-2xl leading-8 text-black dark:text-white'>
          Revenue Analytics
        </h2>

        <FilterPill
          iconSrc='/icons/filter-instructors-icon.svg'
          label='All instructors'
          className='w-[179px]'
          onClick={onInstructorsFilterClick}
        />
        <FilterPill
          iconSrc='/icons/filter-courses-icon.svg'
          label='All courses'
          className='w-[158px]'
          onClick={onCoursesFilterClick}
        />

        <div className='relative'>
          <select
            aria-label='Select revenue analytics period'
            value={selectedPeriod}
            onChange={(event) => handlePeriodChange(event.target.value)}
            className='h-8 appearance-none rounded-[500px] border border-[#EFEFEF] bg-transparent py-2 pr-8 pl-3 text-xs leading-4 font-medium text-[#757575] transition-colors hover:bg-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#95FF00]/40 dark:border-white/[0.08] dark:hover:bg-white/[0.04]'
          >
            {periods.map((period) => (
              <option
                key={period}
                value={period}
                className='bg-white text-[#1e1e1e] dark:bg-[#141414] dark:text-white'
              >
                {period}
              </option>
            ))}
          </select>
          <ChevronDown className='pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2 text-[#757575]' />
        </div>
      </div>

      <div className='flex flex-col gap-2 xl:flex-row xl:items-stretch'>
        <div className='flex flex-1 flex-col gap-3'>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <MetricCard
              label='Net Income'
              iconSrc='/icons/bar-chart-icon.svg'
              value={zero ? '$0,00' : '$6,544,00'}
              trend='up'
              trendValue='+18.6'
              trendFirst
              zero={zero}
            />
            <MetricCard
              label='Total revenue'
              iconSrc='/icons/wallet-icon.svg'
              value={zero ? '$0,00' : '$6,544,00'}
              trend='down'
              trendValue='-2.6'
              trendFirst
              zero={zero}
            />
          </div>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <MetricCard
              label='Refund Amount'
              iconSrc='/icons/refund-icon.svg'
              value={zero ? '$0,00' : '$544,00'}
              trend='up'
              trendValue='+18.6'
              zero={zero}
            />
            <MetricCard
              label='Payment Success Rate'
              iconSrc='/icons/badge-check-icon.svg'
              value={zero ? '0%' : '86.4%'}
              trend='down'
              trendValue='-2.6'
              zero={zero}
            />
            <MetricCard
              label='Payment Failure Rate'
              iconSrc='/icons/payment-failure-icon.svg'
              value={zero ? '0%' : '13.6%'}
              trend='down'
              trendValue='-2.6'
              zero={zero}
            />
          </div>
        </div>

        <RevenueChart zero={zero} />
      </div>
    </section>
  )
}

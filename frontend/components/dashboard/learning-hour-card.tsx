'use client'

import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const MONTHLY_HOURS = [
  { month: 'Jan', hours: 8 },
  { month: 'Feb', hours: 15 },
  { month: 'Mar', hours: 15 },
  { month: 'Apr', hours: 4 },
  { month: 'May', hours: 18 },
  { month: 'Jun', hours: 8 },
  { month: 'Jul', hours: 15 },
  { month: 'Aug', hours: 8 },
  { month: 'Sep', hours: 14 },
  { month: 'Oct', hours: 4 },
  { month: 'Nov', hours: 6 },
  { month: 'Dec', hours: 9 },
]

const MAX_HOURS = 30

export default function LearningHourCard() {
  const [period, setPeriod] = useState('monthly')

  return (
    <div className='bg-card rounded-3xl p-5 flex flex-col justify-between gap-4 border border-border/50 h-full'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-medium'>Learning Hour</h2>

        <Select value={period} onValueChange={(val) => val && setPeriod(val)}>
          <SelectTrigger
            size='sm'
            className='rounded-full px-3 text-xs text-muted-foreground bg-background'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='monthly'>Monthly</SelectItem>
            <SelectItem value='weekly'>Weekly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='rounded-2xl bg-lime-50/80 border border-lime-200/50 px-4 py-3 flex items-center justify-between gap-2'>
        <span className='text-xs text-foreground/80'>
          All the time you spent learning
        </span>
        <div className='flex items-baseline gap-2 shrink-0'>
          <span>
            <strong className='text-xl font-semibold'>24</strong>{' '}
            <span className='text-[11px] text-muted-foreground'>Hour</span>
          </span>
          <span>
            <strong className='text-xl font-semibold'>41</strong>{' '}
            <span className='text-[11px] text-muted-foreground'>Minute</span>
          </span>
        </div>
      </div>

      {/* Bar chart */}
      <div className='rounded-2xl bg-muted/30 p-4 flex gap-3 items-end pt-5'>
        {/* Y-axis labels */}
        <div className='flex flex-col justify-between h-44 text-[10px] text-muted-foreground pb-5'>
          <span>Hour</span>
          <span>25</span>
          <span>20</span>
          <span>15</span>
          <span>10</span>
          <span>5</span>
        </div>

        {/* 12 month tracks */}
        <div className='flex-1 grid grid-cols-12 gap-1.5 items-end'>
          {MONTHLY_HOURS.map((item) => {
            const heightPct = Math.max(
              10,
              Math.round((item.hours / MAX_HOURS) * 100)
            )
            return (
              <div
                key={item.month}
                className='flex flex-col items-center gap-2'
              >
                <div className='w-2.5 sm:w-3 h-44 rounded-full bg-muted flex items-end overflow-hidden'>
                  <div
                    className='w-full rounded-full bg-rose-500 transition-all'
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className='text-[10px] text-muted-foreground'>
                  {item.month}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function CompetenciesCard() {
  const [range, setRange] = useState('all')

  return (
    <div className='bg-card rounded-3xl p-6 flex flex-col justify-between gap-4 border border-border/50 h-full'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-medium'>Core Competencies</h2>

        <Select value={range} onValueChange={(val) => val && setRange(val)}>
          <SelectTrigger
            size='sm'
            className='rounded-full px-3 text-xs text-muted-foreground bg-background'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All time</SelectItem>
            <SelectItem value='month'>This month</SelectItem>
            <SelectItem value='week'>This week</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='relative flex items-center justify-center my-auto py-2'>
        <svg viewBox='0 0 360 250' className='w-full max-w-[24rem] h-auto'>
          {/* Outer faint ring */}
          <circle
            cx='180'
            cy='130'
            r='98'
            fill='none'
            stroke='currentColor'
            className='text-border/60'
            strokeWidth='1'
          />

          {/* Donut Arcs (circumference = 2 * pi * 78 ≈ 490) */}
          {/* Top-left: UI Design 33% */}
          <circle
            cx='180'
            cy='130'
            r='78'
            fill='none'
            stroke='#FF7A3D'
            strokeWidth='24'
            strokeLinecap='round'
            strokeDasharray='142 490'
            transform='rotate(-165 180 130)'
          />

          {/* Top-right: Prototyping 32% */}
          <circle
            cx='180'
            cy='130'
            r='78'
            fill='none'
            stroke='#FF9666'
            strokeWidth='24'
            strokeLinecap='round'
            strokeDasharray='136 490'
            transform='rotate(-52 180 130)'
          />

          {/* Bottom-right: Product Strategy 32% */}
          <circle
            cx='180'
            cy='130'
            r='78'
            fill='none'
            stroke='#FDE2D4'
            strokeWidth='24'
            strokeLinecap='round'
            strokeDasharray='110 490'
            transform='rotate(56 180 130)'
          />

          {/* Bottom-left: Research & Testing 33% */}
          <circle
            cx='180'
            cy='130'
            r='78'
            fill='none'
            stroke='#F7B294'
            strokeWidth='24'
            strokeLinecap='round'
            strokeDasharray='115 490'
            transform='rotate(146 180 130)'
          />

          {/* Center label */}
          <text
            x='180'
            y='132'
            textAnchor='middle'
            className='fill-foreground text-2xl font-semibold'
          >
            100%
          </text>
          <text
            x='180'
            y='148'
            textAnchor='middle'
            className='fill-muted-foreground text-[11px]'
          >
            Total
          </text>

          {/* Leader lines & labels */}
          {/* Top-left */}
          <polyline
            points='125,74 102,42 74,42'
            fill='none'
            stroke='currentColor'
            className='text-foreground/70'
            strokeWidth='1'
          />
          <circle cx='125' cy='74' r='2.5' className='fill-foreground' />
          <text
            x='10'
            y='44'
            className='fill-foreground text-[11px] font-medium'
          >
            UI Design
          </text>
          <text x='10' y='58' className='fill-muted-foreground text-[10px]'>
            33%
          </text>

          {/* Top-right */}
          <polyline
            points='236,74 260,42 284,42'
            fill='none'
            stroke='currentColor'
            className='text-foreground/70'
            strokeWidth='1'
          />
          <circle cx='236' cy='74' r='2.5' className='fill-foreground' />
          <text
            x='290'
            y='44'
            className='fill-foreground text-[11px] font-medium'
          >
            Prototyping
          </text>
          <text x='290' y='58' className='fill-muted-foreground text-[10px]'>
            32%
          </text>

          {/* Bottom-left */}
          <polyline
            points='128,186 105,222 76,222'
            fill='none'
            stroke='currentColor'
            className='text-foreground/70'
            strokeWidth='1'
          />
          <circle cx='128' cy='186' r='2.5' className='fill-foreground' />
          <text
            x='10'
            y='224'
            className='fill-foreground text-[11px] font-medium'
          >
            Prototyping
          </text>
          <text x='10' y='238' className='fill-muted-foreground text-[10px]'>
            33%
          </text>

          {/* Bottom-right */}
          <polyline
            points='230,186 248,222 272,222'
            fill='none'
            stroke='currentColor'
            className='text-foreground/70'
            strokeWidth='1'
          />
          <circle cx='230' cy='186' r='2.5' className='fill-foreground' />
          <text
            x='276'
            y='224'
            className='fill-foreground text-[11px] font-medium'
          >
            Product Strategy
          </text>
          <text x='276' y='238' className='fill-muted-foreground text-[10px]'>
            32%
          </text>
        </svg>
      </div>
    </div>
  )
}
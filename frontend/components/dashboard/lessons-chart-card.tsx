'use client'

import { useId } from 'react'

export interface LessonsChartCardProps {
  title?: string
  periodLabel?: string
  completedCount?: number
  unitLabel?: string
  deltaLabel?: string
  points?: number[]
}

const DEFAULT_POINTS = [42, 48, 36, 68, 74, 54, 46, 78, 86, 62, 72, 66]

export default function LessonsChartCard({
  title = 'Lessons Completed',
  periodLabel = 'Last 30 Days',
  completedCount = 42,
  unitLabel = 'Completed',
  deltaLabel = '+12.6',
  points = DEFAULT_POINTS,
}: LessonsChartCardProps) {
  const uid = useId().replace(/:/g, '')
  const gridFadeId = `lessons-grid-fade-${uid}`
  const lineStrokeId = `lessons-line-stroke-${uid}`

  const svgW = 340
  const svgH = 156
  const gridLineCount = 11
  const gridPadX = 6
  const gridTopY = 6
  const gridBottomY = 104

  const usableGridWidth = Math.max(0, svgW - gridPadX * 2)
  const gridXs = Array.from({ length: gridLineCount }, (_, i) =>
    gridLineCount <= 1
      ? svgW / 2
      : gridPadX + (i / (gridLineCount - 1)) * usableGridWidth
  )

  const safePoints = points.length > 0 ? points : DEFAULT_POINTS
  const minVal = Math.min(...safePoints)
  const maxVal = Math.max(...safePoints)
  const spanVal = Math.max(1, maxVal - minVal)

  const coords = safePoints.map((val, idx) => {
    const x =
      safePoints.length <= 1
        ? svgW / 2
        : gridPadX + (idx / (safePoints.length - 1)) * usableGridWidth
    const normalized = (val - minVal) / spanVal
    const y = gridBottomY - normalized * (gridBottomY - gridTopY - 12)
    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) }
  })

  const stepPath = coords
    .map((pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`
      const prev = coords[idx - 1]
      return `H ${pt.x} V ${pt.y}`
    })
    .join(' ')

  return (
    <section className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 flex-1 font-[family-name:var(--font-neue-machina)]'>
      {/* Header */}
      <div className='flex items-center justify-between gap-3'>
        <h3 className='text-sm sm:text-base font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'>
          {title}
        </h3>
        <span className='text-xs font-light text-[#8E8E93] dark:text-[#71717A]'>
          {periodLabel}
        </span>
      </div>

      {/* Stat Value + Delta */}
      <div className='flex items-baseline justify-between gap-3'>
        <div className='flex items-baseline gap-2'>
          <span className='font-numeric text-3xl sm:text-[34px] font-normal leading-none tracking-[-0.02em] text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums'>
            {completedCount}
          </span>
          <span className='text-xs font-light text-[#8E8E93] dark:text-[#71717A]'>
            {unitLabel}
          </span>
        </div>

        <span className='font-numeric text-xs font-normal text-[#34C759] tabular-nums'>
          {deltaLabel}
        </span>
      </div>

      {/* Step Line Chart with Vertical Grid Lines */}
      <div className='w-full overflow-hidden pt-1'>
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className='w-full h-auto block select-none'
          role='img'
          aria-label={`${title}: ${completedCount} ${unitLabel}`}
        >
          <defs>
            <linearGradient id={gridFadeId} x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#EFEFEF' stopOpacity='0' />
              <stop offset='25%' stopColor='#EFEFEF' stopOpacity='1' />
              <stop offset='72%' stopColor='#EFEFEF' stopOpacity='1' />
              <stop offset='100%' stopColor='#EFEFEF' stopOpacity='0' />
            </linearGradient>

            <linearGradient id={lineStrokeId} x1='0' y1='0' x2='1' y2='0'>
              <stop offset='0%' stopColor='#95FF00' />
              <stop offset='100%' stopColor='#34C759' />
            </linearGradient>
          </defs>

          {/* Vertical Grid Lines */}
          <g>
            {gridXs.map((x, idx) => (
              <line
                key={idx}
                x1={x}
                y1={gridTopY}
                x2={x}
                y2={gridBottomY}
                stroke={`url(#${gridFadeId})`}
                strokeWidth='1'
                className='opacity-90 dark:opacity-15'
              />
            ))}
          </g>

          {/* Step Trend Line */}
          <path
            d={stepPath}
            fill='none'
            stroke={`url(#${lineStrokeId})`}
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
    </section>
  )
}
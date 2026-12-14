'use client'

import { useId } from 'react'

export interface LessonsChartCardProps {
  title?: string
  periodLabel?: string
  completedCount?: number
  statusLabel?: string
  deltaText?: string
  /** Values between 0 and 100 */
  values?: number[]
}

const DEFAULT_VALUES = [8, 8, 56, 36, 14, 14, 86, 86, 40, 40, 88, 88]

function buildSmoothStepPath(
  values: number[],
  width: number,
  height: number,
  padX = 6,
  padY = 12,
  cornerRadius = 11
): string {
  if (values.length === 0) return ''
  if (values.length === 1) {
    const y = height - padY - (values[0] / 100) * (height - padY * 2)
    return `M ${padX} ${y.toFixed(2)} L ${(width - padX).toFixed(2)} ${y.toFixed(2)}`
  }

  const usableW = width - padX * 2
  const usableH = height - padY * 2
  const stepX = usableW / (values.length - 1)

  const points = values.map((v, i) => {
    const clamped = Math.max(0, Math.min(100, v))
    return {
      x: padX + i * stepX,
      y: height - padY - (clamped / 100) * usableH,
    }
  })

  const segments: Array<{ x1: number; y1: number; x2: number; y2: number }> = []
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i]
    const next = points[i + 1]
    if (Math.abs(next.x - curr.x) > 0.01) {
      segments.push({ x1: curr.x, y1: curr.y, x2: next.x, y2: curr.y })
    }
    if (Math.abs(next.y - curr.y) > 0.01) {
      segments.push({ x1: next.x, y1: curr.y, x2: next.x, y2: next.y })
    }
  }

  if (segments.length === 0) {
    return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  }

  let d = `M ${segments[0].x1.toFixed(2)} ${segments[0].y1.toFixed(2)}`

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]
    const nextSeg = segments[i + 1]

    if (!nextSeg) {
      d += ` L ${seg.x2.toFixed(2)} ${seg.y2.toFixed(2)}`
      break
    }

    const dx = seg.x2 - seg.x1
    const dy = seg.y2 - seg.y1
    const segLen = Math.hypot(dx, dy)

    const nextDx = nextSeg.x2 - nextSeg.x1
    const nextDy = nextSeg.y2 - nextSeg.y1
    const nextLen = Math.hypot(nextDx, nextDy)

    const r = Math.min(cornerRadius, segLen * 0.45, nextLen * 0.45)

    if (r > 0.5 && segLen > 0 && nextLen > 0) {
      const ux1 = dx / segLen
      const uy1 = dy / segLen
      const ux2 = nextDx / nextLen
      const uy2 = nextDy / nextLen

      const beforeCornerX = seg.x2 - ux1 * r
      const beforeCornerY = seg.y2 - uy1 * r
      const afterCornerX = nextSeg.x1 + ux2 * r
      const afterCornerY = nextSeg.y1 + uy2 * r

      d += ` L ${beforeCornerX.toFixed(2)} ${beforeCornerY.toFixed(2)}`
      d += ` Q ${seg.x2.toFixed(2)} ${seg.y2.toFixed(2)} ${afterCornerX.toFixed(2)} ${afterCornerY.toFixed(2)}`
    } else {
      d += ` L ${seg.x2.toFixed(2)} ${seg.y2.toFixed(2)}`
    }
  }

  return d
}

export default function LessonsChartCard({
  title = 'Lessons Completed',
  periodLabel = 'Last 30 Days',
  completedCount = 42,
  statusLabel = 'Completed',
  deltaText = '+12.6',
  values = DEFAULT_VALUES,
}: LessonsChartCardProps) {
  const uid = useId().replace(/:/g, '')
  const gridFadeId = `lessons-grid-fade-${uid}`

  const svgW = 340
  const svgH = 156
  const gridLineCount = 11
  const gridPadX = 6
  const gridTopY = 6
  const gridBottomY = 104

  const gridXs = Array.from({ length: gridLineCount }, (_, i) => {
    if (gridLineCount === 1) return svgW / 2
    return gridPadX + (i / (gridLineCount - 1)) * (svgW - gridPadX * 2)
  })

  const stepPath = buildSmoothStepPath(values, svgW, svgH, gridPadX, 12, 11)

  return (
    <section className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 flex-1'>
      {/* Header */}
      <div className='flex items-baseline justify-between gap-3'>
        <h3 className='text-lg sm:text-[20px] font-normal text-[#111111] dark:text-white tracking-[-0.01em]'>
          {title}
        </h3>
        <span className='text-xs font-light text-[#8E8E93] dark:text-[#71717A] shrink-0'>
          {periodLabel}
        </span>
      </div>

      {/* KPI Row */}
      <div className='flex items-baseline justify-between gap-3'>
        <div className='flex items-baseline gap-2'>
          <span className='font-numeric text-3xl sm:text-[34px] font-normal leading-none tracking-[-0.02em] text-[#111111] dark:text-white'>
            {completedCount}
          </span>
          <span className='text-xs sm:text-sm font-light text-[#7A7A7E] dark:text-[#8E8E93]'>
            {statusLabel}
          </span>
        </div>

        <span className='font-numeric text-xs sm:text-sm font-normal text-[#24B452] dark:text-[#34C759]'>
          {deltaText}
        </span>
      </div>

      {/* Step Chart with Vertical #EFEFEF Background Grid Lines */}
      <div className='w-full pt-1'>
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className='w-full h-36 sm:h-40 overflow-visible select-none'
          role='img'
          aria-label={`${title}: ${completedCount} ${statusLabel}`}
        >
          <defs>
            <linearGradient
              id={gridFadeId}
              gradientUnits='userSpaceOnUse'
              x1='0'
              y1={gridTopY}
              x2='0'
              y2={gridBottomY}
            >
              <stop offset='0%' stopColor='#EFEFEF' stopOpacity='0' />
              <stop offset='25%' stopColor='#EFEFEF' stopOpacity='1' />
              <stop offset='72%' stopColor='#EFEFEF' stopOpacity='1' />
              <stop offset='100%' stopColor='#EFEFEF' stopOpacity='0' />
            </linearGradient>
          </defs>

          {gridXs.map((x, idx) => (
            <line
              key={idx}
              x1={x}
              y1={gridTopY}
              x2={x}
              y2={gridBottomY}
              stroke={`url(#${gridFadeId})`}
              strokeWidth='1.5'
            />
          ))}

          <path
            d={stepPath}
            fill='none'
            stroke='#95FF00'
            strokeWidth='3.25'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
    </section>
  )
}
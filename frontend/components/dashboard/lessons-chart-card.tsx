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

const DEFAULT_POINTS = [6, 10, 56, 36, 28, 12, 12, 92, 36, 36, 92, 92]

function fmt(n: number): string {
  return n.toFixed(2)
}

function buildFrame75Path(
  coords: Array<{ x: number; y: number }>,
  cornerRadius: number
): string {
  if (coords.length === 0) return ''
  if (coords.length === 1) return `M ${fmt(coords[0].x)} ${fmt(coords[0].y)}`

  const corners: Array<{ x: number; y: number }> = [coords[0]]
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1]
    const curr = coords[i]
    if (prev.x !== curr.x && prev.y !== curr.y) {
      corners.push({ x: curr.x, y: prev.y })
    }
    corners.push(curr)
  }

  if (corners.length < 3) {
    return corners
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${fmt(p.x)} ${fmt(p.y)}`)
      .join(' ')
  }

  let d = `M ${fmt(corners[0].x)} ${fmt(corners[0].y)}`

  for (let i = 1; i < corners.length - 1; i++) {
    const pPrev = corners[i - 1]
    const pCurr = corners[i]
    const pNext = corners[i + 1]

    const v1x = pPrev.x - pCurr.x
    const v1y = pPrev.y - pCurr.y
    const v2x = pNext.x - pCurr.x
    const v2y = pNext.y - pCurr.y

    const len1 = Math.hypot(v1x, v1y)
    const len2 = Math.hypot(v2x, v2y)

    if (len1 < 0.001 || len2 < 0.001) {
      d += ` L ${fmt(pCurr.x)} ${fmt(pCurr.y)}`
      continue
    }

    const r = Math.min(cornerRadius, len1 * 0.45, len2 * 0.45)
    const startX = pCurr.x + (v1x / len1) * r
    const startY = pCurr.y + (v1y / len1) * r
    const endX = pCurr.x + (v2x / len2) * r
    const endY = pCurr.y + (v2y / len2) * r

    d += ` L ${fmt(startX)} ${fmt(startY)} Q ${fmt(pCurr.x)} ${fmt(pCurr.y)} ${fmt(endX)} ${fmt(endY)}`
  }

  const last = corners[corners.length - 1]
  d += ` L ${fmt(last.x)} ${fmt(last.y)}`
  return d
}

export default function LessonsChartCard({
  title = 'Lessons Completed',
  periodLabel = 'Last 30 Days',
  completedCount = 42,
  unitLabel = 'Completed',
  deltaLabel = '+12.6',
  points = DEFAULT_POINTS,
}: LessonsChartCardProps) {
  const uid = useId().replace(/:/g, '')
  const lineGradientId = `lessons-line-grad-${uid}`

  const svgW = 340
  const svgH = 176
  const gridLineCount = 11
  const gridPadX = 10
  const gridTopY = 8
  const gridBottomY = 166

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
    const y = gridBottomY - 6 - normalized * (gridBottomY - gridTopY - 18)
    return { x, y }
  })

  const curvePath = buildFrame75Path(coords, 14)

  return (
    <section
      style={{ fontFamily: "var(--font-lato), 'Lato', sans-serif" }}
      className='bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 flex-1 font-[family-name:var(--font-lato)] max-md:flex-none max-md:gap-3 max-md:rounded-[32px] max-md:border-0 max-md:p-6'
    >
      {/* Header */}
      <div className='flex items-center justify-between gap-3'>
        <h3 className='text-sm sm:text-[15px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] max-md:text-xl max-md:leading-7'>
          {title}
        </h3>
        <span className='text-xs font-light text-[#1e1e1e]/55 dark:text-[#E0E0E0]/55 max-md:text-sm'>
          {periodLabel}
        </span>
      </div>

      {/* Stat Value + Delta */}
      <div className='flex items-baseline justify-between gap-3'>
        <div className='flex items-baseline gap-2'>
          <span
            style={{
              fontFamily:
                "var(--font-neue-machina), var(--font-lato), sans-serif",
            }}
            className='font-[family-name:var(--font-neue-machina)] text-3xl sm:text-[34px] font-normal leading-none tracking-[-0.02em] text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums max-md:text-[40px]'
          >
            {completedCount}
          </span>
          <span className='text-xs font-light text-[#1e1e1e]/55 dark:text-[#E0E0E0]/55 max-md:text-base'>
            {unitLabel}
          </span>
        </div>

        <span
          style={{
            fontFamily:
              "var(--font-neue-machina), var(--font-lato), sans-serif",
          }}
          className='font-[family-name:var(--font-neue-machina)] text-xs font-normal text-[#2EB85C] dark:text-[#34C759] tabular-nums max-md:text-sm'
        >
          {deltaLabel}
        </span>
      </div>

      {/* Vertical Grid Lines + Lime Curve */}
      <div className='w-full overflow-hidden pt-1 max-md:pt-0'>
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          preserveAspectRatio='none'
          className='w-full h-auto block select-none max-md:h-[90px]'
          role='img'
          aria-label={`${title}: ${completedCount} ${unitLabel}`}
        >
          <defs>
            <linearGradient id={lineGradientId} x1='0' y1='0' x2='1' y2='0'>
              <stop offset='0%' stopColor='#74F500' />
              <stop offset='50%' stopColor='#89FF00' />
              <stop offset='100%' stopColor='#7CF800' />
            </linearGradient>
          </defs>

          <g aria-hidden='true'>
            {gridXs.map((x, idx) => (
              <line
                key={idx}
                x1={fmt(x)}
                y1={gridTopY}
                x2={fmt(x)}
                y2={gridBottomY}
                stroke='currentColor'
                strokeWidth='1'
                className='text-[#1e1e1e]/[0.12] dark:text-white/[0.14]'
              />
            ))}
          </g>

          <path
            d={curvePath}
            fill='none'
            stroke={`url(#${lineGradientId})`}
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
    </section>
  )
}
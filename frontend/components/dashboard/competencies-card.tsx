'use client'

import { useId, useMemo } from 'react'

export interface CompetencyItem {
  id?: string
  label?: string
  name?: string
  title?: string
  value?: number
  score?: number
  percentage?: number
  progress?: number
  count?: number
  color?: string
}

export interface CompetenciesCardProps {
  title?: string
  subtitle?: string
  items?: CompetencyItem[]
  innerRadius?: number
  outerRadius?: number
}

const DEFAULT_COMPETENCIES: CompetencyItem[] = [
  { id: 'ux', label: 'UX Research', value: 34, color: '#95FF00' },
  { id: 'ui', label: 'Visual & UI', value: 28, color: '#34C759' },
  { id: 'proto', label: 'Prototyping', value: 22, color: '#FF6B4A' },
  { id: 'systems', label: 'Design Systems', value: 16, color: '#FFD60A' },
]

function getItemWeight(item: CompetencyItem): number {
  const raw =
    item.value ?? item.score ?? item.percentage ?? item.progress ?? item.count ?? 0
  return typeof raw === 'number' && Number.isFinite(raw) ? Math.max(0, raw) : 0
}

function getItemLabel(item: CompetencyItem, index: number): string {
  return item.label || item.name || item.title || `Competency ${index + 1}`
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, startAngle)
  const end = polarToCartesian(cx, cy, r, endAngle)
  const largeArcFlag = Math.abs(endAngle - startAngle) > 180 ? '1' : '0'
  const sweepFlag = endAngle >= startAngle ? '1' : '0'

  return [
    'M',
    start.x.toFixed(2),
    start.y.toFixed(2),
    'A',
    r.toFixed(2),
    r.toFixed(2),
    0,
    largeArcFlag,
    sweepFlag,
    end.x.toFixed(2),
    end.y.toFixed(2),
  ].join(' ')
}

export default function CompetenciesCard({
  title = 'Core Competencies',
  subtitle = 'Skill distribution across modules',
  items = DEFAULT_COMPETENCIES,
  innerRadius = 56,
  outerRadius = 86,
}: CompetenciesCardProps) {
  const uid = useId().replace(/:/g, '')
  const cx = 110
  const cy = 110
  const midR = (innerRadius + outerRadius) / 2
  const strokeWidth = Math.max(8, outerRadius - innerRadius)

  const segments = useMemo(() => {
    const total = items.reduce((acc, item) => acc + getItemWeight(item), 0)
    if (total <= 0) return []

    const gapDeg = items.length > 1 ? 4 : 0
    const usableDeg = Math.max(0, 360 - gapDeg * items.length)

    return items
      .reduce<
        Array<{
          item: CompetencyItem
          startAngle: number
          endAngle: number
          midAngle: number
          nextCursor: number
        }>
      >((acc, item) => {
        const prevCursor = acc.length > 0 ? acc[acc.length - 1].nextCursor : -90
        const span = (getItemWeight(item) / total) * usableDeg
        const startAngle = prevCursor
        const endAngle = startAngle + span
        const midAngle = startAngle + span / 2

        acc.push({
          item,
          startAngle,
          endAngle,
          midAngle,
          nextCursor: endAngle + gapDeg,
        })
        return acc
      }, [])
      .map(({ item, startAngle, endAngle, midAngle }) => ({
        item,
        startAngle,
        endAngle,
        midAngle,
        midR,
      }))
  }, [items, midR])

  const totalWeight = useMemo(
    () => items.reduce((acc, item) => acc + getItemWeight(item), 0),
    [items]
  )

  return (
    <section
      aria-labelledby={`competencies-title-${uid}`}
      className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-5 h-full font-[family-name:var(--font-neue-machina)]'
    >
      <div>
        <h3
          id={`competencies-title-${uid}`}
          className='text-sm sm:text-base font-normal text-[#1e1e1e] dark:text-[#E0E0E0]'
        >
          {title}
        </h3>
        <p className='text-xs font-light text-[#8E8E93] dark:text-[#71717A] mt-0.5'>
          {subtitle}
        </p>
      </div>

      <div className='flex flex-col sm:flex-row items-center justify-between gap-5 my-auto'>
        <div className='relative size-[220px] shrink-0'>
          <svg
            viewBox='0 0 220 220'
            className='w-full h-full block select-none'
            role='img'
            aria-label={title}
          >
            <circle
              cx={cx}
              cy={cy}
              r={midR}
              fill='none'
              stroke='currentColor'
              strokeWidth={strokeWidth}
              className='text-[#F3F3F5] dark:text-white/[0.05]'
            />

            {segments.map(({ item, startAngle, endAngle }, idx) => {
              const label = getItemLabel(item, idx)
              const color = item.color || '#95FF00'
              const pathData = describeArc(cx, cy, midR, startAngle, endAngle)

              return (
                <path
                  key={item.id ?? `${label}-${idx}`}
                  d={pathData}
                  fill='none'
                  stroke={color}
                  strokeWidth={strokeWidth}
                  strokeLinecap='round'
                  className='transition-opacity hover:opacity-85'
                >
                  <title>
                    {label}: {getItemWeight(item)}
                  </title>
                </path>
              )
            })}
          </svg>

          <div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center'>
            <span className='font-numeric text-2xl sm:text-[26px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums leading-none'>
              {totalWeight}
            </span>
            <span className='text-[11px] font-light text-[#8E8E93] dark:text-[#71717A] mt-1'>
              Total Points
            </span>
          </div>
        </div>

        <ul className='w-full flex flex-col gap-3'>
          {items.map((item, idx) => {
            const label = getItemLabel(item, idx)
            const weight = getItemWeight(item)
            const pct =
              totalWeight > 0 ? Math.round((weight / totalWeight) * 100) : 0

            return (
              <li
                key={item.id ?? `${label}-${idx}`}
                className='flex items-center justify-between gap-3 text-xs sm:text-sm'
              >
                <div className='flex items-center gap-2.5 min-w-0'>
                  <span
                    className='size-2.5 rounded-full shrink-0'
                    style={{ backgroundColor: item.color || '#95FF00' }}
                  />
                  <span className='text-[#1e1e1e] dark:text-[#E0E0E0] truncate'>
                    {label}
                  </span>
                </div>

                <span className='font-numeric text-xs text-[#8E8E93] dark:text-[#71717A] tabular-nums shrink-0'>
                  {pct}%
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
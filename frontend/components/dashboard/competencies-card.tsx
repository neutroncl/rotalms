'use client'

import { useId, useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'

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
  periods?: string[]
  defaultPeriod?: string
  onPeriodChange?: (period: string) => void
}

const DEFAULT_COMPETENCIES: CompetencyItem[] = [
  { id: 'ui-design', label: 'UI Design', value: 33, color: '#FF8A54' },
  { id: 'prototyping-right', label: 'Prototyping', value: 32, color: '#B35B3B' },
  { id: 'product-strategy', label: 'Product Strategy', value: 32, color: '#3F2217' },
  { id: 'prototyping-left', label: 'Prototyping', value: 33, color: '#874830' },
]

const DEFAULT_PERIODS = ['All time', 'Last 30 days', 'Last 7 days']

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

function fmt(n: number): string {
  return n.toFixed(2)
}

export default function CompetenciesCard({
  title = 'Core Competencies',
  subtitle,
  items = DEFAULT_COMPETENCIES,
  periods = DEFAULT_PERIODS,
  defaultPeriod = 'All time',
  onPeriodChange,
}: CompetenciesCardProps) {
  const uid = useId().replace(/:/g, '')
  const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriod)

  // ViewBox sized so left & right leader-line callouts sit cleanly inside the SVG canvas
  const viewW = 520
  const viewH = 310
  const cx = viewW / 2
  const cy = viewH / 2 + 6
  const ringR = 84
  const ringStroke = 28
  const outerGuideR = 114

  const totalWeight = useMemo(
    () => items.reduce((acc, item) => acc + getItemWeight(item), 0),
    [items]
  )

  const segments = useMemo(() => {
    if (totalWeight <= 0 || items.length === 0) return []

    const gapDeg = items.length > 1 ? 8 : 0
    const usableDeg = Math.max(0, 360 - gapDeg * items.length)

    return items
      .reduce<
        Array<{
          item: CompetencyItem
          startAngle: number
          endAngle: number
          midAngle: number
          pct: number
          nextCursor: number
        }>
      >((acc, item) => {
        const prevCursor = acc.length > 0 ? acc[acc.length - 1].nextCursor : -145
        const weight = getItemWeight(item)
        const span = (weight / totalWeight) * usableDeg
        const startAngle = prevCursor
        const endAngle = startAngle + span
        const midAngle = startAngle + span / 2
        const pct = Math.round((weight / totalWeight) * 100)

        acc.push({
          item,
          startAngle,
          endAngle,
          midAngle,
          pct,
          nextCursor: endAngle + gapDeg,
        })
        return acc
      }, [])
      .map(({ item, startAngle, endAngle, midAngle, pct }) => {
        const dot = polarToCartesian(cx, cy, ringR, midAngle)
        const isRight = Math.cos((midAngle * Math.PI) / 180) >= 0
        const elbowR = ringR + 26
        const elbow = polarToCartesian(cx, cy, elbowR, midAngle)
        const elbowY = Math.max(24, Math.min(viewH - 24, elbow.y))
        const endX = isRight ? cx + 132 : cx - 132
        const textX = isRight ? endX + 8 : endX - 8

        const pathD = describeArc(cx, cy, ringR, startAngle, endAngle)
        const leaderPathD = [
          `M ${fmt(dot.x)} ${fmt(dot.y)}`,
          `L ${fmt(elbow.x)} ${fmt(elbowY)}`,
          `L ${fmt(endX)} ${fmt(elbowY)}`,
        ].join(' ')

        return {
          item,
          label: getItemLabel(item, 0),
          pct,
          color: item.color || '#FF8A54',
          pathD,
          leaderPathD,
          dot,
          endX,
          elbowY,
          textX,
          isRight,
        }
      })
      .map((seg, idx) => ({
        ...seg,
        label: getItemLabel(seg.item, idx),
      }))
  }, [items, totalWeight, cx, cy, ringR])

  const handleSelectPeriod = (next: string) => {
    setSelectedPeriod(next)
    onPeriodChange?.(next)
  }

  return (
    <section
      aria-labelledby={`competencies-title-${uid}`}
      className='bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col justify-between gap-4 h-full font-[family-name:var(--font-neue-machina)]'
    >
      {/* Header + Period Selector */}
      <div className='flex items-start justify-between gap-3'>
        <div>
          <h3
            id={`competencies-title-${uid}`}
            className='text-base sm:text-[18px] font-normal tracking-[-0.01em] text-[#1e1e1e] dark:text-[#E0E0E0]'
          >
            {title}
          </h3>
          {subtitle ? (
            <p className='text-xs font-light text-[#1e1e1e]/65 dark:text-[#E0E0E0]/60 mt-0.5'>
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className='relative shrink-0'>
          <select
            aria-label='Filter competencies time range'
            value={selectedPeriod}
            onChange={(e) => handleSelectPeriod(e.target.value)}
            className='appearance-none h-9 pl-3.5 pr-8 rounded-full bg-[#F7F7F7] dark:bg-[#121212] border border-[#E8E8E8] dark:border-white/[0.07] text-xs font-normal text-[#1e1e1e] dark:text-[#E0E0E0] focus:outline-none cursor-pointer'
          >
            {periods.map((period) => (
              <option
                key={period}
                value={period}
                className='bg-white dark:bg-[#121212] text-[#1e1e1e] dark:text-[#E0E0E0]'
              >
                {period}
              </option>
            ))}
          </select>
          <ChevronDown className='size-3.5 stroke-[1.6] text-[#1e1e1e]/75 dark:text-[#E0E0E0]/75 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2' />
        </div>
      </div>

      {/* Ring + Leader Callouts */}
      <div className='relative w-full flex items-center justify-center my-auto'>
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          className='w-full max-w-[520px] h-auto block select-none overflow-visible'
          role='img'
          aria-label={title}
        >
          <defs>
            <marker
              id={`arrow-right-${uid}`}
              viewBox='0 0 8 8'
              refX='6'
              refY='4'
              markerWidth='6'
              markerHeight='6'
              orient='auto-start-reverse'
            >
              <path
                d='M 1.5 1.5 L 6 4 L 1.5 6.5'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.3'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </marker>
            <marker
              id={`arrow-left-${uid}`}
              viewBox='0 0 8 8'
              refX='2'
              refY='4'
              markerWidth='6'
              markerHeight='6'
              orient='auto'
            >
              <path
                d='M 6.5 1.5 L 2 4 L 6.5 6.5'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.3'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </marker>
          </defs>

          {/* Subtle Outer Guide Ring */}
          <circle
            cx={cx}
            cy={cy}
            r={outerGuideR}
            fill='none'
            stroke='currentColor'
            strokeWidth='1'
            className='text-[#EAEAEA] dark:text-white/[0.06]'
          />

          {/* Base Track Ring */}
          <circle
            cx={cx}
            cy={cy}
            r={ringR}
            fill='none'
            stroke='currentColor'
            strokeWidth={ringStroke}
            className='text-[#F3F3F5] dark:text-white/[0.04]'
          />

          {/* Segments */}
          {segments.map((seg, idx) => (
            <path
              key={seg.item.id ?? `${seg.label}-${idx}`}
              d={seg.pathD}
              fill='none'
              stroke={seg.color}
              strokeWidth={ringStroke}
              strokeLinecap='round'
              className='transition-opacity hover:opacity-90'
            />
          ))}

          {/* Leader Lines + Dots + Labels */}
          {segments.map((seg, idx) => (
            <g
              key={`leader-${seg.item.id ?? `${seg.label}-${idx}`}`}
              className='text-[#1e1e1e] dark:text-[#E0E0E0]'
            >
              <path
                d={seg.leaderPathD}
                fill='none'
                stroke='currentColor'
                strokeWidth='1.1'
                strokeLinejoin='round'
                markerEnd={
                  seg.isRight
                    ? `url(#arrow-right-${uid})`
                    : `url(#arrow-left-${uid})`
                }
                className='opacity-75'
              />

              <circle
                cx={seg.dot.x}
                cy={seg.dot.y}
                r='3.5'
                fill='currentColor'
              />

              <text
                x={seg.textX}
                y={seg.elbowY - 3}
                textAnchor={seg.isRight ? 'start' : 'end'}
                className='text-[13px] font-normal fill-[#1e1e1e] dark:fill-[#E0E0E0]'
              >
                {seg.label}
              </text>
              <text
                x={seg.textX}
                y={seg.elbowY + 13}
                textAnchor={seg.isRight ? 'start' : 'end'}
                className='font-numeric text-[11px] font-light fill-[#1e1e1e]/60 dark:fill-[#E0E0E0]/60 tabular-nums'
              >
                {seg.pct}%
              </text>
            </g>
          ))}

          {/* Center Total Readout */}
          <text
            x={cx}
            y={cy - 4}
            textAnchor='middle'
            className='font-numeric text-[28px] font-normal fill-[#1e1e1e] dark:fill-[#E0E0E0] tabular-nums'
          >
            {totalWeight > 0 ? '100%' : '0%'}
          </text>
          <text
            x={cx}
            y={cy + 16}
            textAnchor='middle'
            className='text-[12px] font-light fill-[#1e1e1e]/65 dark:fill-[#E0E0E0]/60'
          >
            Total
          </text>
        </svg>
      </div>
    </section>
  )
}
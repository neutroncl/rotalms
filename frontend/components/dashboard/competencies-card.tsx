'use client'

import {useId, useMemo, useState} from 'react'
import {ChevronDown} from 'lucide-react'

export interface CompetencyItem {
    id: string
    label: string
    percentage: number
    color: string
    anchor: 'top-left' | 'top-right' | 'bottom-right' | 'bottom-left'
}

export interface CompetenciesCardProps {
    title?: string
    totalLabel?: string
    totalValue?: string | number
    items?: CompetencyItem[]
    periods?: string[]
    defaultPeriod?: string
    onPeriodChange?: (period: string) => void
}

const DEFAULT_COMPETENCIES: CompetencyItem[] = [
    {
        id: 'ui-design',
        label: 'UI Design',
        percentage: 33,
        color: '#FF9366',
        anchor: 'top-left',
    },
    {
        id: 'prototyping-top',
        label: 'Prototyping',
        percentage: 32,
        color: '#B96441',
        anchor: 'top-right',
    },
    {
        id: 'product-strategy',
        label: 'Product Strategy',
        percentage: 32,
        color: '#3B2318',
        anchor: 'bottom-right',
    },
    {
        id: 'prototyping-bottom',
        label: 'Prototyping',
        percentage: 33,
        color: '#7A3E24',
        anchor: 'bottom-left',
    },
]

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
    const rad = ((angleDeg - 90) * Math.PI) / 180
    return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
    }
}

function buildRoundedArcSegment(
    cx: number,
    cy: number,
    innerR: number,
    outerR: number,
    startAngle: number,
    endAngle: number,
    cornerRadius = 9
): string {
    const sweep = endAngle - startAngle
    if (sweep <= 0.5) return ''

    const midR = (innerR + outerR) / 2
    const halfThick = (outerR - innerR) / 2
    const r = Math.min(cornerRadius, halfThick * 0.85, (sweep * Math.PI * midR) / 360 * 0.45)

    const angularOffset = (r / (Math.PI * midR)) * 180
    const a0 = startAngle + Math.min(angularOffset, sweep * 0.25)
    const a1 = endAngle - Math.min(angularOffset, sweep * 0.25)

    const pOuterStart = polarToCartesian(cx, cy, outerR, a0)
    const pOuterEnd = polarToCartesian(cx, cy, outerR, a1)
    const pInnerEnd = polarToCartesian(cx, cy, innerR, a1)
    const pInnerStart = polarToCartesian(cx, cy, innerR, a0)

    const pCornerStartMid = polarToCartesian(cx, cy, midR, startAngle)
    const pCornerEndMid = polarToCartesian(cx, cy, midR, endAngle)

    const largeArcOuter = a1 - a0 > 180 ? 1 : 0
    const largeArcInner = a1 - a0 > 180 ? 1 : 0

    return [
        `M ${pCornerStartMid.x.toFixed(2)} ${pCornerStartMid.y.toFixed(2)}`,
        `Q ${polarToCartesian(cx, cy, outerR, startAngle).x.toFixed(2)} ${polarToCartesian(cx, cy, outerR, startAngle).y.toFixed(2)} ${pOuterStart.x.toFixed(2)} ${pOuterStart.y.toFixed(2)}`,
        `A ${outerR} ${outerR} 0 ${largeArcOuter} 1 ${pOuterEnd.x.toFixed(2)} ${pOuterEnd.y.toFixed(2)}`,
        `Q ${polarToCartesian(cx, cy, outerR, endAngle).x.toFixed(2)} ${polarToCartesian(cx, cy, outerR, endAngle).y.toFixed(2)} ${pCornerEndMid.x.toFixed(2)} ${pCornerEndMid.y.toFixed(2)}`,
        `Q ${polarToCartesian(cx, cy, innerR, endAngle).x.toFixed(2)} ${polarToCartesian(cx, cy, innerR, endAngle).y.toFixed(2)} ${pInnerEnd.x.toFixed(2)} ${pInnerEnd.y.toFixed(2)}`,
        `A ${innerR} ${innerR} 0 ${largeArcInner} 0 ${pInnerStart.x.toFixed(2)} ${pInnerStart.y.toFixed(2)}`,
        `Q ${polarToCartesian(cx, cy, innerR, startAngle).x.toFixed(2)} ${polarToCartesian(cx, cy, innerR, startAngle).y.toFixed(2)} ${pCornerStartMid.x.toFixed(2)} ${pCornerStartMid.y.toFixed(2)}`,
        'Z',
    ].join(' ')
}

function getLeaderConfig(
    anchor: CompetencyItem['anchor'],
    cx: number,
    cy: number,
    midR: number,
    segmentMidAngle: number
) {
    const dot = polarToCartesian(cx, cy, midR, segmentMidAngle)

    switch (anchor) {
        case 'top-left': {
            const elbowX = dot.x - 18
            const elbowY = 66
            const endX = 112
            const endY = 66
            return {
                dot,
                elbowX,
                elbowY,
                endX,
                endY,
                arrowDir: 'left' as const,
                labelX: 16,
                labelY: 63,
                align: 'left' as const,
            }
        }
        case 'top-right': {
            const elbowX = dot.x + 18
            const elbowY = 66
            const endX = 348
            const endY = 66
            return {
                dot,
                elbowX,
                elbowY,
                endX,
                endY,
                arrowDir: 'right' as const,
                labelX: 358,
                labelY: 63,
                align: 'left' as const,
            }
        }
        case 'bottom-right': {
            const elbowX = dot.x + 18
            const elbowY = 346
            const endX = 348
            const endY = 346
            return {
                dot,
                elbowX,
                elbowY,
                endX,
                endY,
                arrowDir: 'right' as const,
                labelX: 358,
                labelY: 343,
                align: 'left' as const,
            }
        }
        case 'bottom-left': {
            const elbowX = dot.x - 18
            const elbowY = 346
            const endX = 112
            const endY = 346
            return {
                dot,
                elbowX,
                elbowY,
                endX,
                endY,
                arrowDir: 'left' as const,
                labelX: 16,
                labelY: 343,
                align: 'left' as const,
            }
        }
    }
}

export default function CompetenciesCard({
                                             title = 'Core Competencies',
                                             totalLabel = 'Total',
                                             totalValue = '100%',
                                             items = DEFAULT_COMPETENCIES,
                                             periods = ['All time', 'Last 30 days', 'This quarter'],
                                             defaultPeriod = 'All time',
                                             onPeriodChange,
                                         }: CompetenciesCardProps) {
    const uid = useId().replace(/:/g, '')
    const grainFilterId = `competencies-grain-${uid}`
    const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriod)

    const handleSelectPeriod = (next: string) => {
        setSelectedPeriod(next)
        onPeriodChange?.(next)
    }

    const svgW = 460
    const svgH = 400
    const cx = 230
    const cy = 204
    const outerR = 136
    const innerR = 96
    const midR = (outerR + innerR) / 2
    const gapDeg = 7.5

    const segments = useMemo(() => {
        const total = items.reduce((acc, item) => acc + Math.max(0, item.value), 0)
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
                const span = (Math.max(0, item.value) / total) * usableDeg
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
            .map(({item, startAngle, endAngle, midAngle}) => ({
                item,
                startAngle,
                endAngle,
                midAngle,
                midR,
            }))
    }, [items, midR])

    return (
        <section
            className='bg-card dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-border/50 dark:border-white/[0.04] flex flex-col justify-between gap-3 h-full'>
            {/* Header */}
            <div className='flex items-center justify-between gap-3'>
                <h2 className='text-lg sm:text-xl font-normal text-foreground tracking-[-0.01em]'>
                    {title}
                </h2>

                <div className='relative shrink-0'>
                    <select
                        aria-label='Filter competencies timeframe'
                        value={selectedPeriod}
                        onChange={(e) => handleSelectPeriod(e.target.value)}
                        className='appearance-none h-9 pl-3.5 pr-8 rounded-full bg-muted/60 dark:bg-white/[0.03] border border-border/70 dark:border-white/[0.08] text-xs font-light text-muted-foreground hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition cursor-pointer'
                    >
                        {periods.map((period) => (
                            <option
                                key={period}
                                value={period}
                                className='bg-card dark:bg-[#141414] text-foreground'
                            >
                                {period}
                            </option>
                        ))}
                    </select>
                    <ChevronDown
                        className='size-3.5 text-muted-foreground pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2'/>
                </div>
            </div>

            {/* Donut Chart + Callout Annotations */}
            <div className='w-full flex-1 flex items-center justify-center'>
                <svg
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    className='w-full max-w-[460px] h-auto overflow-visible select-none'
                    role='img'
                    aria-label={`${title}: ${totalValue} ${totalLabel}`}
                >
                    <defs>
                        <filter id={grainFilterId} x='-10%' y='-10%' width='120%' height='120%'>
                            <feTurbulence
                                type='fractalNoise'
                                baseFrequency='0.85'
                                numOctaves='2'
                                stitchTiles='stitch'
                                result='noise'
                            />
                            <feColorMatrix
                                type='matrix'
                                values='0 0 0 0 0.85
                        0 0 0 0 0.85
                        0 0 0 0 0.85
                        0 0 0 0.14 0'
                                in='noise'
                                result='tintedNoise'
                            />
                            <feComposite in='tintedNoise' in2='SourceGraphic' operator='in'/>
                        </filter>
                    </defs>

                    {/* Subtle Outer Track Ring */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r={outerR + 8}
                        fill='none'
                        stroke='currentColor'
                        className='text-border/60 dark:text-white/[0.05]'
                        strokeWidth='1.25'
                    />

                    {/* Subtle Inner Grain Ring */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r={innerR - 9}
                        fill='none'
                        stroke='currentColor'
                        className='text-foreground/25 dark:text-white/25'
                        strokeWidth='10'
                        filter={`url(#${grainFilterId})`}
                    />

                    {/* Donut Arc Segments */}
                    {segments.map(({item, path}) => (
                        <path
                            key={item.id}
                            d={path}
                            fill={item.color}
                            className='transition-opacity duration-200 hover:opacity-90'
                        />
                    ))}

                    {/* Center Total Readout */}
                    <text
                        x={cx}
                        y={cy - 4}
                        textAnchor='middle'
                        dominantBaseline='central'
                        className='font-numeric fill-foreground text-[32px] font-normal tracking-[-0.02em]'
                    >
                        {totalValue}
                    </text>
                    <text
                        x={cx}
                        y={cy + 24}
                        textAnchor='middle'
                        dominantBaseline='central'
                        className='fill-muted-foreground text-[13px] font-light'
                    >
                        {totalLabel}
                    </text>

                    {/* Leader Lines + Labels */}
                    {segments.map(({item, leader}) => {
                        const arrowTip =
                            leader.arrowDir === 'left'
                                ? `${leader.endX - 4},${leader.endY - 3.5} ${leader.endX - 8},${leader.endY} ${leader.endX - 4},${leader.endY + 3.5}`
                                : `${leader.endX + 4},${leader.endY - 3.5} ${leader.endX + 8},${leader.endY} ${leader.endX + 4},${leader.endY + 3.5}`

                        return (
                            <g key={`leader-${item.id}`}>
                                <polyline
                                    fill='none'
                                    stroke='currentColor'
                                    className='text-foreground/75 dark:text-white/75'
                                    strokeWidth='1.25'
                                    strokeLinejoin='round'
                                    points={`${leader.dot.x.toFixed(1)},${leader.dot.y.toFixed(1)} ${leader.elbowX.toFixed(1)},${leader.elbowY.toFixed(1)} ${leader.endX.toFixed(1)},${leader.endY.toFixed(1)}`}
                                />

                                <polygon
                                    points={arrowTip}
                                    fill='currentColor'
                                    className='text-foreground/75 dark:text-white/75'
                                />

                                <circle
                                    cx={leader.dot.x}
                                    cy={leader.dot.y}
                                    r='3.5'
                                    className='fill-foreground dark:fill-white'
                                />

                                <text
                                    x={leader.labelX}
                                    y={leader.labelY}
                                    textAnchor={leader.align}
                                    className='fill-foreground text-[14px] font-normal'
                                >
                                    {item.label}
                                </text>

                                <text
                                    x={leader.labelX}
                                    y={leader.labelY + 20}
                                    textAnchor={leader.align}
                                    className='font-numeric fill-muted-foreground text-[13px] font-light'
                                >
                                    {item.percentage}%
                                </text>
                            </g>
                        )
                    })}
                </svg>
            </div>
        </section>
    )
}
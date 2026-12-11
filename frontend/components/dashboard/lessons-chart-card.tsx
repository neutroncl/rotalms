const POINTS = [
  { x: 0, y: 108 },
  { x: 16, y: 108 },
  { x: 34, y: 42 },
  { x: 52, y: 42 },
  { x: 64, y: 74 },
  { x: 80, y: 74 },
  { x: 96, y: 102 },
  { x: 118, y: 102 },
  { x: 146, y: 18 },
  { x: 170, y: 18 },
  { x: 192, y: 74 },
  { x: 238, y: 74 },
  { x: 256, y: 18 },
  { x: 280, y: 18 },
]

function buildSmoothPath(pts: { x: number; y: number }[]) {
  if (pts.length === 0) return ''
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]
    const curr = pts[i]
    const midX = (prev.x + curr.x) / 2
    d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`
  }
  return d
}

export default function LessonsChartCard() {
  const pathD = buildSmoothPath(POINTS)

  return (
    <div className='bg-card rounded-3xl p-5 flex flex-col justify-between gap-3 border border-border/50 flex-1'>
      <div className='flex items-center justify-between'>
        <h2 className='text-sm font-medium'>Lessons Completed</h2>
        <span className='text-[11px] text-muted-foreground'>Last 30 Days</span>
      </div>

      <div className='flex items-baseline justify-between'>
        <div className='flex items-baseline gap-1.5'>
          <span className='text-3xl font-semibold tracking-tight'>42</span>
          <span className='text-xs text-muted-foreground'>Completed</span>
        </div>
        <span className='text-xs font-medium text-emerald-500'>+12.5</span>
      </div>

      <div className='w-full h-32 pt-2'>
        <svg
          viewBox='0 0 280 120'
          className='w-full h-full overflow-visible'
          preserveAspectRatio='none'
        >
          {[28, 70, 112, 154, 196, 238, 272].map((xPos) => (
            <line
              key={xPos}
              x1={xPos}
              y1={4}
              x2={xPos}
              y2={116}
              stroke='currentColor'
              className='text-border/60'
              strokeWidth='1'
            />
          ))}

          <path
            d={pathD}
            fill='none'
            stroke='#9EF01A'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>
    </div>
  )
}
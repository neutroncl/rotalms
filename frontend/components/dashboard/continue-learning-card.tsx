import { ArrowRight, ArrowUpRight, CheckSquare, ListChecks } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ContinueLearningCard() {
  return (
    <div className='bg-card rounded-3xl p-5 flex flex-col justify-between gap-4 border border-border/50'>
      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-medium'>Where You Left Off</h2>
        <Button
          variant='outline'
          size='icon-lg'
          className='rounded-full bg-background/60'
        >
          <ArrowUpRight className='size-4' />
        </Button>
      </div>

      <div className='rounded-2xl p-5 flex flex-col justify-between gap-6 bg-gradient-to-br from-amber-50/90 via-stone-50 to-stone-100/80 border border-border/40 flex-1'>
        <h3 className='text-2xl font-medium leading-snug max-w-[16rem]'>
          Design thinking in product design
        </h3>

        <div className='flex flex-col gap-3'>
          <div className='flex items-end justify-between gap-2'>
            <div className='flex items-center gap-4 text-xs text-muted-foreground'>
              <span className='inline-flex items-center gap-1.5'>
                <ListChecks className='size-3.5 text-foreground' />
                <strong className='text-foreground font-semibold'>20</strong>{' '}
                Lessons
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <CheckSquare className='size-3.5 text-foreground' />
                <strong className='text-foreground font-semibold'>6</strong>{' '}
                Tasks
              </span>
            </div>
            <span className='text-2xl font-medium leading-none'>32%</span>
          </div>

          <div className='w-full h-1.5 rounded-full bg-black/5 overflow-hidden'>
            <div
              className='h-full rounded-full bg-orange-400'
              style={{ width: '32%' }}
            />
          </div>

          <div className='flex items-center justify-between pt-2'>
            <span className='text-xs text-muted-foreground'>
              Start Date:{' '}
              <strong className='text-foreground font-medium'>10 May</strong>
            </span>

            <Button className='rounded-full bg-[#9EF01A] hover:bg-[#8CE00A] text-black font-medium px-4 h-9 gap-1.5'>
              Resume
              <ArrowRight className='size-3.5' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface AdminKpiRowProps {
  /** Zero-data variant of the dashboard (Figma 65:21353). */
  zero?: boolean
  /** Live count from `GET /v1/course/list/` (falls back to the Figma demo value). */
  activeCoursesCount?: number
  /** Live count of non-closed tickets from `GET /v1/ticket/`. */
  openTicketsCount?: number
  onManageCoursesClick?: () => void
  onViewAllTicketsClick?: () => void
}

const PERIOD_LABEL = 'Last 30 Days'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] as const

interface SparklineStatCardProps {
  label: string
  iconSrc: string
  value: string
  sparklineSrc: string
  zero: boolean
}

function SparklineStatCard({
  label,
  iconSrc,
  value,
  sparklineSrc,
  zero,
}: SparklineStatCardProps) {
  return (
    <article className='flex h-full flex-col rounded-[32px] border border-[#EFEFEF] bg-white p-6 dark:border-white/[0.04] dark:bg-[#0A0A0A]'>
      <div className='flex items-center gap-2'>
        <span className='flex size-8 shrink-0 items-center justify-center p-1'>
          <img src={iconSrc} alt='' width={24} height={24} />
        </span>
        <span className='flex-1 text-base leading-6 text-black dark:text-white'>
          {label}
        </span>
        <span className='text-xs leading-4 font-medium text-[#767676]'>
          {PERIOD_LABEL}
        </span>
      </div>

      <div className='mt-auto flex items-center gap-1 pt-6'>
        <span className='flex-1 font-numeric text-[32px] leading-none tracking-[-0.03em] text-[#1e1e1e] dark:text-white'>
          {value}
        </span>
        <div
          className={cn(
            'relative h-[31px] w-[104px] shrink-0',
            zero && 'opacity-40 grayscale'
          )}
        >
          <div className='flex h-full items-center justify-between'>
            {Array.from({ length: 12 }).map((_, index) => (
              <span
                key={index}
                className='flex h-full w-0 items-center justify-center'
              >
                <img
                  src='/icons/chart-grid-line.svg'
                  alt=''
                  width={31}
                  height={1}
                  className='max-w-none rotate-90'
                />
              </span>
            ))}
          </div>
          <img
            src={sparklineSrc}
            alt=''
            width={104}
            height={34}
            className='absolute top-[-1.5px] left-0 max-w-none'
          />
        </div>
      </div>
    </article>
  )
}

interface ActionStatCardProps {
  label: string
  value: string
  tag?: string
  actionLabel: string
  onAction?: () => void
  zero: boolean
}

function ActionStatCard({
  label,
  value,
  tag,
  actionLabel,
  onAction,
  zero,
}: ActionStatCardProps) {
  return (
    <article className='flex h-full flex-col rounded-[32px] border border-[#EFEFEF] bg-white p-6 dark:border-white/[0.04] dark:bg-[#0A0A0A]'>
      <div className='flex items-center justify-between gap-2'>
        <span className='text-base leading-6 text-black dark:text-white'>
          {label}
        </span>
        {tag && !zero ? (
          <span className='rounded-[50px] border-2 border-white bg-[#FFF7E1] px-2 py-0.5 text-xs leading-4 text-[#FE9B0E] dark:border-[#0A0A0A]'>
            {tag}
          </span>
        ) : null}
      </div>

      <div className='mt-auto flex items-center gap-1 pt-4'>
        <span className='flex-1 font-numeric text-[32px] leading-none tracking-[-0.03em] text-[#1e1e1e] dark:text-white'>
          {value}
        </span>
        <Button
          type='button'
          variant='outline'
          onClick={onAction}
          className='h-8 gap-1 rounded-[105px] border-[#EFEFEF] bg-white px-3 py-2 text-xs leading-4 font-medium text-[#1e1e1e] hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:bg-transparent dark:text-white dark:hover:bg-white/[0.04]'
        >
          {actionLabel}
          <img
            src='/icons/arrow-right-icon.svg'
            alt=''
            width={14}
            height={14}
            className='dark:brightness-0 dark:invert'
          />
        </Button>
      </div>
    </article>
  )
}

function TotalUsersCard({ zero }: { zero: boolean }) {
  return (
    <article className='relative flex flex-col rounded-[32px] border border-[#EFEFEF] bg-white p-1 dark:border-white/[0.04] dark:bg-[#0A0A0A] xl:w-[328px] xl:shrink-0'>
      <div className='relative flex flex-1 flex-col overflow-hidden rounded-[28px] p-5'>
        <img
          src='/icons/card-glow.svg'
          alt=''
          width={630}
          height={630}
          aria-hidden='true'
          className='pointer-events-none absolute top-[-315px] left-[-295px] max-w-none select-none'
        />

        <div className='relative flex items-center gap-2'>
          <span className='flex size-8 shrink-0 items-center justify-center p-1'>
            <img src='/icons/users-icon.svg' alt='' width={24} height={24} />
          </span>
          <span className='flex-1 text-base leading-6 text-black dark:text-white'>
            Total users
          </span>
          <span className='text-xs leading-4 font-medium text-[#767676]'>
            {PERIOD_LABEL}
          </span>
        </div>

        <div className='relative mt-auto flex flex-col gap-3 pt-8'>
          <div className='flex items-center gap-1'>
            <span className='font-numeric text-[64px] leading-none tracking-[-0.03em] text-[#1e1e1e] dark:text-white'>
              {zero ? '0' : '6,544'}
            </span>
            {!zero ? (
              <span className='font-numeric text-sm leading-none tracking-[-0.03em] text-success'>
                +260
              </span>
            ) : null}
          </div>

          <div className='flex gap-1'>
            <div className='flex min-w-0 flex-1 flex-col gap-1'>
              <span className='text-xs leading-4 font-medium text-[#303030] dark:text-white/80'>
                Students
              </span>
              <div className='relative h-5 overflow-hidden rounded-[8px]'>
                <div
                  className={cn(
                    'h-full w-full rounded-[8px]',
                    zero
                      ? 'bg-gradient-to-r from-[#FAFAF8] to-[#DADADA]'
                      : 'bg-primary-500'
                  )}
                />
                <img
                  src='/icons/students-bar-mask.svg'
                  alt=''
                  width={204}
                  height={20}
                  className='pointer-events-none absolute top-0 left-0 max-w-none select-none'
                />
              </div>
              <span className='text-xs leading-4 font-medium text-[#767676]'>
                {zero ? '-%' : '79%'}
              </span>
            </div>
            <div className='flex w-[72px] shrink-0 flex-col gap-1'>
              <span className='text-xs leading-4 font-medium text-[#303030] dark:text-white/80'>
                instructors
              </span>
              <div
                className={cn(
                  'h-5 rounded-[8px]',
                  zero
                    ? 'bg-gradient-to-r from-[#F0F0F0] to-[#DCDCDC]'
                    : 'bg-gradient-to-b from-[#FE6C6C] to-[#FE464B]'
                )}
              />
              <span className='text-xs leading-4 font-medium text-[#767676]'>
                {zero ? '-%' : '21%'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function TotalRevenueCard({ zero }: { zero: boolean }) {
  return (
    <article className='flex h-full flex-col rounded-[32px] border border-[#EFEFEF] bg-white p-1 dark:border-white/[0.04] dark:bg-[#0A0A0A] xl:w-[326px] xl:shrink-0'>
      <div className='flex flex-col px-5 pt-5 pb-5'>
        <div className='flex items-center gap-2'>
          <span className='flex size-8 shrink-0 items-center justify-center p-1'>
            <img src='/icons/wallet-icon.svg' alt='' width={24} height={24} />
          </span>
          <span className='flex-1 text-base leading-6 text-black dark:text-white'>
            Total revenue
          </span>
          <span className='text-xs leading-4 font-medium text-[#767676]'>
            {PERIOD_LABEL}
          </span>
        </div>
        <p className='mt-6 font-numeric text-[40px] leading-none tracking-[-0.03em] text-[#1e1e1e] dark:text-white'>
          {zero ? '$0,00' : '$6,544,00'}
        </p>
      </div>

      <div className='relative h-[173px] flex-1 overflow-hidden rounded-[28px] bg-[#FAFAFA] dark:bg-[#101010]'>
        <img
          src='/icons/revenue-card-grid.svg'
          alt=''
          width={318}
          height={168}
          className='absolute top-[0.5px] left-1/2 -ml-[159px] max-w-none'
        />
        <div
          className={cn(
            'absolute top-[6px] left-1/2 h-[167px] -ml-[219px] w-[438px]',
            zero && 'opacity-40 grayscale'
          )}
        >
          <img
            src='/icons/revenue-card-area-fill.svg'
            alt=''
            width={325}
            height={172.5}
            className='absolute top-[17px] left-[55px] max-w-none'
          />
          <img
            src='/icons/revenue-card-chart-line.svg'
            alt=''
            width={329}
            height={112}
            className='absolute top-[15px] left-[53px] max-w-none'
          />
          <div className='absolute top-[139px] left-[83px] flex w-[271px] items-start justify-between text-xs leading-4 font-medium text-[#757575]'>
            {MONTHS.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function AdminKpiRow({
  zero = false,
  activeCoursesCount,
  openTicketsCount,
  onManageCoursesClick,
  onViewAllTicketsClick,
}: AdminKpiRowProps) {
  return (
    <section
      aria-label='Key metrics'
      className='flex flex-col gap-2 xl:h-[316px] xl:flex-row xl:items-stretch'
    >
      <TotalUsersCard zero={zero} />

      <div className='grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-rows-[180px_128px]'>
        <SparklineStatCard
          label='Total instructors'
          iconSrc='/icons/user-check-icon.svg'
          value={zero ? '0' : '554'}
          sparklineSrc='/icons/instructors-sparkline.svg'
          zero={zero}
        />
        <SparklineStatCard
          label='Total students'
          iconSrc='/icons/graduation-cap-icon.svg'
          value={zero ? '0' : '6,000'}
          sparklineSrc='/icons/students-sparkline.svg'
          zero={zero}
        />
        <ActionStatCard
          label='Active courses'
          value={
            zero
              ? '0'
              : activeCoursesCount !== undefined
                ? String(activeCoursesCount)
                : '185'
          }
          tag='6 new'
          actionLabel='Manage'
          onAction={onManageCoursesClick}
          zero={zero}
        />
        <ActionStatCard
          label='Open tickets'
          value={
            zero
              ? '0'
              : openTicketsCount !== undefined
                ? String(openTicketsCount)
                : '554'
          }
          tag='+9 new'
          actionLabel='View All'
          onAction={onViewAllTicketsClick}
          zero={zero}
        />
      </div>

      <TotalRevenueCard zero={zero} />
    </section>
  )
}

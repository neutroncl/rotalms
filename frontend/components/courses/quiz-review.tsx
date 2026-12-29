'use client'

import { useState } from 'react'
import {
  Brain,
  Check,
  Clock,
  Crown,
  Minus,
  SquareCheck,
  SquareX,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

// Film-grain overlay used by the Figma quiz banner (coloured noise texture).
const BANNER_NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch' seed='5'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export type QuizQuestionType = 'text' | 'text-with-thumb' | 'image-grid' | 'image-list'

export interface QuizOption {
  letter: string
  label?: string
  image?: string
}

export interface QuizQuestion {
  id: string
  number: number
  type: QuizQuestionType
  thumb?: string
  title: string
  helper: string
  options: QuizOption[]
  selectedLetter: string
  optionBadgeLetter?: string
}

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    type: 'text',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    options: [
      { letter: 'A', label: 'Making interfaces look modern' },
      { letter: 'B', label: 'Reducing development costs only' },
      {
        letter: 'C',
        label: 'Creating consistency and scalability across products',
      },
      { letter: 'D', label: 'Replacing designers with components' },
    ],
  },
  {
    id: 'q2',
    number: 2,
    type: 'text-with-thumb',
    thumb: '/images/figma/quiz-thumb.png',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    options: [
      { letter: 'A', label: 'The typography size is too large' },
      { letter: 'B', label: 'The dashboard lacks visual hierarchy' },
      { letter: 'C', label: 'The colors are too minimal' },
      { letter: 'D', label: 'The sidebar is too short' },
    ],
  },
  {
    id: 'q3',
    number: 3,
    type: 'image-grid',
    optionBadgeLetter: 'A',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    options: [
      { letter: 'A', image: '/images/figma/quiz-option-1.png' },
      { letter: 'B', image: '/images/figma/quiz-option-2.png' },
      { letter: 'C', image: '/images/figma/quiz-option-3.png' },
      { letter: 'D', image: '/images/figma/quiz-option-4.png' },
    ],
  },
  {
    id: 'q4',
    number: 4,
    type: 'image-list',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    optionBadgeLetter: 'B',
    options: [
      {
        letter: 'A',
        label:
          'Team Performance — consistent spacing system, balanced typography scale, and proper component usage.',
        image: '/images/figma/quiz-option-1.png',
      },
      {
        letter: 'B',
        label:
          'Team Performance — consistent spacing system, balanced typography scale, and proper component usage.',
        image: '/images/figma/quiz-option-2.png',
      },
      {
        letter: 'C',
        label:
          'Team Performance — consistent spacing system, balanced typography scale, and proper component usage.',
        image: '/images/figma/quiz-option-3.png',
      },
      {
        letter: 'D',
        label:
          'Team Performance — consistent spacing system, balanced typography scale, and proper component usage.',
        image: '/images/figma/quiz-option-4.png',
      },
    ],
  },
  {
    id: 'q5',
    number: 5,
    type: 'text',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    options: [
      { letter: 'A', label: 'Making interfaces look modern' },
      { letter: 'B', label: 'Reducing development costs only' },
      {
        letter: 'C',
        label: 'Creating consistency and scalability across products',
      },
      { letter: 'D', label: 'Replacing designers with components' },
    ],
  },
  {
    id: 'q6',
    number: 6,
    type: 'text',
    title: 'Which card follows the design system correctly?',
    helper:
      'Choose the option with the best consistency in spacing, typography, and button usage.',
    selectedLetter: 'A',
    options: [
      { letter: 'A', label: 'Making interfaces look modern' },
      { letter: 'B', label: 'Reducing development costs only' },
      {
        letter: 'C',
        label: 'Creating consistency and scalability across products',
      },
      { letter: 'D', label: 'Replacing designers with components' },
    ],
  },
]

const ANSWER_DOTS = [
  true,
  false,
  false,
  true,
  true,
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  false,
  true,
  true,
]

const PERFORMANCE_STATS = [
  {
    icon: Crown,
    iconClassName: 'bg-[#FFF7E1] text-[#FE9B0E] dark:bg-[#2A2210] dark:text-[#FFB340]',
    value: '88%',
    label: 'Current Proficiency',
  },
  {
    icon: Brain,
    iconClassName: 'bg-[#FFEBEE] text-[#EC2D30] dark:bg-[#2A1416] dark:text-[#EE4447]',
    value: '90%',
    label: 'Knowledge Retention',
  },
  {
    icon: Clock,
    iconClassName: 'bg-[#E5F5EC] text-[#0C9D61] dark:bg-[#12241A] dark:text-[#9FFF1A]',
    value: '93%',
    label: 'Progress Rate',
  },
]

export interface QuizReviewProps {
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  scorePercent?: string
  answered?: string
  totalQuestions?: string
  correctCount?: string
  wrongCount?: string
  skippedCount?: string
  questions?: QuizQuestion[]
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onLogoutClick?: () => void
}

/**
 * Quiz review/results page from Figma frame 4:45594 (1440x2966).
 */
export default function QuizReview({
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  scorePercent = '85%',
  answered = '10',
  totalQuestions = '15',
  correctCount = '10',
  wrongCount = '4',
  skippedCount = '1',
  questions = DEFAULT_QUIZ_QUESTIONS,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onLogoutClick,
}: QuizReviewProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] p-4 sm:p-6 lg:p-14 dark:bg-[#141414]'>
      <div className='mx-auto flex w-full max-w-[1329px] flex-col gap-2'>
        <WorkspaceHeader
          firstName={firstName}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onMenuClick={() => setSidebar(true)}
          onNotificationsClick={onNotificationsClick}
          onSettingsClick={onSettingsClick}
        />

        {/* Result banner */}
        <section className='w-full rounded-[32px] bg-white p-1 dark:bg-[#0d0d0d]'>
          <div className='relative flex w-full flex-col overflow-hidden rounded-[28px] px-6 py-8 text-white md:min-h-[279px] md:justify-center md:px-[74px] md:py-10'>
            <div
              aria-hidden='true'
              className='absolute inset-0'
              style={{
                background:
                  'linear-gradient(90deg,#f54a5f 0%,#ee4d5b 5%,#de352e 12%,#cd292b 18%,#a51e20 28%,#72161d 40%,#62121b 49%,#711a20 56%,#c62d23 64%,#f0583a 71%,#fa6e56 78%,#fd897c 86%,#fe9384 93%,#fb9988 100%)',
              }}
            />
            <div
              aria-hidden='true'
              className='absolute inset-0'
              style={{
                background:
                  'radial-gradient(48% 130% at 58% 100%,rgba(15,0,3,0.62) 0%,rgba(15,0,3,0.48) 35%,rgba(15,0,3,0.2) 70%,rgba(15,0,3,0) 100%)',
              }}
            />
            <div
              aria-hidden='true'
              className='absolute inset-0 opacity-[0.7] mix-blend-overlay'
              style={{
                backgroundImage: BANNER_NOISE,
                backgroundSize: '160px 160px',
              }}
            />

            <div className='relative z-10 flex flex-col items-start justify-center gap-4 md:max-w-[680px] md:gap-6 md:pr-0'>
              <h1 className='font-numeric-ultra text-[40px] leading-[0.97] tracking-[-0.02em] text-white md:text-[56px] md:leading-[1.05]'>
                Great Job, {firstName}
              </h1>
              <p className='text-base leading-6 text-white'>
                You have Successfully completed the quiz
                <br />
                keepup up the rxcellent work
              </p>
            </div>

            <div className='relative z-10 mt-6 flex w-full gap-4 md:absolute md:top-[58px] md:right-16 md:mt-0 md:w-auto md:gap-3'>
              <div className='flex h-[190px] flex-1 flex-col justify-between rounded-[32px] border-[5px] border-white/25 bg-white p-4 py-6 text-[#1F1F1F] dark:border-[#0d0d0d] dark:bg-[#0d0d0d] dark:text-white md:h-[179px] md:w-[147px] md:flex-none md:rounded-[24px] md:border-0 md:py-4'>
                <span className='text-sm leading-5'>Quiz Score</span>
                <span className='font-numeric text-[32px] leading-none text-[#1F1F1F] md:text-[36px] dark:text-white'>
                  {scorePercent}
                </span>
                <span className='text-xs leading-4 font-medium text-[#767676] md:font-normal md:text-[#757575] dark:text-[#767676]'>
                  Good Performance
                </span>
                <span className='h-3 w-full overflow-hidden rounded-full bg-[#EEEEEE] dark:bg-[#1e1e1e]'>
                  <span className='block h-3 w-[82%] rounded-full bg-[#95FF00] dark:bg-[#9fff1a]' />
                </span>
              </div>

              <div className='flex h-[190px] flex-1 flex-col justify-between rounded-[32px] border-[5px] border-white/25 bg-white p-4 py-6 text-[#1F1F1F] dark:border-[#0d0d0d] dark:bg-[#0d0d0d] dark:text-white md:h-[179px] md:w-[147px] md:flex-none md:rounded-[24px] md:border-0 md:py-4'>
                <span className='text-sm leading-5'>Answered</span>
                <span className='font-numeric text-[32px] leading-none text-[#1F1F1F] md:text-[36px] dark:text-white'>
                  {answered}
                  <span className='text-[#CACACA]'>/{totalQuestions}</span>
                </span>
                <span className='text-xs leading-4 font-medium text-[#767676] md:font-normal md:text-[#757575] dark:text-[#767676]'>
                  Good Performance
                </span>
                <div className='grid grid-cols-9 gap-1 md:grid-cols-10'>
                  {ANSWER_DOTS.map((correct, index) => (
                    <span
                      key={index}
                      className={cn(
                        'size-2 rounded-full md:size-1.5',
                        correct ? 'bg-[#0C9D61] dark:bg-[#9fff1a]' : 'bg-[#EC2D30] dark:bg-[#ee4447]'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className='grid grid-cols-1 items-start gap-3.5 xl:grid-cols-[minmax(0,880fr)_minmax(0,432fr)]'>
          {/* Question review */}
          <section className='flex min-w-0 flex-col rounded-[32px] bg-white p-1 md:rounded-[28px] md:p-7 dark:bg-[#0d0d0d]'>
            <div className='flex flex-wrap items-center gap-2 p-4 md:flex-nowrap md:gap-3 md:p-0'>
              <h2 className='min-w-0 flex-1 text-base leading-8 font-normal text-black md:text-2xl dark:text-white'>
                Question review
              </h2>
              <span className='order-2 shrink-0 text-xs leading-4 text-[#757575] md:order-3 md:ml-4'>
                <span className='font-numeric text-sm text-[#1E1E1E] dark:text-white'>
                  {questions.length}
                </span>{' '}
                Questions
              </span>
              <div className='order-3 flex w-full flex-wrap items-center gap-2 md:order-2 md:w-auto md:shrink-0 md:gap-1'>
                <span className='flex h-8 items-center gap-1 rounded-[4px] bg-[#F2FAF6] px-4 py-2 text-xs leading-4 font-medium text-[#0C9D61] md:rounded-lg md:bg-[#E8F7F0] md:px-3 dark:bg-[#161616] dark:text-[#9fff1a] md:dark:bg-[#161616]'>
                  <SquareCheck className='size-4 shrink-0' strokeWidth={1.5} />
                  {correctCount} Correct
                </span>
                <span className='flex h-8 items-center gap-1 rounded-[4px] bg-[#FEF2F2] px-4 py-2 text-xs leading-4 font-medium text-[#EC2D30] md:rounded-lg md:bg-[#FDECEC] md:px-3 dark:bg-[#141414] dark:text-[#ee4447] md:dark:bg-[#141414]'>
                  <SquareX className='size-4 shrink-0' strokeWidth={1.5} />
                  {wrongCount} Wrong
                </span>
                <span className='flex h-8 items-center gap-1 rounded-[4px] bg-[#FFF9EE] px-4 py-2 text-xs leading-4 font-medium text-[#FF8800] md:rounded-lg md:bg-[#FFF7E1] md:px-3 dark:bg-[#151515] dark:text-[#ff9f1a] md:dark:bg-[#151515]'>
                  <Minus className='size-4 shrink-0' strokeWidth={1.5} />
                  {skippedCount} Skipped
                </span>
              </div>
            </div>

            <div className='flex flex-col gap-3 px-1 pb-6 md:mt-2 md:px-0 md:pb-0'>
              {questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  totalQuestions={questions.length}
                />
              ))}
            </div>
          </section>

          {/* Performance overview */}
          <section className='relative order-first flex min-w-0 flex-col items-center overflow-hidden rounded-[32px] bg-white p-1 text-center md:rounded-[28px] md:bg-gradient-to-b md:from-white md:via-white md:to-[#F3FAEA] md:p-6 dark:bg-[#0d0d0d] md:dark:from-[#0d0d0d] md:dark:via-[#0d0d0d] md:dark:to-black xl:order-none'>
            <h2 className='w-full px-6 py-4 text-left text-lg leading-7 font-normal text-black md:p-0 md:text-xl dark:text-white'>
              Performance Overview
            </h2>

            <div className='flex w-full flex-col items-center rounded-[28px] bg-gradient-to-b from-[#FAFAFA] to-transparent px-4 pt-6 pb-8 md:contents dark:from-black dark:to-transparent'>
              <img
                src='/images/figma/quiz-overview-illustration.png'
                alt=''
                width={430}
                height={314}
                className='h-auto w-full max-w-[308px] md:mt-2 md:max-w-[430px] dark:invert dark:hue-rotate-180'
              />

              <div className='mt-8 flex items-start justify-center gap-1 md:mt-2'>
                <span className='bg-gradient-to-b from-[#95FF00] to-[#1E1E1E] bg-clip-text font-numeric text-[64px] leading-none text-transparent [font-weight:400] md:bg-none md:text-[#95FF00] md:[font-weight:700] dark:from-[#9fff1a] dark:to-[#E0E0E0] md:dark:text-[#9fff1a]'>
                  {scorePercent.replace('%', '')}
                </span>
                <span className='mt-3 text-2xl leading-none font-semibold text-[#1A1A1A] dark:text-white'>
                  %
                </span>
              </div>

              <h3 className='mt-4 text-2xl leading-8 font-normal text-black dark:text-white'>
                Congratulations
              </h3>
              <p className='mt-2 text-xs leading-4 font-medium text-[#757575] md:mt-1 md:text-sm md:leading-5 md:font-normal'>
                You got {correctCount} out of {totalQuestions} answers
              </p>

              <div className='mt-8 flex w-full items-start justify-center'>
                {PERFORMANCE_STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={cn(
                      'flex flex-1 flex-col items-center gap-2',
                      index > 0 && 'border-l border-[#EFEFEF] dark:border-[#1d1d1d]'
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-full',
                        stat.iconClassName
                      )}
                    >
                      <stat.icon className='size-4' strokeWidth={1.5} />
                    </span>
                    <span className='text-xl leading-7 text-[#1F1F1F] dark:text-white'>
                      {stat.value}
                    </span>
                    <span className='max-w-[96px] text-xs leading-4 text-[#757575]'>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebar(false)}
        userName={userName}
        userEmail={userEmail}
        avatarUrl={avatarUrl}
        navItems={navItems}
        onLogoutClick={onLogoutClick}
      />
    </main>
  )
}

function QuestionCard({
  question,
  totalQuestions,
}: {
  question: QuizQuestion
  totalQuestions: number
}) {
  const isTextType =
    question.type === 'text' || question.type === 'text-with-thumb'

  return (
    <article className='flex flex-col rounded-[28px] bg-[#FAFAFA] px-5 py-6 md:rounded-[24px] md:p-6 dark:bg-[#121212]'>
      {/* Mobile: thumb questions show the picture above the question text */}
      {question.type === 'text-with-thumb' && question.thumb && (
        <img
          src={question.thumb}
          alt=''
          width={302}
          height={152}
          className='mb-6 h-[152px] w-full shrink-0 rounded-lg object-cover md:hidden'
        />
      )}
      <div className='flex items-start gap-4'>
        {question.type === 'text-with-thumb' && question.thumb && (
          <img
            src={question.thumb}
            alt=''
            width={100}
            height={68}
            className='hidden h-[68px] w-[100px] shrink-0 rounded-[10px] border border-[#EFEFEF] object-cover md:block'
          />
        )}
        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <span className='text-xs leading-4 text-[#757575]'>
            Questions {question.number} of {totalQuestions}
          </span>
          <h3 className='text-lg leading-7 font-normal text-black md:text-base md:leading-6 md:font-medium dark:text-white'>
            {question.title}
          </h3>
          <p className='mt-1 text-xs leading-4 font-medium text-[#757575] md:font-normal'>
            {question.helper}
          </p>
        </div>
      </div>

      {question.type === 'text' && (
        <div className='mt-6 h-px w-full bg-[#EFEFEF] dark:bg-[#1d1d1d]' />
      )}

      {isTextType ? (
        <div className='mt-6 flex flex-col gap-2'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex min-h-[52px] items-center gap-3 rounded-xl border bg-white px-6 py-4 md:px-4 md:py-3 dark:bg-[#0d0d0d]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-[#1d1d1d]'
                )}
              >
                <OptionRadio selected={selected} />
                <span className='text-sm leading-5 text-[#1F1F1F] dark:text-[#e0e0e0]'>
                  {option.letter}) {option.label}
                </span>
              </div>
            )
          })}
        </div>
      ) : question.type === 'image-grid' ? (
        <div className='mt-6 flex flex-col gap-4 md:grid md:grid-cols-4 md:gap-3'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex flex-col rounded-2xl border bg-white p-4 md:p-3 dark:bg-[#0d0d0d]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-[#1d1d1d]'
                )}
              >
                <div className='flex items-center justify-between'>
                  <OptionRadio selected={selected} />
                  <span className='flex size-6 items-center justify-center rounded-md bg-[#F5F5F5] text-xs leading-4 text-[#757575] dark:bg-[#171717]'>
                    {question.optionBadgeLetter ?? option.letter}
                  </span>
                </div>
                <img
                  src={option.image}
                  alt=''
                  width={159}
                  height={118}
                  className='mt-3 h-[202px] w-full rounded-lg object-cover md:h-[118px]'
                />
              </div>
            )
          })}
        </div>
      ) : (
        <div className='mt-6 flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-4'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex flex-col rounded-2xl border bg-white p-4 text-left dark:bg-[#0d0d0d]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-[#1d1d1d]'
                )}
              >
                <div className='flex items-center justify-between'>
                  <OptionRadio selected={selected} />
                  <span className='flex size-6 items-center justify-center rounded-md bg-[#F5F5F5] text-xs leading-4 text-[#757575] dark:bg-[#171717]'>
                    {question.optionBadgeLetter ?? option.letter}
                  </span>
                </div>
                <div className='mt-3 flex items-start gap-3 md:gap-4'>
                  <img
                    src={option.image}
                    alt=''
                    width={159}
                    height={96}
                    className='h-[120px] w-[120px] shrink-0 rounded-lg object-cover md:h-[96px] md:w-[159px]'
                  />
                  <p className='text-sm leading-5 text-[#1F1F1F] dark:text-[#e0e0e0]'>
                    {option.label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </article>
  )
}

function OptionRadio({ selected }: { selected: boolean }) {
  return (
    <span
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded-full',
        selected
          ? 'bg-[#95FF00] text-black dark:bg-[#9fff1a]'
          : 'border border-[#CACACA] bg-white md:border-[#D9D9D9] dark:border-[#cacaca] dark:bg-[#0d0d0d]'
      )}
    >
      {selected && <Check className='size-3' strokeWidth={2} />}
    </span>
  )
}

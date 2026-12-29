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
    iconClassName: 'bg-[#FFF7E1] text-[#FE9B0E]',
    value: '88%',
    label: 'Current Proficiency',
  },
  {
    icon: Brain,
    iconClassName: 'bg-[#FFEBEE] text-[#EC2D30]',
    value: '90%',
    label: 'Knowledge Retention',
  },
  {
    icon: Clock,
    iconClassName: 'bg-[#E5F5EC] text-[#0C9D61]',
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
        <section className='relative flex min-h-[283px] w-full flex-col justify-center overflow-hidden rounded-[32px] px-8 py-10 text-white lg:px-[74px]'>
          <div
            aria-hidden='true'
            className='absolute inset-0 bg-[linear-gradient(90deg,#e8472c_0%,#b52a1d_22%,#4d0d16_45%,#3a0812_55%,#b52a1d_78%,#e8472c_100%)]'
          />
          <div
            aria-hidden='true'
            className='absolute inset-0 opacity-[0.22] mix-blend-overlay'
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.65) 0.6px, transparent 0.8px)',
              backgroundSize: '3px 3px',
            }}
          />

          <div className='relative z-10 flex flex-col items-start justify-center gap-6 lg:max-w-[680px] lg:pr-0'>
            <h1 className='font-numeric text-[36px] leading-[1.05] tracking-[-0.02em] text-white sm:text-[56px] [font-weight:700]'>
              Great Job, {firstName}
            </h1>
            <p className='text-base leading-6 text-white'>
              You have Successfully completed the quiz
              <br />
              keepup up the rxcellent work
            </p>
          </div>

          <div className='relative z-10 mt-8 flex flex-wrap gap-3 lg:absolute lg:top-[58px] lg:right-16 lg:mt-0'>
            <div className='flex h-[179px] w-[147px] flex-col justify-between rounded-[24px] bg-white p-4 text-[#1F1F1F]'>
              <span className='text-sm leading-5'>Quiz Score</span>
              <span className='text-[36px] leading-none text-[#1F1F1F]'>
                {scorePercent}
              </span>
              <span className='text-xs leading-4 text-[#757575]'>
                Good Performance
              </span>
              <span className='h-3 w-full overflow-hidden rounded-full bg-[#EEEEEE]'>
                <span className='block h-3 w-[82%] rounded-full bg-[#95FF00]' />
              </span>
            </div>

            <div className='flex h-[179px] w-[147px] flex-col justify-between rounded-[24px] bg-white p-4 text-[#1F1F1F]'>
              <span className='text-sm leading-5'>Answered</span>
              <span className='text-[36px] leading-none text-[#1F1F1F]'>
                {answered}
                <span className='text-[#CACACA]'>/{totalQuestions}</span>
              </span>
              <span className='text-xs leading-4 text-[#757575]'>
                Good Performance
              </span>
              <div className='grid grid-cols-10 gap-1'>
                {ANSWER_DOTS.map((correct, index) => (
                  <span
                    key={index}
                    className={cn(
                      'size-1.5 rounded-full',
                      correct ? 'bg-[#0C9D61]' : 'bg-[#EC2D30]'
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className='grid grid-cols-1 items-start gap-3.5 xl:grid-cols-[minmax(0,880fr)_minmax(0,432fr)]'>
          {/* Question review */}
          <section className='flex min-w-0 flex-col rounded-[28px] bg-white p-5 sm:p-7 dark:bg-[#0A0A0A]'>
            <div className='flex flex-wrap items-center gap-3'>
              <h2 className='min-w-0 flex-1 text-2xl leading-8 font-normal text-black dark:text-white'>
                Question review
              </h2>
              <div className='flex shrink-0 flex-wrap items-center gap-1'>
                <span className='flex h-8 items-center gap-1 rounded-lg bg-[#E8F7F0] px-3 py-2 text-xs leading-4 font-medium text-[#0C9D61]'>
                  <SquareCheck className='size-4 shrink-0' strokeWidth={1.5} />
                  {correctCount} Correct
                </span>
                <span className='flex h-8 items-center gap-1 rounded-lg bg-[#FDECEC] px-3 py-2 text-xs leading-4 font-medium text-[#EC2D30]'>
                  <SquareX className='size-4 shrink-0' strokeWidth={1.5} />
                  {wrongCount} Wrong
                </span>
                <span className='flex h-8 items-center gap-1 rounded-lg bg-[#FFF7E1] px-3 py-2 text-xs leading-4 font-medium text-[#FF8800]'>
                  <Minus className='size-4 shrink-0' strokeWidth={1.5} />
                  {skippedCount} Skipped
                </span>
              </div>
              <span className='ml-4 shrink-0 text-xs leading-4 text-[#757575]'>
                <span className='font-numeric text-sm text-[#1E1E1E] dark:text-white'>
                  {questions.length}
                </span>{' '}
                Questions
              </span>
            </div>

            <div className='mt-6 flex flex-col gap-6'>
              {questions.map((question) => (
                <QuestionCard key={question.id} question={question} />
              ))}
            </div>
          </section>

          {/* Performance overview */}
          <section className='relative flex min-w-0 flex-col items-center overflow-hidden rounded-[28px] bg-gradient-to-b from-white via-white to-[#F3FAEA] p-5 text-center sm:p-6 dark:from-[#0A0A0A] dark:via-[#0A0A0A] dark:to-[#0F160A]'>
            <h2 className='w-full text-left text-xl leading-7 font-normal text-black dark:text-white'>
              Performance Overview
            </h2>

            <img
              src='/images/figma/quiz-overview-illustration.png'
              alt=''
              width={430}
              height={314}
              className='mt-2 h-auto w-full max-w-[430px]'
            />

            <div className='mt-2 flex items-start justify-center gap-1'>
              <span className='font-numeric text-[64px] leading-none text-[#95FF00] [font-weight:700]'>
                85
              </span>
              <span className='mt-3 text-2xl leading-none font-semibold text-[#1A1A1A] dark:text-white'>
                %
              </span>
            </div>

            <h3 className='mt-4 text-2xl leading-8 font-normal text-black dark:text-white'>
              Congratulations
            </h3>
            <p className='mt-1 text-sm leading-5 text-[#757575]'>
              You got 10 out of 15 answers
            </p>

            <div className='mt-8 flex w-full items-start justify-center'>
              {PERFORMANCE_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    'flex flex-1 flex-col items-center gap-2',
                    index > 0 && 'border-l border-[#EFEFEF] dark:border-white/[0.08]'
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

function QuestionCard({ question }: { question: QuizQuestion }) {
  return (
    <article className='flex flex-col rounded-[24px] bg-[#FAFAFA] p-5 sm:p-6 dark:bg-[#141414]'>
      <div className='flex items-start gap-4'>
        {question.type === 'text-with-thumb' && question.thumb && (
          <img
            src={question.thumb}
            alt=''
            width={100}
            height={86}
            className='h-[86px] w-[100px] shrink-0 rounded-[10px] border border-[#EFEFEF] object-cover'
          />
        )}
        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <span className='text-xs leading-4 text-[#757575]'>
            Questions {question.number} of 6
          </span>
          <h3 className='text-base leading-6 font-medium text-black dark:text-white'>
            {question.title}
          </h3>
          <p className='text-xs leading-4 text-[#757575]'>{question.helper}</p>
        </div>
      </div>

      <div className='mt-4 h-px w-full bg-[#EFEFEF] dark:bg-white/[0.06]' />

      {question.type === 'text' || question.type === 'text-with-thumb' ? (
        <div className='mt-4 flex flex-col gap-2'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex min-h-[52px] items-center gap-3 rounded-xl border bg-white px-4 py-3 dark:bg-[#0A0A0A]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-white/[0.08]'
                )}
              >
                <OptionRadio selected={selected} />
                <span className='text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                  {option.letter}) {option.label}
                </span>
              </div>
            )
          })}
        </div>
      ) : question.type === 'image-grid' ? (
        <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex flex-col rounded-2xl border bg-white p-3 dark:bg-[#0A0A0A]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-white/[0.08]'
                )}
              >
                <div className='flex items-center justify-between'>
                  <OptionRadio selected={selected} />
                  <span className='flex size-6 items-center justify-center rounded-md bg-[#F5F5F5] text-xs leading-4 text-[#757575] dark:bg-[#141414]'>
                    {option.letter}
                  </span>
                </div>
                <img
                  src={option.image}
                  alt=''
                  width={159}
                  height={108}
                  className='mt-3 h-[108px] w-full rounded-lg object-cover'
                />
              </div>
            )
          })}
        </div>
      ) : (
        <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2'>
          {question.options.map((option) => {
            const selected = option.letter === question.selectedLetter
            return (
              <div
                key={option.letter}
                className={cn(
                  'flex flex-col rounded-2xl border bg-white p-4 text-left dark:bg-[#0A0A0A]',
                  selected
                    ? 'border-transparent'
                    : 'border-[#EFEFEF] dark:border-white/[0.08]'
                )}
              >
                <div className='flex items-center justify-between'>
                  <OptionRadio selected={selected} />
                  <span className='flex size-6 items-center justify-center rounded-md bg-[#F5F5F5] text-xs leading-4 text-[#757575] dark:bg-[#141414]'>
                    {question.optionBadgeLetter ?? option.letter}
                  </span>
                </div>
                <div className='mt-3 flex items-start gap-4'>
                  <img
                    src={option.image}
                    alt=''
                    width={159}
                    height={108}
                    className='h-[108px] w-[159px] shrink-0 rounded-lg object-cover'
                  />
                  <p className='text-sm leading-5 text-[#1F1F1F] dark:text-white'>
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
        'flex size-7 shrink-0 items-center justify-center rounded-full',
        selected
          ? 'bg-[#95FF00] text-black'
          : 'border border-[#D9D9D9] bg-white dark:border-white/20 dark:bg-transparent'
      )}
    >
      {selected && <Check className='size-3.5' strokeWidth={1.8} />}
    </span>
  )
}

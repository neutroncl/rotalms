'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ClipboardList,
  Clock,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'
import { listQuizzes, type ApiQuiz } from '@/lib/api/quizzes'

export type PlayQuestionKind = 'text' | 'image' | 'image-cards'

export interface PlayOption {
  letter: string
  label: string
  image?: string
}

export interface PlayQuestion {
  id: string
  kind: PlayQuestionKind
  title: string
  description?: string
  /** Illustration shown next to (desktop) / above (mobile) the options. */
  image?: string
  options: PlayOption[]
}

export interface PlayQuiz {
  /** API quiz id when the quiz came from `/v1/quiz/quizzes/`. */
  apiId?: string
  title: string
  topic: string
  durationLabel: string
  timer: string
  questions: PlayQuestion[]
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

const DEMO_QUIZ: PlayQuiz = {
  title: 'User Research Checkpoint',
  topic: 'Design System Mastery',
  durationLabel: '7 minutes',
  timer: '6:24',
  questions: [
    {
      id: 'demo-q1',
      kind: 'text',
      title: 'Which card follows the design system correctly?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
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
      id: 'demo-q2',
      kind: 'image',
      title: 'What is the MAIN issue in this dashboard design?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
      image: '/images/figma/course-uiux.jpg',
      options: [
        { letter: 'A', label: 'The typography size is too large' },
        { letter: 'B', label: 'The dashboard lacks visual hierarchy' },
        { letter: 'C', label: 'The colors are too minimal' },
        { letter: 'D', label: 'The sidebar is too short' },
      ],
    },
    {
      id: 'demo-q3',
      kind: 'image-cards',
      title: 'Which card follows the design system correctly?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
      options: [
        {
          letter: 'A',
          image: '/images/figma/quiz-option-1.png',
          label:
            'Revenue Analytics — inconsistent spacing, weak typography hierarchy, and mismatched button styles',
        },
        {
          letter: 'B',
          image: '/images/figma/quiz-option-2.png',
          label:
            'Team Performance — consistent spacing system, balanced typography scale, and proper component usage.',
        },
        {
          letter: 'C',
          image: '/images/figma/quiz-option-3.png',
          label:
            'Project Overview — multiple shadow styles, uneven padding, and inconsistent border radius values.',
        },
        {
          letter: 'D',
          image: '/images/figma/quiz-option-4.png',
          label:
            'Customer Activity — overloaded colors, poor content grouping, and reduced readability.',
        },
      ],
    },
    {
      id: 'demo-q4',
      kind: 'image-cards',
      title: 'Which card follows the design system correctly?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
      options: [
        { letter: 'A', label: '', image: '/images/figma/quiz-option-1.png' },
        { letter: 'B', label: '', image: '/images/figma/quiz-option-2.png' },
        { letter: 'C', label: '', image: '/images/figma/quiz-option-3.png' },
        { letter: 'D', label: '', image: '/images/figma/quiz-option-4.png' },
      ],
    },
    {
      id: 'demo-q5',
      kind: 'text',
      title: 'Which card follows the design system correctly?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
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
      id: 'demo-q6',
      kind: 'text',
      title: 'Which card follows the design system correctly?',
      description:
        'Choose the option with the best consistency in spacing, typography, and button usage.',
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
  ],
}

function mapApiQuiz(quiz: ApiQuiz): PlayQuiz {
  const questions: PlayQuestion[] = (quiz.questions ?? []).map((question) => {
    const options: PlayOption[] = (question.answers ?? []).map(
      (answer, index) => ({
        letter: OPTION_LETTERS[index] ?? String(index + 1),
        label: answer.title ?? '',
        image: answer.picture ?? undefined,
      })
    )
    const hasOptionImages = options.some((option) => Boolean(option.image))
    const kind: PlayQuestionKind = hasOptionImages
      ? 'image-cards'
      : question.picture
        ? 'image'
        : 'text'

    return {
      id: `question-${question.id}`,
      kind,
      title: question.title,
      description: question.description ?? undefined,
      image: question.picture ?? undefined,
      options,
    }
  })

  const minutes = Math.max(1, Math.round(questions.length * 1.2))

  return {
    apiId: String(quiz.id),
    title: quiz.title,
    topic: '',
    durationLabel: `${minutes} minutes`,
    timer: `${minutes}:00`,
    questions,
  }
}

export interface QuizPlayProps {
  /** Optional quiz id from the query string (`/quiz?quiz=3`). */
  quizId?: string
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onLogoutClick?: () => void
}

/**
 * Quiz-taking page. Desktop follows Figma frames 4:45538 / 4:45884 / 4:45920 /
 * 4:45953 (and dark variants 102:23457…), mobile follows frames 100:22657 /
 * 100:22691 / 100:22727 / 100:22761. Questions come from
 * `GET /v1/quiz/quizzes/`; when the API has no quizzes the built-in demo quiz
 * (which mirrors the Figma frames) is used.
 */
export default function QuizPlay({
  quizId,
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onLogoutClick,
}: QuizPlayProps) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')
  const [quiz, setQuiz] = useState<PlayQuiz>(DEMO_QUIZ)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const quizzes = await listQuizzes()
        if (cancelled || quizzes.length === 0) return
        const selected = quizId
          ? quizzes.find((item) => String(item.id) === quizId) ?? quizzes[0]
          : quizzes[0]
        const mapped = mapApiQuiz(selected)
        if (!cancelled && mapped.questions.length > 0) {
          setQuiz(mapped)
        }
      } catch {
        // Keep the built-in demo quiz when the API is unavailable/empty.
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [quizId])

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  const total = quiz.questions.length
  const safeIndex = Math.min(currentIndex, total - 1)
  const question = quiz.questions[safeIndex]
  const isFirst = safeIndex === 0
  const isLast = safeIndex === total - 1
  const percent = Math.round(((safeIndex + 1) / total) * 100)
  const selectedLetter = answers[question.id]

  const selectOption = (letter: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: letter }))
  }

  const goBack = () => {
    if (isFirst) return
    setCurrentIndex(safeIndex - 1)
    window.scrollTo({ top: 0 })
  }

  const goNext = () => {
    if (isLast) {
      router.push(quiz.apiId ? `/quiz/review?quiz=${quiz.apiId}` : '/quiz/review')
      return
    }
    setCurrentIndex(safeIndex + 1)
    window.scrollTo({ top: 0 })
  }

  const textOptions = (
    <div className='flex w-full flex-col gap-2 md:w-[417px] md:shrink-0'>
      {question.options.map((option) => {
        const selected = option.letter === selectedLetter
        return (
          <button
            type='button'
            key={option.letter}
            onClick={() => selectOption(option.letter)}
            aria-pressed={selected}
            className={cn(
              'flex min-h-[52px] w-full cursor-pointer items-center gap-3 rounded-xl border px-6 py-4 text-left transition-colors',
              selected
                ? 'border-transparent bg-white dark:bg-[#0d0d0d]'
                : 'border-[#EFEFEF] hover:border-[#e2e2e2] dark:border-[#1d1d1d] dark:hover:border-[#2a2a2a]'
            )}
          >
            <OptionRadio selected={selected} />
            <span className='text-sm leading-5 text-[#1f1f1f] dark:text-[#e0e0e0]'>
              {option.letter}) {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )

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

        <div className='flex w-full flex-col rounded-[32px] bg-white p-1 dark:bg-[#0d0d0d]'>
          {/* Quiz header + progress */}
          <div className='flex flex-col gap-7 p-4 py-6 md:p-6'>
            <div className='flex items-center gap-3'>
              <span className='hidden size-12 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFA] md:flex dark:bg-[#121212]'>
                <ClipboardList
                  className='size-5 text-[#1f1f1f] dark:text-[#e0e0e0]'
                  strokeWidth={1.5}
                />
              </span>
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <div className='flex items-center gap-1 md:gap-3'>
                  <h1 className='min-w-0 flex-1 truncate text-base leading-7 font-normal text-black md:text-lg dark:text-white'>
                    <span className='hidden md:inline'>Quiz — </span>
                    {quiz.title}
                  </h1>
                  <div className='flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#F5F5F5] py-1.5 pr-3 pl-2 dark:bg-[#171717]'>
                    <Clock
                      className='size-3.5 text-black md:size-5 dark:text-white'
                      strokeWidth={1.5}
                    />
                    <span className='text-xs leading-[14.4px] text-black [font-weight:600] md:text-sm md:leading-5 dark:text-white'>
                      {quiz.timer}
                    </span>
                  </div>
                </div>
                <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-4 font-medium text-[#757575]'>
                  {quiz.topic ? <span>{quiz.topic}</span> : null}
                  {quiz.topic ? <Dot /> : null}
                  <span>{total} questions</span>
                  <Dot />
                  <span>{quiz.durationLabel}</span>
                </div>
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <div className='flex items-center justify-between text-xs leading-4 font-medium text-[#757575]'>
                <span>
                  Step {safeIndex + 1} of {total}
                </span>
                <span>{percent}%</span>
              </div>
              <div className='h-2 w-full overflow-hidden rounded-full bg-[#eeeeee] dark:bg-[#1e1e1e]'>
                <div
                  className='h-full rounded-full bg-[#ff9500] transition-all duration-300 dark:bg-[#ff9f1a]'
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question card */}
          <div className='mx-1 mb-1 flex flex-1 flex-col items-center gap-8 rounded-[28px] bg-[#FAFAFA] px-4 py-8 md:min-h-[531px] md:justify-center md:px-16 md:py-16 dark:bg-[#121212]'>
            <div className='flex w-full max-w-[1065px] flex-col gap-2'>
              <span className='text-xs leading-4 font-medium text-[#757575]'>
                Question {safeIndex + 1}
              </span>
              <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                {question.title}
              </h2>
              {question.description ? (
                <p className='text-sm leading-5 text-[#757575]'>
                  {question.description}
                </p>
              ) : null}
            </div>

            {question.kind === 'text' ? (
              <div className='flex w-full max-w-[1065px] justify-center'>
                {textOptions}
              </div>
            ) : question.kind === 'image' ? (
              <div className='flex w-full max-w-[1065px] flex-col items-center gap-8 md:flex-row md:justify-center'>
                {question.image ? (
                  <img
                    src={question.image}
                    alt=''
                    width={383}
                    height={287}
                    className='h-[238px] w-full max-w-[318px] rounded-lg object-cover md:h-[287px] md:w-[383px] md:max-w-none'
                  />
                ) : null}
                {textOptions}
              </div>
            ) : (
              <div className='grid w-full max-w-[1065px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
                {question.options.map((option) => {
                  const selected = option.letter === selectedLetter
                  return (
                    <button
                      type='button'
                      key={option.letter}
                      onClick={() => selectOption(option.letter)}
                      aria-pressed={selected}
                      className={cn(
                        'flex w-full cursor-pointer flex-col gap-3 rounded-xl border p-4 text-left transition-colors',
                        selected
                          ? 'border-transparent bg-white dark:bg-[#0d0d0d]'
                          : 'border-[#EFEFEF] hover:border-[#e2e2e2] dark:border-[#1d1d1d] dark:hover:border-[#2a2a2a]'
                      )}
                    >
                      <span className='flex items-center justify-between gap-3'>
                        <OptionRadio selected={selected} />
                        <span className='flex h-6 min-w-[25px] items-center justify-center rounded-lg border border-[#EFEFEF] bg-[#F5F5F5] px-2 py-1 text-xs leading-4 text-[#757575] dark:border-[#1d1d1d] dark:bg-[#171717]'>
                          {option.letter}
                        </span>
                      </span>
                      {option.image ? (
                        <img
                          src={option.image}
                          alt=''
                          width={286}
                          height={214}
                          className='h-[214px] w-full rounded-lg object-cover md:h-[167px]'
                        />
                      ) : null}
                      {option.label ? (
                        <span className='text-sm leading-5 text-[#1f1f1f] dark:text-[#e0e0e0]'>
                          {option.label}
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Footer buttons */}
          <div className='flex items-center justify-between gap-2 p-4'>
            <button
              type='button'
              onClick={goBack}
              disabled={isFirst}
              className='flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#EFEFEF] px-5 py-3 text-sm leading-5 font-medium text-[#4b4b4b] transition-colors hover:bg-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#1d1d1d] dark:text-[#e1e1e1] dark:hover:bg-white/[0.04]'
            >
              <ChevronLeft
                className='size-4 text-[#1e1e1e] dark:text-[#e1e1e1]'
                strokeWidth={1.5}
              />
              Back
            </button>
            <button
              type='button'
              onClick={goNext}
              className='flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#95FF00] py-2 pr-5 pl-8 text-sm leading-5 font-medium text-[#1f1f1f] transition-opacity hover:opacity-90 dark:bg-[#9fff1a]'
            >
              {isLast ? 'Finish Quiz' : 'New Question'}
              <ArrowRight className='size-4' strokeWidth={1.5} />
            </button>
          </div>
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

function Dot() {
  return <span aria-hidden='true' className='size-0.5 rounded-full bg-[#757575]' />
}

function OptionRadio({ selected }: { selected: boolean }) {
  return (
    <span
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded-full',
        selected
          ? 'bg-[#95FF00] text-black dark:bg-[#9fff1a]'
          : 'border border-[#CACACA] bg-transparent dark:border-[#cacaca] dark:bg-[#0d0d0d]'
      )}
    >
      {selected && <Check className='size-3' strokeWidth={2} />}
    </span>
  )
}

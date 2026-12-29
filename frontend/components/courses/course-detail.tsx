'use client'

import { Fragment, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  FileBox,
  FileImage,
  Gem,
  Heart,
  Lock,
  Mic,
  MonitorPlay,
  Share2,
  Square,
  SquareCheck,
  SquareX,
  Star,
  Users,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import RelatedCoursesSection, {
  type RelatedCourse,
} from './related-courses-section'

export type CourseDetailVariant = 'preview' | 'enrolled'

export type ModuleKind = 'module' | 'live' | 'quiz'

export interface CourseLesson {
  id: string
  title: string
  time: string
  status: 'completed' | 'locked' | 'unlocked'
  lastWatched?: boolean
  expanded?: boolean
  description?: string
  videoImage?: string
  attachment?: { name: string; meta: string }
}

export interface CourseModule {
  id: string
  kind: ModuleKind
  expanded: boolean
  /** Number shown in the 48px tile for regular modules. */
  number?: string
  title: string
  meta: string[]
  description?: string
  liveDetails?: string[]
  remindMe?: boolean
  progress?: { label: string; filledWidth: number }
  lessons?: CourseLesson[]
  quiz?: {
    label: string
    action?: 'start'
    status?: string
    correct?: string
    wrong?: string
    performance?: string
  }
}

const LONG_DESCRIPTION =
  'This course takes you from the foundations of UX to building a complete, portfolio‑ready digital product. You’ll learn a practical, industry‑aligned workflow covering research, wireframing, UI design, prototyping, and usability testing. By the end, you’ll have the skills and confidence to design real products from scratch.'

const LIVE_DESCRIPTION =
  'This course takes you from the foundations of UX to building a complete, portfolio‑ready digital product. You’ll learn a practical, industry‑aligned workflow covering research, wireframing, UI design, prototyping, and usability testing. By the end, you’ll have the skills and confidence to design real products from scratch.'

export const PREVIEW_MODULES: CourseModule[] = [
  {
    id: 'preview-live-1',
    kind: 'live',
    expanded: true,
    title: 'Live Session - User Research Q&A',
    meta: ['Module 1', 'May 20', '18:00 Pm', '60 min'],
    remindMe: true,
    description: LIVE_DESCRIPTION,
    liveDetails: ['Monday,  May 20', '18:00 Pm', '60 min'],
  },
  {
    id: 'preview-module-2',
    kind: 'module',
    expanded: true,
    number: '2',
    title: 'User Research',
    meta: ['Module 2', '4 lessons', '46 minute'],
    description: LONG_DESCRIPTION,
    lessons: [
      {
        id: 'l1',
        title: 'What is UX & UI?',
        time: '08:30',
        status: 'completed',
      },
      {
        id: 'l2',
        title: 'Product Thinking Basics',
        time: '08:30',
        status: 'completed',
        lastWatched: true,
      },
      {
        id: 'l3',
        title: 'Understanding Users & Problems',
        time: '08:30',
        status: 'locked',
      },
      {
        id: 'l4',
        title: 'UX Workflows Overview',
        time: '08:30',
        status: 'locked',
      },
    ],
  },
  {
    id: 'preview-module-3',
    kind: 'module',
    expanded: false,
    number: '3',
    title: 'Information Architecture',
    meta: ['Module 3', '4 lessons', '42 minute'],
  },
  {
    id: 'preview-module-4',
    kind: 'module',
    expanded: false,
    number: '4',
    title: 'Wireframing',
    meta: ['Module 4', '4 lessons', '46 minute'],
  },
  {
    id: 'preview-module-5',
    kind: 'module',
    expanded: false,
    number: '5',
    title: 'UI Visual Design',
    meta: ['Module 4', '4 lessons', '52 minute'],
  },
  {
    id: 'preview-quiz',
    kind: 'quiz',
    expanded: true,
    title: 'Quiz — User Research Checkpoint',
    meta: ['6 questions', '7 minutes'],
    description: LONG_DESCRIPTION,
    quiz: { label: 'User Research Checkpoint', action: 'start' },
  },
  {
    id: 'preview-live-2',
    kind: 'live',
    expanded: false,
    title: 'Live Session - User Research Q&A',
    meta: ['Module 4', 'May 20', '18:00 Pm', '60 min'],
    remindMe: true,
  },
]

export const ENROLLED_MODULES: CourseModule[] = [
  {
    id: 'enrolled-module-1',
    kind: 'module',
    expanded: true,
    number: '1',
    title: 'UX Foundations',
    meta: ['Module 1', '4 lessons', '38 minute'],
    description: LONG_DESCRIPTION,
    progress: { label: '75%', filledWidth: 143 },
    lessons: [
      {
        id: 'e1',
        title: 'What is UX & UI?',
        time: '08:30',
        status: 'completed',
      },
      {
        id: 'e2',
        title: 'Product Thinking Basics',
        time: '08:30',
        status: 'completed',
        lastWatched: true,
      },
      {
        id: 'e3',
        title: 'Understanding Users & Problems',
        time: '08:30',
        status: 'unlocked',
        expanded: true,
        description: LONG_DESCRIPTION,
        videoImage: '/images/figma/course-uiux.jpg',
        attachment: {
          name: 'Wireframe file for UI design tutorial project',
          meta: '6.8 MB -  Image',
        },
      },
      {
        id: 'e4',
        title: 'What is UX & UI?',
        time: '08:30',
        status: 'unlocked',
      },
    ],
  },
  {
    id: 'enrolled-module-2',
    kind: 'module',
    expanded: false,
    number: '2',
    title: 'User Research',
    meta: ['Module 2', '4 lessons', '46 minute'],
  },
  {
    id: 'enrolled-module-3',
    kind: 'module',
    expanded: false,
    number: '3',
    title: 'Information Architecture',
    meta: ['Module 3', '4 lessons', '42 minute'],
  },
  {
    id: 'enrolled-module-4',
    kind: 'module',
    expanded: false,
    number: '4',
    title: 'Wireframing',
    meta: ['Module 4', '4 lessons', '46 minute'],
  },
  {
    id: 'enrolled-module-5',
    kind: 'module',
    expanded: false,
    number: '5',
    title: 'UI Visual Design',
    meta: ['Module 4', '4 lessons', '52 minute'],
  },
  {
    id: 'enrolled-module-6',
    kind: 'module',
    expanded: false,
    number: '1',
    title: 'UX Foundations',
    meta: ['Module 1', '4 lessons', '38 minute'],
  },
  {
    id: 'enrolled-quiz',
    kind: 'quiz',
    expanded: true,
    title: 'Quiz — User Research Checkpoint',
    meta: ['6 questions', '7 minutes'],
    description: LONG_DESCRIPTION,
    quiz: {
      label: 'User Research Checkpoint',
      status: 'Not started',
      correct: '4',
      wrong: '1',
      performance: '85%',
    },
  },
]

const HERO_STATS = [
  { value: '20', label: 'Lessions' },
  { value: '41', label: 'Assignment' },
  { value: '6', label: 'Tasks' },
  { value: '32', label: 'Hour' },
]

const LEARNING_OBJECTIVES = [
  'Understanding user needs through research',
  'Structuring products using information architecture',
  'Creating wireframes and low‑fidelity prototypes',
  'Designing high‑fidelity user interfaces in Figma',
  'Building a small design system',
  'Creating interactive prototypes',
  'Running basic usability tests',
]

const COURSE_AUDIENCE = [
  'Beginners entering UI/UX for the first time',
  'Graphic designers transitioning to product design',
  'Anyone wanting to build a portfolio‑ready case study',
  'Developers who want to understand UX',
]

const WHY_THIS_COURSE = [
  { icon: Award, title: 'Beginner Level', subtitle: 'No prior experience required' },
  { icon: FileBox, title: 'Project based course', subtitle: 'Build a real product UI' },
  { icon: Gem, title: 'Certificate included', subtitle: 'Awarded upon completion' },
  { icon: Mic, title: 'English only', subtitle: 'Subtitle Available ' },
  { icon: CalendarClock, title: '8 week program', subtitle: 'Study 4–6 hours per week' },
  { icon: FigmaMarkIcon, title: 'Figma focused', subtitle: 'Learn using real workflow' },
]

const COURSE_GAINS = [
  'Real world UI/UX workflow',
  'Hands‑on design exercises',
  'Portfolio‑ready case study',
  'Design system fundamentals',
  'Interactive prototyping skills',
]

const COURSE_REQUIREMENTS = [
  'No prior design experience',
  'Basic computer skills',
  'Willingness to practice',
]

const COURSE_TOOLS = [
  { name: 'Figma', icon: '/icons/figma-tool-icon.svg' },
  { name: 'Notion', icon: '/images/figma/tool-notion.png' },
  { name: 'PDF', icon: '/images/figma/tool-pdf.png' },
]

export interface CourseDetailProps {
  variant?: CourseDetailVariant
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  category?: string
  title?: string
  shortDescription?: string
  instructorName?: string
  instructorAvatar?: string
  image?: string
  price?: string
  oldPrice?: string
  discount?: string
  rating?: string
  reviews?: string
  modules?: CourseModule[]
  /** Courses shown in the "You might also like" section. */
  relatedCourses?: RelatedCourse[]
  /** Show the "You might also like" section below the course content. */
  showRelated?: boolean
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onLikeClick?: () => void
  onShareClick?: () => void
  onInstructorClick?: () => void
  onRemindMeClick?: (module: CourseModule) => void
  onLessonClick?: (lesson: CourseLesson) => void
  onDownloadClick?: (lesson: CourseLesson) => void
  onStartQuizClick?: () => void
  onEnrollNowClick?: () => void
  onResumeWatchingClick?: () => void
  onLogoutClick?: () => void
}

/**
 * Course detail page with two Figma variants:
 * - `preview`  — 6:75822 (course landing page with pricing + certification)
 * - `enrolled` — 6:76968 (enrolled course with progress, video lesson and info cards)
 */
export default function CourseDetail({
  variant = 'preview',
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  category = 'UI/UX Design',
  title = 'UI/UX Product Design From Zero to Pro',
  shortDescription = 'Learn the fundamentals of UI/UX design and build a complete, portfolio‑ready product.',
  instructorName = 'Mohammad Hossein Valizadeh',
  instructorAvatar = '/images/figma/instructor-avatar.jpg',
  image = '/images/figma/course-uiux.jpg',
  price = '$79,00',
  oldPrice = '$129',
  discount = '-12%',
  rating = '4.8',
  reviews = 'from 98,840 reviews of courses',
  modules,
  relatedCourses,
  showRelated = false,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onLikeClick,
  onShareClick,
  onInstructorClick,
  onRemindMeClick,
  onLessonClick,
  onDownloadClick,
  onStartQuizClick,
  onEnrollNowClick,
  onResumeWatchingClick,
  onLogoutClick,
}: CourseDetailProps) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')

  const isEnrolled = variant === 'enrolled'
  const resolvedModules =
    modules ?? (isEnrolled ? ENROLLED_MODULES : PREVIEW_MODULES)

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

        <div className='grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,894fr)_minmax(0,427fr)]'>
          {/* Left column */}
          <div className='flex min-w-0 flex-col gap-2'>
            <section
              className={cn(
                'flex flex-col gap-16 rounded-[28px] bg-white p-5 sm:p-7 dark:bg-[#0A0A0A]',
                isEnrolled && 'gap-16'
              )}
            >
              <div className='flex flex-col gap-6'>
                {/* Breadcrumb + actions */}
                <div className='flex min-h-8 flex-wrap items-center gap-[5px]'>
                  <span className='text-xs leading-4 font-medium text-[#767676]'>
                    My Course
                  </span>
                  <ChevronRight
                    className='size-4 shrink-0 text-[#1F1F1F] dark:text-white'
                    strokeWidth={1}
                  />
                  <span className='min-w-0 flex-1 truncate text-xs leading-4 font-medium text-[#1E1E1E] dark:text-white'>
                    {category}
                  </span>
                  <button
                    type='button'
                    onClick={onLikeClick}
                    className='flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#FAFAFA] px-3 py-2 text-xs leading-4 font-medium text-[#1E1E1E] transition-colors hover:bg-[#F0F0F0] dark:bg-[#141414] dark:text-white dark:hover:bg-white/[0.06]'
                  >
                    <Heart className='size-3.5 shrink-0' strokeWidth={1} />
                    Like
                  </button>
                  <button
                    type='button'
                    onClick={onShareClick}
                    className='flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#FAFAFA] px-3 py-2 text-xs leading-4 font-medium text-[#1E1E1E] transition-colors hover:bg-[#F0F0F0] dark:bg-[#141414] dark:text-white dark:hover:bg-white/[0.06]'
                  >
                    <Share2 className='size-3.5 shrink-0' strokeWidth={1} />
                    Share
                  </button>
                </div>

                {/* Hero details */}
                <div className='flex flex-col gap-6 xl:flex-row'>
                  <div className='flex min-w-0 flex-1 flex-col gap-10'>
                    <div className='flex flex-col gap-3'>
                      <h1 className='text-[32px] leading-10 font-medium text-black sm:text-[36px] dark:text-white'>
                        {title}
                      </h1>
                      <p className='text-xs leading-4 text-[#757575]'>
                        {shortDescription}
                      </p>
                    </div>

                    <div className='flex flex-col gap-2'>
                      <div className='flex flex-wrap items-center justify-between gap-2'>
                        {HERO_STATS.map((stat) => (
                          <span key={stat.label} className='flex items-center gap-1'>
                            <span className='font-numeric text-2xl leading-[23.2px] tracking-[-0.72px] text-[#1E1E1E] dark:text-white'>
                              {stat.value}
                            </span>
                            <span className='text-xs leading-4 font-medium text-[#757575]'>
                              {stat.label}
                            </span>
                          </span>
                        ))}
                      </div>

                      <div className='flex min-h-16 items-center gap-1 rounded-full bg-[#FAFAFA] py-2 pr-2 pl-3 dark:bg-[#141414]'>
                        <img
                          src={instructorAvatar}
                          alt=''
                          width={40}
                          height={40}
                          className='size-10 shrink-0 rounded-full object-cover'
                        />
                        <div className='flex min-w-0 flex-1 flex-col justify-center gap-0.5'>
                          <span className='text-sm leading-5 text-[#767676]'>
                            Instructor:{' '}
                          </span>
                          <span className='truncate text-sm leading-5 font-medium text-black dark:text-white'>
                            {instructorName}
                          </span>
                        </div>
                        <button
                          type='button'
                          aria-label='View instructor profile'
                          onClick={onInstructorClick}
                          className='flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EFEFEF]/80 text-[#1E1E1E] dark:text-white'
                        >
                          <ArrowUpRight className='size-4' strokeWidth={1.2} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className='relative h-[259px] w-full shrink-0 overflow-hidden rounded-[20px] xl:w-[407px]'>
                    <img
                      src={image}
                      alt=''
                      className='absolute inset-0 h-full w-full object-cover'
                    />
                    <div className='relative z-10 flex h-full items-center justify-center'>
                      <span className='flex size-[69px] items-center justify-center rounded-full bg-white/50'>
                        <svg
                          width='30'
                          height='30'
                          viewBox='0 0 30 30'
                          aria-hidden='true'
                        >
                          <polygon
                            points='6,3 27,15 6,27'
                            fill='#ffffff'
                            stroke='#ffffff'
                            strokeWidth={2}
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {isEnrolled && (
                <>
                  <div className='flex flex-col gap-2'>
                    <h2 className='text-2xl leading-8 font-medium text-black dark:text-white'>
                      About this course
                    </h2>
                    <p className='text-sm leading-5 font-medium text-[#757575]'>
                      {LONG_DESCRIPTION}
                    </p>
                  </div>

                  <div className='flex flex-col gap-2'>
                    <h2 className='text-2xl leading-8 font-medium text-black dark:text-white'>
                      What you’ll learn
                    </h2>
                    <div className='flex flex-wrap gap-2'>
                      {LEARNING_OBJECTIVES.map((objective) => (
                        <span
                          key={objective}
                          className='flex min-h-11 items-center gap-2 rounded-full bg-[#FAFAFA] px-4 py-3 text-sm leading-5 font-medium text-[#757575] dark:bg-[#141414]'
                        >
                          <Check className='size-4 shrink-0' strokeWidth={1.5} />
                          {objective}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className='flex flex-col gap-2'>
                    <h2 className='text-2xl leading-8 font-medium text-black dark:text-white'>
                      About this course
                    </h2>
                    <div className='flex flex-wrap gap-2'>
                      {COURSE_AUDIENCE.map((item) => (
                        <span
                          key={item}
                          className='flex min-h-11 items-center gap-2 rounded-full bg-[#FAFAFA] px-4 py-3 text-sm leading-5 font-medium text-[#757575] dark:bg-[#141414]'
                        >
                          <Users className='size-4 shrink-0' strokeWidth={1.2} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* Course Structure */}
            <section className='flex flex-col overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
              <div className='flex h-16 items-center gap-7 px-6 py-2'>
                <h2 className='min-w-0 flex-1 text-2xl leading-8 font-normal text-black dark:text-white'>
                  Course Structure
                </h2>
                <div className='flex shrink-0 items-center gap-6 text-xs leading-4 font-medium text-[#757575]'>
                  <span className='flex items-center gap-1'>
                    <span className='font-numeric text-base leading-[15.4px] tracking-[-0.48px] text-[#1E1E1E] dark:text-white'>
                      8
                    </span>
                    Module
                  </span>
                  <span className='flex items-center gap-1'>
                    <span className='font-numeric text-base leading-[15.4px] tracking-[-0.48px] text-[#1E1E1E] dark:text-white'>
                      20
                    </span>
                    Lessons
                  </span>
                </div>
              </div>

              <div className='flex flex-col gap-3 px-3 pb-3 sm:px-6 sm:pb-6'>
                {resolvedModules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    onRemindMeClick={onRemindMeClick}
                    onLessonClick={onLessonClick}
                    onDownloadClick={onDownloadClick}
                    onStartQuizClick={onStartQuizClick}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className='flex min-w-0 flex-col gap-2'>
            {isEnrolled ? (
              <EnrolledSidebar
                rating={rating}
                reviews={reviews}
                onResumeWatchingClick={onResumeWatchingClick}
              />
            ) : (
              <PreviewSidebar
                price={price}
                oldPrice={oldPrice}
                discount={discount}
                onEnrollNowClick={onEnrollNowClick}
              />
            )}
          </div>
        </div>

        {showRelated && (
          <RelatedCoursesSection
            courses={relatedCourses}
            onCourseClick={(course) =>
              router.push(`/courses/${encodeURIComponent(course.id)}`)
            }
            onEnrollClick={(course) =>
              router.push(`/courses/${encodeURIComponent(course.id)}`)
            }
          />
        )}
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

function ModuleCard({
  module,
  onRemindMeClick,
  onLessonClick,
  onDownloadClick,
  onStartQuizClick,
}: {
  module: CourseModule
  onRemindMeClick?: (module: CourseModule) => void
  onLessonClick?: (lesson: CourseLesson) => void
  onDownloadClick?: (lesson: CourseLesson) => void
  onStartQuizClick?: () => void
}) {
  const ExpandIcon =
    module.kind === 'module' ? ChevronDown : module.expanded ? ChevronUp : ChevronDown

  return (
    <article className='flex flex-col gap-6 rounded-[28px] border border-[#EFEFEF] p-3 sm:p-6 dark:border-white/[0.06]'>
      <div className='flex items-center gap-4 sm:gap-8'>
        <div className='flex min-w-0 flex-1 items-center gap-3'>
          <span className='flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFA] text-[#1E1E1E] dark:bg-[#141414] dark:text-white'>
            {module.kind === 'live' && (
              <MonitorPlay className='size-5' strokeWidth={1.2} />
            )}
            {module.kind === 'quiz' && (
              <ClipboardList className='size-5' strokeWidth={1.2} />
            )}
            {module.kind === 'module' && (
              <span className='font-numeric text-base leading-[15.4px] tracking-[-0.48px]'>
                {module.number}
              </span>
            )}
          </span>
          <div className='flex min-w-0 flex-1 flex-col gap-1'>
            <h3 className='text-lg leading-7 font-normal text-black dark:text-white'>
              {module.title}
            </h3>
            <DetailsMeta items={module.meta} />
          </div>
        </div>

        {module.progress && (
          <div className='hidden w-[226px] shrink-0 items-center gap-2 sm:flex'>
            <span className='font-numeric text-base leading-[15.4px] tracking-[-0.48px] text-[#1E1E1E] dark:text-white'>
              {module.progress.label}
            </span>
            <span className='h-2 w-[175px] overflow-hidden rounded-[24px] bg-[#EEEEEE] dark:bg-white/[0.1]'>
              <span
                className='block h-2 rounded-[24px] bg-[#95FF00]'
                style={{ width: `${module.progress.filledWidth}px` }}
              />
            </span>
          </div>
        )}

        {module.remindMe && (
          <button
            type='button'
            onClick={() => onRemindMeClick?.(module)}
            className='hidden h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#EFEFEF] px-3 py-2 text-xs leading-4 font-medium text-[#1E1E1E] transition-colors hover:bg-[#FAFAFA] sm:flex dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
          >
            <ArrowRight className='size-3.5 shrink-0' strokeWidth={1.2} />
            Remind Me
          </button>
        )}

        <ExpandIcon
          className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
          strokeWidth={2}
        />
      </div>

      {module.expanded && (
        <>
          <div className='h-px w-full bg-[#EFEFEF] dark:bg-white/[0.06]' />

          {module.description && (
            <p className='text-sm leading-5 font-medium text-[#757575]'>
              {module.description}
            </p>
          )}

          {module.liveDetails && (
            <div className='flex flex-wrap items-center gap-2 text-sm leading-5 text-[#1E1E1E] dark:text-white'>
              {module.liveDetails.map((detail, index) => (
                <Fragment key={`${detail}-${index}`}>
                  {index > 0 && (
                    <span className='size-0.5 shrink-0 bg-[#1F1F1F] dark:bg-white' />
                  )}
                  <span>{detail}</span>
                </Fragment>
              ))}
            </div>
          )}

          {module.lessons && (
            <div className='flex flex-col gap-2'>
              {module.lessons.map((lesson) =>
                lesson.expanded ? (
                  <ExpandedLessonCard
                    key={lesson.id}
                    lesson={lesson}
                    onDownloadClick={onDownloadClick}
                  />
                ) : (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    onClick={() => onLessonClick?.(lesson)}
                  />
                )
              )}
            </div>
          )}

          {module.quiz &&
            (module.quiz.action === 'start' ? (
              <div className='flex flex-wrap items-center gap-4 rounded-[28px] py-2 pr-6 pl-2'>
                <span className='min-w-0 flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
                  {module.quiz.label}
                </span>
                <button
                  type='button'
                  onClick={onStartQuizClick}
                  className='flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#95FF00] px-6 py-3 text-xs leading-4 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
                >
                  <ArrowRight
                    className='size-3.5 shrink-0 text-white'
                    strokeWidth={1.2}
                  />
                  Start Quiz
                </button>
              </div>
            ) : (
              <QuizResultFooter quiz={module.quiz} />
            ))}
        </>
      )}
    </article>
  )
}

function DetailsMeta({ items }: { items: string[] }) {
  return (
    <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-4 font-medium text-[#757575]'>
      {items.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          {index > 0 && (
            <span className='size-0.5 shrink-0 rounded-full bg-[#757575]' />
          )}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  )
}

function LessonCheckbox() {
  return (
    <span className='flex size-5 shrink-0 items-center justify-center rounded-full bg-[#95FF00] text-black'>
      <Check className='size-3' strokeWidth={1.5} />
    </span>
  )
}

function LessonTag() {
  return (
    <span className='inline-flex h-5 shrink-0 items-center rounded-full bg-[#95FF00] px-2 py-0.5 text-xs leading-4 text-[#1F1F1F]'>
      Last watched
    </span>
  )
}

function LessonRow({
  lesson,
  onClick,
}: {
  lesson: CourseLesson
  onClick?: () => void
}) {
  const CollapseIcon = lesson.expanded ? ChevronUp : ChevronDown

  if (lesson.status === 'locked') {
    return (
      <button
        type='button'
        onClick={onClick}
        className='flex h-14 w-full cursor-pointer items-center gap-4 rounded-[28px] bg-[#FAFAFA] py-2 pr-6 pl-2 text-left dark:bg-[#141414]'
      >
        <span className='flex h-10 w-[72px] shrink-0 items-center justify-center rounded-full bg-white text-[#1C274C] dark:bg-[#0A0A0A] dark:text-white'>
          <Lock className='size-4' strokeWidth={1.3} />
        </span>
        <span className='min-w-0 flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
          {lesson.title}
        </span>
        <span className='shrink-0 text-xs leading-4 font-medium text-black dark:text-white'>
          {lesson.time}
        </span>
        <span className='sr-only'>Locked lesson</span>
      </button>
    )
  }

  if (lesson.status === 'unlocked') {
    return (
      <button
        type='button'
        onClick={onClick}
        className='flex h-14 w-full cursor-pointer items-center gap-4 rounded-[28px] bg-[#FAFAFA] px-6 py-2 text-left dark:bg-[#141414]'
      >
        <span className='min-w-0 flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
          {lesson.title}
        </span>
        <span className='shrink-0 text-xs leading-4 font-medium text-black dark:text-white'>
          {lesson.time}
        </span>
        <CollapseIcon
          className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
          strokeWidth={2}
        />
      </button>
    )
  }

  return (
    <button
      type='button'
      onClick={onClick}
      className='flex h-14 w-full cursor-pointer items-center gap-4 rounded-[28px] bg-[#FAFAFA] px-6 py-2 text-left dark:bg-[#141414]'
    >
      <span className='flex min-w-0 flex-1 items-center gap-4'>
        <LessonCheckbox />
        <span className='min-w-0 flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
          {lesson.title}
        </span>
      </span>
      {lesson.lastWatched && <LessonTag />}
      <span className='shrink-0 text-xs leading-4 font-medium text-black dark:text-white'>
        {lesson.time}
      </span>
      <CollapseIcon
        className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
        strokeWidth={2}
      />
    </button>
  )
}

function PlayOverlay() {
  return (
    <span className='flex size-[69px] items-center justify-center rounded-full bg-white/50'>
      <svg width='30' height='30' viewBox='0 0 30 30' aria-hidden='true'>
        <polygon
          points='6,3 27,15 6,27'
          fill='#ffffff'
          stroke='#ffffff'
          strokeWidth={2}
          strokeLinejoin='round'
        />
      </svg>
    </span>
  )
}

function ExpandedLessonCard({
  lesson,
  onDownloadClick,
}: {
  lesson: CourseLesson
  onDownloadClick?: (lesson: CourseLesson) => void
}) {
  return (
    <div className='flex flex-col gap-4 rounded-[28px] bg-[#FAFAFA] p-4 sm:p-6 dark:bg-[#141414]'>
      <div className='flex items-center gap-4'>
        <span className='min-w-0 flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
          {lesson.title}
        </span>
        <span className='shrink-0 text-xs leading-4 font-medium text-black dark:text-white'>
          {lesson.time}
        </span>
        <ChevronUp
          className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
          strokeWidth={2}
        />
      </div>

      {lesson.description && (
        <p className='text-sm leading-5 font-medium text-[#757575]'>
          {lesson.description}
        </p>
      )}

      <div className='relative h-[260px] w-full overflow-hidden rounded-[20px] sm:h-[380px] xl:h-[495px]'>
        <img
          src={lesson.videoImage ?? '/images/figma/course-uiux.jpg'}
          alt=''
          className='absolute inset-0 h-full w-full object-cover'
        />
        <div className='relative z-10 flex h-full items-center justify-center'>
          <PlayOverlay />
        </div>
      </div>

      {lesson.attachment && (
        <div className='flex flex-wrap items-center gap-4 rounded-[16px] border border-[#EEEEEE] px-4 py-4 sm:px-6 dark:border-white/[0.06]'>
          <FileImage
            className='size-8 shrink-0 text-[#444CE7]'
            strokeWidth={1.2}
          />
          <div className='flex min-w-0 flex-1 flex-col'>
            <span className='text-sm leading-5 font-medium text-black dark:text-white'>
              {lesson.attachment.name}
            </span>
            <span className='text-xs leading-4 font-medium text-[#757575]'>
              {lesson.attachment.meta}
            </span>
          </div>
          <button
            type='button'
            onClick={() => onDownloadClick?.(lesson)}
            className='flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#EFEFEF] px-3 py-2 text-xs leading-4 font-medium text-[#1E1E1E] transition-colors hover:bg-white dark:border-white/[0.08] dark:text-white'
          >
            Download
            <ArrowRight className='size-3.5 shrink-0' strokeWidth={1.2} />
          </button>
        </div>
      )}
    </div>
  )
}

function QuizResultFooter({
  quiz,
}: {
  quiz: NonNullable<CourseModule['quiz']>
}) {
  return (
    <div className='flex flex-wrap items-center gap-x-10 gap-y-4 rounded-[28px] py-2 pr-0 pl-2 sm:pr-6'>
      <span className='min-w-[200px] flex-1 truncate text-sm leading-5 font-medium text-black dark:text-white'>
        {quiz.label}
      </span>

      <div className='flex shrink-0 items-center gap-0.5 rounded-full p-0.5'>
        {quiz.status && (
          <span className='flex h-8 items-center gap-1 bg-[#F2FAF6] px-4 py-2 text-xs leading-4 font-medium text-[#0C9D61]'>
            <SquareCheck className='size-4 shrink-0' strokeWidth={1.2} />
            {quiz.status}
          </span>
        )}
        {quiz.correct && (
          <span className='flex h-8 items-center gap-1 rounded bg-[#FEF2F2] px-4 py-2 text-xs leading-4 font-medium text-[#EC2D30]'>
            <SquareX className='size-4 shrink-0' strokeWidth={1.2} />
            {quiz.correct}
          </span>
        )}
        {quiz.wrong && (
          <span className='flex h-8 items-center gap-1 bg-[#FFF9EE] px-4 py-2 text-xs leading-4 font-medium text-[#FF8800]'>
            <Square className='size-4 shrink-0' strokeWidth={1.2} />
            {quiz.wrong}
          </span>
        )}
      </div>

      {quiz.performance && (
        <div className='flex w-[163px] shrink-0 flex-col items-center justify-center gap-2'>
          <div className='flex items-center gap-2'>
            <span className='font-numeric text-2xl leading-[23.2px] tracking-[-0.72px] text-[#1E1E1E] dark:text-white'>
              {quiz.performance}
            </span>
            <span className='text-xs leading-4 font-medium text-[#767676]'>
              Quiz Performance
            </span>
          </div>
          <div className='flex w-full items-center gap-1'>
            <span className='h-2.5 w-[125px] rounded-[8px] bg-[#95FF00]' />
            <span className='h-2.5 flex-1 rounded-[8px] bg-[#EEEEEE] dark:bg-white/[0.1]' />
          </div>
        </div>
      )}
    </div>
  )
}

function FigmaMarkIcon({
  className,
  strokeWidth = 1.2,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth={strokeWidth}
      aria-hidden='true'
      className={className}
    >
      <path d='M5.5 2h2.5v4H5.5a2 2 0 1 1 0-4Z' />
      <path d='M8 2h2.5a2 2 0 1 1 0 4H8V2Z' />
      <path d='M5.5 6H8v4H5.5a2 2 0 1 1 0-4Z' />
      <path d='M8 6h2.5a2 2 0 1 1-2.5 2V6Z' />
      <path d='M5.5 10H8v2a2 2 0 1 1-2.5-2Z' />
    </svg>
  )
}

function DiscountBadge({ discount }: { discount: string }) {
  return (
    <span className='inline-flex h-4 items-center rounded-[10px] border border-white bg-[#F65355] px-1.5 pb-0.5 text-[10px] leading-[15px] font-bold text-white'>
      {discount}
    </span>
  )
}

function PreviewSidebar({
  price,
  oldPrice,
  discount,
  onEnrollNowClick,
}: {
  price: string
  oldPrice: string
  discount: string
  onEnrollNowClick?: () => void
}) {
  return (
    <>
      <section className='flex flex-col overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
        <div className='flex flex-col rounded-[28px] p-1'>
          <div className='flex flex-col gap-2 p-5'>
            <div className='flex items-center justify-between gap-2'>
              <div className='flex items-end gap-1'>
                <span className='font-numeric text-[32px] leading-[30.9px] tracking-[-0.96px] text-[#1E1E1E] dark:text-white'>
                  {price}
                </span>
                <span className='font-numeric text-xs leading-[11.6px] tracking-[-0.36px] text-[#1E1E1E] opacity-50 dark:text-white'>
                  {oldPrice}
                </span>
                <DiscountBadge discount={discount} />
              </div>
              <span className='shrink-0 text-xs leading-4 font-medium whitespace-nowrap text-[#767676]'>
                One‑time payment
              </span>
            </div>
            <p className='text-xs leading-4 font-medium text-[#767676]'>
              Instant access . Lifetime updates
            </p>
          </div>

          <button
            type='button'
            onClick={onEnrollNowClick}
            className='flex h-12 w-full cursor-pointer items-center justify-center gap-1 rounded-full bg-[#95FF00] px-3 py-4 text-xs leading-4 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
          >
            Enroll Now
            <ArrowRight className='size-3.5 shrink-0' strokeWidth={1.2} />
          </button>
        </div>
      </section>

      <CertificationCard />
    </>
  )
}

function EnrolledSidebar({
  rating,
  reviews,
  onResumeWatchingClick,
}: {
  rating: string
  reviews: string
  onResumeWatchingClick?: () => void
}) {
  return (
    <>
      {/* Rating */}
      <section className='flex min-h-[55px] items-center gap-2 rounded-[28px] bg-white px-6 py-4 dark:bg-[#0A0A0A]'>
        <div className='flex shrink-0 items-center gap-1'>
          <Star
            className='size-[23px] shrink-0 fill-[#FE9B0E] text-[#FE9B0E]'
            strokeWidth={1.2}
          />
          <span className='font-numeric text-2xl leading-[23.2px] tracking-[-0.72px] text-[#FE9B0E]'>
            {rating}
          </span>
        </div>
        <span className='min-w-0 flex-1 text-right text-xs leading-4 text-[#1F1F1F] dark:text-white'>
          {reviews}
        </span>
      </section>

      {/* Why this course */}
      <section className='flex flex-col overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
        <div className='flex h-16 items-center gap-7 px-6 py-2'>
          <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
            Why this course
          </h2>
        </div>
        <div className='grid grid-cols-1 gap-y-2 rounded-[28px] bg-[#FAFAFA] px-3 py-4 sm:grid-cols-2 dark:bg-[#141414]'>
          {WHY_THIS_COURSE.map((item) => (
            <div
              key={item.title}
              className='flex min-h-[70px] items-center gap-2 rounded-2xl px-3 py-4'
            >
              <div className='flex flex-col gap-0.5'>
                <span className='flex items-center gap-1 text-sm leading-5 text-black dark:text-white'>
                  <item.icon className='size-4 shrink-0' strokeWidth={1.2} />
                  {item.title}
                </span>
                <span className='pl-3 text-xs leading-4 font-medium text-[#767676]'>
                  {item.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className='flex items-center gap-4 px-6 py-2 pr-2'>
          <div className='flex min-w-0 flex-1 flex-col justify-center gap-1'>
            <span className='text-xs leading-4 font-medium text-[#757575]'>
              Last watched
            </span>
            <span className='text-sm leading-5 text-black dark:text-white'>
              Module 1 . Lesson 2
            </span>
          </div>
          <button
            type='button'
            onClick={onResumeWatchingClick}
            className='flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#95FF00] px-6 py-3 text-xs leading-4 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
          >
            <svg
              width='14'
              height='14'
              viewBox='0 0 14 14'
              fill='none'
              aria-hidden='true'
            >
              <path
                d='M3.5 2.5L10.5 7L3.5 11.5V2.5Z'
                stroke='#1F1F1F'
                strokeWidth={1.2}
                strokeLinejoin='round'
              />
            </svg>
            Resume Watching
          </button>
        </div>
      </section>

      <TagCard title='What you’ll gain' tags={COURSE_GAINS} />
      <TagCard title='Requirements' tags={COURSE_REQUIREMENTS} />

      {/* Tools */}
      <section className='flex flex-col overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
        <div className='flex h-16 items-center gap-7 px-6 py-2'>
          <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
            Tools you’ll use
          </h2>
        </div>
        <div className='flex flex-wrap items-center gap-6 px-5 pb-5'>
          {COURSE_TOOLS.map((tool) => (
            <span
              key={tool.name}
              className='flex items-center gap-2 text-xs leading-4 text-[#1F1F1F] dark:text-white'
            >
              <img
                src={tool.icon}
                alt=''
                width={24}
                height={24}
                className='size-6 shrink-0 rounded-full object-cover'
              />
              {tool.name}
            </span>
          ))}
        </div>
      </section>

      <CertificationCard />
    </>
  )
}

function TagCard({ title, tags }: { title: string; tags: string[] }) {
  return (
    <section className='flex flex-col overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
      <div className='flex h-16 items-center gap-7 px-6 py-2'>
        <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
          {title}
        </h2>
      </div>
      <div className='flex flex-wrap gap-3 px-5 pb-5'>
        {tags.map((tag) => (
          <span
            key={tag}
            className='inline-flex h-5 items-center rounded-full border-2 border-white bg-[#F5F5F5] px-2 py-0.5 text-xs leading-4 text-[#1F1F1F] dark:border-[#0A0A0A] dark:bg-[#141414] dark:text-white'
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  )
}

function CertificationCard() {
  return (
    <section className='relative overflow-hidden rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
      <img
        src='/icons/cert-decor-pink-sm.svg'
        alt=''
        width={18}
        height={26}
        className='pointer-events-none absolute top-4 right-[27px] z-10 select-none'
      />
      <img
        src='/icons/cert-decor-orange-sm.svg'
        alt=''
        width={39}
        height={42}
        className='pointer-events-none absolute -top-3.5 right-[28px] z-10 select-none'
      />
      <div className='relative flex flex-col overflow-hidden rounded-[28px] bg-[#FAFAFA] dark:bg-[#141414]'>
        <img
          src='/icons/cert-decor-orange-blob.svg'
          alt=''
          width={50}
          height={49}
          className='pointer-events-none absolute -bottom-3 -left-[11px] select-none'
        />
        <img
          src='/icons/cert-decor-pink-blob.svg'
          alt=''
          width={51}
          height={42}
          className='pointer-events-none absolute -right-px -bottom-2 select-none'
        />
        <img
          src='/icons/cert-ribbon.svg'
          alt=''
          width={28}
          height={29}
          className='pointer-events-none absolute top-[22px] left-[179px] z-10 select-none'
        />
        <div className='relative z-10 flex h-16 items-center gap-7 px-6 py-2'>
          <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
            Certification
          </h2>
        </div>
        <div className='relative z-10 px-5 pb-5'>
          <p className='text-sm leading-5 font-medium text-[#757575]'>
            You’ll receive a verified certificate upon completing all modules,
            assignments, and the final project.
          </p>
        </div>
      </div>
    </section>
  )
}

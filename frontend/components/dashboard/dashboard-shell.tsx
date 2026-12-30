'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import TopBar from '@/components/shared/top-bar'
import WorkspaceHeader from '@/components/layout/workspace-header'
import WorkspaceSidebar from '@/components/dashboard/workspace-sidebar'
import MobileStreakScoreCards from '@/components/dashboard/mobile-streak-score-cards'
import StatsRow from '@/components/dashboard/stats-row'
import ContinueLearningCard from '@/components/dashboard/continue-learning-card'
import UpcomingLivesCard from '@/components/dashboard/upcoming-lives-card'
import StudentProfileCard from '@/components/dashboard/student-profile-card'
import SkillsCard from '@/components/dashboard/skills-card'
import LessonsChartCard from '@/components/dashboard/lessons-chart-card'
import CompetenciesCard from '@/components/dashboard/competencies-card'
import LearningHourCard from '@/components/dashboard/learning-hour-card'
import MyCoursesCard, {
  type MyCourseItem,
} from '@/components/dashboard/my-courses-card'
import CompletedCoursesCard, {
  type CompletedCourseItem,
} from '@/components/dashboard/completed-courses-card'
import EditProfileModal from '@/components/dashboard/edit-profile-modal'
import {
  listMyCertificates,
  type ApiIssuedCertificate,
} from '@/lib/api/certificates'
import { listAllCourses, type ApiCourse } from '@/lib/api/courses'
import {
  extractSessionUser,
  isAdminUser,
  type SessionUser,
} from '@/lib/auth/user'

export type CurrentUser = SessionUser

const DEFAULT_AVATAR_SRC = '/images/figma/user-avatar.jpg'

export default function DashboardShell() {
  const router = useRouter()
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [courses, setCourses] = useState<ApiCourse[] | null>(null)
  const [certificates, setCertificates] = useState<ApiIssuedCertificate[] | null>(
    null
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false)

  useEffect(() => {
    let cancelled = false

    const loadProfile = async () => {
      try {
        // Same-origin proxy: auth cookies are attached automatically and
        // expired access tokens are refreshed server-side.
        const res = await fetch('/api/backend/v1/auth/me/', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        })
        if (res.status === 401 || res.status === 403) {
          window.location.replace('/login')
          return
        }
        if (!res.ok) return
        const data: unknown = await res.json()
        const parsed = extractSessionUser(data)
        if (!cancelled && parsed) {
          setUser(parsed)
        }
      } catch {
        // Keep fallback UI on transient network errors
      }
    }

    // Public catalogue (`GET /v1/course/list/`).
    listAllCourses()
      .then((items) => {
        if (!cancelled) setCourses(items)
      })
      .catch(() => {
        // Keep the built-in demo cards when the catalogue is unavailable.
      })

    // Certificates issued to the signed-in user (`GET /v1/certificate/issued/my/`).
    listMyCertificates()
      .then((items) => {
        if (!cancelled) setCertificates(items)
      })
      .catch(() => {
        // Keep the built-in demo cards when certificates cannot be loaded.
      })

    void loadProfile()

    return () => {
      cancelled = true
    }
  }, [])

  const courseItems: MyCourseItem[] | undefined =
    courses && courses.length > 0
      ? courses.map((course) => ({
          id: course.slug,
          lessonLabel: course.featured ? 'Featured course' : 'Course',
          courseTitle: course.title ?? course.slug,
          statusBadge: 'Not started',
          tone: 'just-started',
          progressPercent: 0,
          thumbnailUrl: course.picture ?? undefined,
          statusGroup: 'Active',
        }))
      : undefined

  const completedItems: CompletedCourseItem[] | undefined =
    certificates && certificates.length > 0
      ? certificates.map((item) => ({
          id: String(item.id),
          title: item.certificate?.title ?? 'Certificate',
          tags:
            item.score !== null && item.score !== undefined
              ? [`Score ${item.score}%`]
              : ['Certificate'],
          durationLabel: item.verification_code,
          completedLabel: `Issued ${new Date(item.issued_at).toLocaleDateString(
            'en-US',
            { month: 'short', day: 'numeric', year: 'numeric' }
          )}`,
          bannerUrl: item.certificate?.picture ?? undefined,
        }))
      : undefined

  const handleSelectCertificate = (course: CompletedCourseItem) => {
    const cert = certificates?.find((item) => String(item.id) === course.id)
    if (cert?.pdf_url) {
      window.open(cert.pdf_url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout/', {
        method: 'POST',
        credentials: 'same-origin',
      })
    } finally {
      window.location.replace('/login')
    }
  }

  const displayFirstName = user?.first_name?.trim() || 'Student'
  const fullDisplayName = [user?.first_name?.trim(), user?.last_name?.trim()]
    .filter(Boolean)
    .join(' ')
  const isAdmin = isAdminUser(user)

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] dark:bg-[#141414] p-4 sm:p-6 lg:p-8'>
      <div className='max-w-[90rem] mx-auto flex flex-col gap-5 max-md:gap-2'>
        {/* Mobile header (Figma mobile frames) */}
        <div className='md:hidden'>
          <WorkspaceHeader
            firstName={displayFirstName}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onMenuClick={() => setIsSidebarOpen(true)}
          />
        </div>

        {/* Desktop header */}
        <div className='max-md:hidden'>
          <TopBar
            firstName={displayFirstName}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onMenuClick={() => setIsSidebarOpen(true)}
          />
        </div>

        {/* Row 1: KPI Strip + Continue Learning + Upcoming Lives | Student Profile */}
        <div className='grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch max-md:contents'>
          <div className='xl:col-span-8 flex flex-col gap-5 max-md:contents'>
            <div className='md:contents max-md:hidden'>
              <StatsRow
                totalCourses={courses ? courses.length : undefined}
                certificates={certificates ? certificates.length : undefined}
              />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 max-md:contents'>
              <div className='md:contents max-md:order-1'>
                <ContinueLearningCard
                  id='continue-learning'
                  courseTitle={
                    courses && courses.length > 0
                      ? (courses[0].title ?? undefined)
                      : undefined
                  }
                />
              </div>
              <div className='md:contents max-md:order-5'>
                <UpcomingLivesCard id='upcoming-lives' />
              </div>
            </div>
          </div>

          <div className='xl:col-span-4 max-md:contents'>
            <div className='md:contents max-md:order-3'>
              <StudentProfileCard
                fullName={fullDisplayName || undefined}
                bio={user?.bio}
                avatarUrl={user?.avatar || DEFAULT_AVATAR_SRC}
                onEditClick={() => setIsEditOpen(true)}
              />
            </div>
          </div>
        </div>

        {/* Row 2: Skills + Lessons Chart | Core Competencies | Learning Hour */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch max-md:contents'>
          <div className='lg:col-span-3 flex flex-col gap-5 max-md:contents'>
            <div className='md:contents max-md:hidden'>
              <SkillsCard />
            </div>
            <div className='md:contents max-md:order-7'>
              <LessonsChartCard />
            </div>
          </div>

          <div className='lg:col-span-5 max-md:contents'>
            <div className='md:contents max-md:hidden'>
              <CompetenciesCard />
            </div>
          </div>

          <div className='lg:col-span-4 max-md:contents'>
            <div className='md:contents max-md:order-2'>
              <LearningHourCard />
            </div>
          </div>
        </div>

        {/* Row 3: My Courses | Completed Courses */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch max-md:contents'>
          <div className='lg:col-span-8 max-md:contents'>
            <div className='md:contents max-md:order-4'>
              <MyCoursesCard
                id='my-courses'
                courses={courseItems}
                onCourseClick={(course) =>
                  router.push(`/courses/${encodeURIComponent(course.id)}`)
                }
              />
            </div>
          </div>
          <div className='lg:col-span-4 max-md:contents'>
            <div className='md:contents max-md:hidden'>
              <CompletedCoursesCard
                id='certificates'
                items={completedItems}
                onSelectCourse={handleSelectCertificate}
              />
            </div>
          </div>
        </div>

        {/* Mobile-only Day Streak + Avg. Score pair */}
        <div className='max-md:order-6 md:hidden'>
          <MobileStreakScoreCards />
        </div>
      </div>

      <WorkspaceSidebar
        open={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isAdmin={isAdmin}
        userName={fullDisplayName || displayFirstName}
        userEmail={user?.email}
        avatarUrl={user?.avatar || DEFAULT_AVATAR_SRC}
        onLogoutClick={() => void handleLogout()}
      />

      <EditProfileModal
        open={isEditOpen}
        profile={user}
        onClose={() => setIsEditOpen(false)}
        onSaved={(updated) =>
          setUser((prev) => ({
            ...prev,
            first_name: updated.first_name ?? prev?.first_name,
            last_name: updated.last_name ?? prev?.last_name,
            email: updated.email ?? prev?.email,
            bio: updated.bio ?? prev?.bio,
            avatar: updated.avatar ?? prev?.avatar,
          }))
        }
      />
    </main>
  )
}
'use client'

import { useEffect, useState } from 'react'
import TopBar from '@/components/shared/top-bar'
import WorkspaceSidebar from '@/components/dashboard/workspace-sidebar'
import StatsRow from '@/components/dashboard/stats-row'
import ContinueLearningCard from '@/components/dashboard/continue-learning-card'
import UpcomingLivesCard from '@/components/dashboard/upcoming-lives-card'
import StudentProfileCard from '@/components/dashboard/student-profile-card'
import SkillsCard from '@/components/dashboard/skills-card'
import LessonsChartCard from '@/components/dashboard/lessons-chart-card'
import CompetenciesCard from '@/components/dashboard/competencies-card'
import LearningHourCard from '@/components/dashboard/learning-hour-card'
import MyCoursesCard from '@/components/dashboard/my-courses-card'
import CompletedCoursesCard from '@/components/dashboard/completed-courses-card'
import EditProfileModal from '@/components/dashboard/edit-profile-modal'

export interface CurrentUser {
  first_name?: string
  last_name?: string
  email?: string
  bio?: string
  avatar?: string
}

const AUTH_STORAGE_EVENT = 'rota-auth-storage'
const DEFAULT_AVATAR_SRC = '/avatar.jpg'

function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  return (
    localStorage.getItem('access_token') ||
    localStorage.getItem('access') ||
    localStorage.getItem('token')
  )
}

function clearAuthAndNotify() {
  if (typeof window === 'undefined') return
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('access')
  localStorage.removeItem('refresh')
  localStorage.removeItem('token')
  window.dispatchEvent(new Event(AUTH_STORAGE_EVENT))
}

function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim()
  if (!raw) return ''
  return raw.replace(/\/+$/, '').replace(/\/api$/, '')
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0
    ? value.trim()
    : undefined
}

function extractUser(raw: unknown): CurrentUser | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>

  const nestedUser =
    obj.user && typeof obj.user === 'object'
      ? (obj.user as Record<string, unknown>)
      : null
  const nestedData =
    obj.data && typeof obj.data === 'object'
      ? (obj.data as Record<string, unknown>)
      : null
  const nestedDataUser =
    nestedData?.user && typeof nestedData.user === 'object'
      ? (nestedData.user as Record<string, unknown>)
      : null

  const candidate = nestedDataUser ?? nestedUser ?? nestedData ?? obj

  const firstName =
    asString(candidate.first_name) ?? asString(candidate.firstName)
  const lastName =
    asString(candidate.last_name) ?? asString(candidate.lastName)
  const fullName =
    asString(candidate.full_name) ??
    asString(candidate.fullName) ??
    asString(candidate.name)

  let resolvedFirst = firstName
  let resolvedLast = lastName

  if (!resolvedFirst && fullName) {
    const parts = fullName.split(/\s+/).filter(Boolean)
    resolvedFirst = parts[0]
    if (!resolvedLast && parts.length > 1) {
      resolvedLast = parts.slice(1).join(' ')
    }
  }

  return {
    first_name: resolvedFirst,
    last_name: resolvedLast,
    email: asString(candidate.email),
    bio: asString(candidate.bio),
    avatar:
      asString(candidate.avatar) ??
      asString(candidate.avatar_url) ??
      asString(candidate.profile_image),
  }
}

export default function DashboardShell() {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [fetchedForToken, setFetchedForToken] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false)

  const baseUrl = getApiBaseUrl()
  const token = getAccessToken()

  useEffect(() => {
    if (!token) {
      queueMicrotask(() => {
        clearAuthAndNotify()
        setFetchedForToken('__none__')
      })
      return
    }

    let cancelled = false

    fetch(`${baseUrl}/api/v1/auth/me/`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          clearAuthAndNotify()
          return null
        }
        if (!res.ok) return null
        return res.json()
      })
      .then((data) => {
        const parsed = extractUser(data)
        if (!cancelled && parsed) {
          setUser(parsed)
        }
      })
      .catch(() => {
        // Keep fallback UI on transient network errors
      })
      .finally(() => {
        if (!cancelled) {
          setFetchedForToken(token)
        }
      })

    return () => {
      cancelled = true
    }
  }, [baseUrl, token])

  const isLoadingUser = Boolean(token) && fetchedForToken !== token
  const displayFirstName = user?.first_name?.trim() || 'Student'
  const fullDisplayName = [user?.first_name?.trim(), user?.last_name?.trim()]
    .filter(Boolean)
    .join(' ')

  return (
    <main className='min-h-screen w-full bg-[#F5F5F5] dark:bg-[#141414] p-4 sm:p-6 lg:p-8'>
      <div className='max-w-[90rem] mx-auto flex flex-col gap-5'>
        <TopBar
          firstName={displayFirstName}
          isLoading={isLoadingUser}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Row 1: KPI Strip + Continue Learning + Upcoming Lives | Student Profile */}
        <div className='grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch'>
          <div className='xl:col-span-8 flex flex-col gap-5'>
            <StatsRow />
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5 flex-1'>
              <ContinueLearningCard />
              <UpcomingLivesCard />
            </div>
          </div>

          <div className='xl:col-span-4'>
            <StudentProfileCard
              name={fullDisplayName || undefined}
              bio={user?.bio}
              avatarUrl={user?.avatar || DEFAULT_AVATAR_SRC}
              onEditClick={() => setIsEditOpen(true)}
            />
          </div>
        </div>

        {/* Row 2: Skills + Lessons Chart | Core Competencies | Learning Hour */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch'>
          <div className='lg:col-span-3 flex flex-col gap-5'>
            <SkillsCard />
            <LessonsChartCard />
          </div>

          <div className='lg:col-span-5'>
            <CompetenciesCard />
          </div>

          <div className='lg:col-span-4'>
            <LearningHourCard />
          </div>
        </div>

        {/* Row 3: My Courses | Completed Courses */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch'>
          <div className='lg:col-span-8'>
            <MyCoursesCard />
          </div>
          <div className='lg:col-span-4'>
            <CompletedCoursesCard />
          </div>
        </div>
      </div>

      <WorkspaceSidebar
        open={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userName={fullDisplayName || displayFirstName}
        userEmail={user?.email}
        avatarUrl={user?.avatar || DEFAULT_AVATAR_SRC}
        onLogoutClick={clearAuthAndNotify}
      />

      <EditProfileModal
        open={isEditOpen}
        profile={user}
        apiBaseUrl={baseUrl}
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
/**
 * Sidebar navigation map. Every item points to an existing route:
 * - student links either open a workspace page or a section on the dashboard;
 * - admin links open admin pages (unbuilt sections have placeholder routes).
 */

export interface SidebarNavItemConfig {
  id: string
  label: string
  href: string
  description?: string
}

const PROFILE_SECTION_DESCRIPTION =
  'This section will not be displayed publicly on the profile.'

/** Student workspace navigation (cards with descriptions). */
export const STUDENT_NAV_ITEMS: SidebarNavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/',
    description: PROFILE_SECTION_DESCRIPTION,
  },
  {
    id: 'my-courses',
    label: 'My Courses',
    href: '/#my-courses',
    description: PROFILE_SECTION_DESCRIPTION,
  },
  {
    id: 'live-sessions',
    label: 'Live Sessions',
    href: '/#upcoming-lives',
    description: PROFILE_SECTION_DESCRIPTION,
  },
  {
    id: 'cart',
    label: 'Cart',
    href: '/cart',
    description: 'Review your cart and complete checkout.',
  },
  {
    id: 'invoices',
    label: 'Invoices',
    href: '/payments/history',
    description: 'View your payment history and receipts.',
  },
  {
    id: 'resume-learning',
    label: 'Resume Learning',
    href: '/#continue-learning',
    description: PROFILE_SECTION_DESCRIPTION,
  },
  {
    id: 'quiz',
    label: 'Quiz',
    href: '/quiz',
    description: 'Take a quiz and test your knowledge.',
  },
  {
    id: 'quiz-review',
    label: 'Quiz Review',
    href: '/quiz/review',
    description: 'Review your quiz answers and performance.',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    href: '/#certificates',
    description: PROFILE_SECTION_DESCRIPTION,
  },
  {
    id: 'support',
    label: 'Support',
    href: '/support',
    description: PROFILE_SECTION_DESCRIPTION,
  },
]

/** Admin workspace navigation. */
export const ADMIN_NAV_ITEMS: SidebarNavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/admin' },
  { id: 'user-management', label: 'User Management', href: '/admin/users' },
  {
    id: 'activity-tracker',
    label: 'Activity Tracker',
    href: '/admin/activity',
  },
  { id: 'payments', label: 'Payments', href: '/admin/payments' },
  { id: 'support', label: 'Support', href: '/admin/support' },
  { id: 'transactions', label: 'Transactions', href: '/payments/history' },
  { id: 'asset-library', label: 'Asset Library', href: '/admin/assets' },
  { id: 'live-stream', label: 'Live stream', href: '/admin/live-stream' },
  { id: 'announcement', label: 'Announcement', href: '/admin/announcements' },
  { id: 'cart', label: 'Cart', href: '/cart' },
  { id: 'course', label: 'Course', href: '/courses/uiux-product-design' },
  { id: 'checkout', label: 'Checkout', href: '/checkout/verified' },
  { id: 'quiz', label: 'Quiz', href: '/quiz' },
  { id: 'quiz-review', label: 'Quiz Review', href: '/quiz/review' },
]

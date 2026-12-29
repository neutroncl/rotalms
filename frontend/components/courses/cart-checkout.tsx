'use client'

import { useState } from 'react'
import {
  ArrowRight,
  ChevronRight,
  Clock,
  CreditCard,
  MoreVertical,
  Plus,
  Star,
  User,
  Users,
  Trash,
  Wallet,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import AdminSidebar, {
  DEFAULT_ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/components/layout/admin-sidebar'
import WorkspaceHeader from '@/components/layout/workspace-header'

import AddCardModal, { type NewCardDetails } from './add-card-modal'
import CryptoPaymentModal from './crypto-payment-modal'

export type PaymentMethodTab = 'cart' | 'crypto'

export type CartModal = 'add-card' | 'crypto-qr'

export interface CartCourse {
  id: string
  title: string
  instructor: string
  duration: string
  learners: string
  rating: string
  reviews: string
  oldPrice: string
  discount: string
  price: string
  image: string
}

export const DEFAULT_CART_COURSES: CartCourse[] = [
  {
    id: 'uiux-product-design',
    title: 'UI/UX Product Design From Zero to Pro',
    instructor: 'Ali Rezaei',
    duration: '8-week program',
    learners: '5000+ learners',
    rating: '4.8',
    reviews: 'from 98,840 reviews of courses',
    oldPrice: '$129',
    discount: '-12%',
    price: '$79,00',
    image: '/images/figma/course-uiux.jpg',
  },
  {
    id: 'mastering-mobile-app-design',
    title: 'Mastering Mobile App Design',
    instructor: 'Sara Johnson',
    duration: '6-week program',
    learners: '3500+ learners',
    rating: '4.6',
    reviews: 'from 76,320 reviews of courses',
    oldPrice: '$99',
    discount: '-15%',
    price: '$84,15',
    image: '/images/figma/course-uiux.jpg',
  },
  {
    id: 'advanced-ux-strategies',
    title: 'Advanced UX Strategies',
    instructor: 'James Thompson',
    duration: '10-week program',
    learners: '7200+ learners',
    rating: '4.9',
    reviews: 'from 112,540 reviews of courses',
    oldPrice: '$149',
    discount: '-20%',
    price: '$119,20',
    image: '/images/figma/course-uiux.jpg',
  },
]

export interface CryptocurrencyOption {
  id: string
  name: string
  ticker: string
  icon: string
}

export const DEFAULT_CRYPTOCURRENCIES: CryptocurrencyOption[] = [
  { id: 'bitcoin', name: 'Bitcoin', ticker: 'BTC', icon: '/icons/crypto-bitcoin.svg' },
  { id: 'ethereum', name: 'Ethereum', ticker: 'ETH', icon: '/icons/crypto-ethereum.svg' },
  { id: 'tether', name: 'Tether', ticker: 'USDT', icon: '/icons/crypto-tether.svg' },
  {
    id: 'paypal-usd',
    name: 'Paypal USD',
    ticker: 'PYYSD',
    icon: '/icons/crypto-paypal-usd.svg',
  },
]

export interface WalletOption {
  id: string
  name: string
  subtitle?: string
  icon: string
  iconClassName?: string
}

export const DEFAULT_WALLETS: WalletOption[] = [
  {
    id: 'coinbase',
    name: 'Coinbase',
    icon: '/images/figma/pay-coinbase.png',
  },
  {
    id: 'crypto-com',
    name: 'Crypto.com',
    icon: '/images/figma/pay-cryptocom.png',
  },
  {
    id: 'binance-pay',
    name: 'Binance pay',
    subtitle: 'BTC',
    icon: '/icons/crypto-binance.svg',
  },
]

export interface SavedCard {
  id: string
  brand: 'mastercard' | 'visa'
  number: string
  expiry: string
}

export const DEFAULT_SAVED_CARDS: SavedCard[] = [
  { id: 'card-1', brand: 'mastercard', number: '6037 9975\n9598 3090', expiry: '09/24' },
  { id: 'card-2', brand: 'visa', number: '6037 9975\n9598 3090', expiry: '09/24' },
  { id: 'card-3', brand: 'visa', number: '6037 9975\n9598 3090', expiry: '09/24' },
]

export interface CartTotals {
  subtotal: string
  vat: string
  discount: string
  discountCode: string
  total: string
}

const DEFAULT_TOTALS: CartTotals = {
  subtotal: '$345.00',
  vat: '$53.65',
  discount: '$62.65',
  discountCode: '-',
  total: '$345',
}

export interface CartCheckoutProps {
  firstName?: string
  userName?: string
  userEmail?: string
  avatarUrl?: string
  navItems?: AdminNavItem[]
  courses?: CartCourse[]
  totals?: CartTotals
  defaultMethod?: PaymentMethodTab
  defaultModal?: CartModal | null
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  onSearchChange?: (value: string) => void
  onNotificationsClick?: () => void
  onSettingsClick?: () => void
  onRemoveCourse?: (course: CartCourse) => void
  onExploreMoreClick?: () => void
  onProceedToCheckout?: () => void
  onOpenWallet?: () => void
  onSubmitCard?: (details: NewCardDetails) => void
  onLogoutClick?: () => void
}

/**
 * Cart & crypto checkout page from Figma frame 6:76151, with the saved-card
 * "Cart" tab and the add-card / crypto QR modals (6:76802, 6:76830, 6:76371).
 */
export default function CartCheckout({
  firstName = 'Hossein',
  userName = 'Mohammad Hossein Valizadeh',
  userEmail = 'm.hoseyn.gm@gmail.com',
  avatarUrl = '/images/figma/user-avatar.jpg',
  navItems = DEFAULT_ADMIN_NAV_ITEMS,
  courses = DEFAULT_CART_COURSES,
  totals = DEFAULT_TOTALS,
  defaultMethod = 'crypto',
  defaultModal = null,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  onSearchChange,
  onNotificationsClick,
  onSettingsClick,
  onRemoveCourse,
  onExploreMoreClick,
  onProceedToCheckout,
  onOpenWallet,
  onSubmitCard,
  onLogoutClick,
}: CartCheckoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartCourses, setCartCourses] = useState(courses)
  const [method, setMethod] = useState<PaymentMethodTab>(defaultMethod)
  const [discountCode, setDiscountCode] = useState('')
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<CartModal | null>(defaultModal)

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open)
    onSidebarOpenChange?.(open)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange?.(value)
  }

  const handleRemoveCourse = (course: CartCourse) => {
    setCartCourses((current) => current.filter((item) => item.id !== course.id))
    onRemoveCourse?.(course)
  }

  const handleProceed = () => {
    if (method === 'crypto') {
      setActiveModal('crypto-qr')
    }
    onProceedToCheckout?.()
  }

  const handleSubmitCard = (details: NewCardDetails) => {
    onSubmitCard?.(details)
    setActiveModal(null)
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
            {/* Cart card */}
            <section className='flex flex-col rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
              <div className='flex h-16 items-center justify-between gap-7 px-6 py-2'>
                <h1 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                  Cart
                </h1>
                <div className='flex shrink-0 items-center gap-1'>
                  <span className='font-numeric text-base leading-[15.4px] tracking-[-0.48px] text-[#1E1E1E] dark:text-white'>
                    {cartCourses.length}
                  </span>
                  <span className='text-xs leading-4 font-medium text-[#757575]'>
                    Course in your Cart
                  </span>
                </div>
              </div>

              <div className='flex flex-col gap-4 px-4 sm:px-8'>
                {cartCourses.map((course, index) => (
                  <div key={course.id} className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6'>
                      <img
                        src={course.image}
                        alt=''
                        width={154}
                        height={79}
                        className='h-[119px] w-full shrink-0 rounded-lg object-cover sm:h-[79px] sm:w-[154px]'
                      />

                      <div className='flex min-w-0 flex-1 flex-col gap-4'>
                        <div className='flex flex-col'>
                          <div className='flex flex-wrap items-center gap-2'>
                            <span className='flex items-center gap-0.5'>
                              <Star
                                className='h-[15px] w-4 shrink-0 fill-[#FE9B0E] text-[#FE9B0E]'
                                strokeWidth={0}
                              />
                              <span className='text-xs leading-4 font-medium text-[#FE9B0E]'>
                                {course.rating}
                              </span>
                            </span>
                            <span className='text-xs leading-4 font-medium text-[#757575]'>
                              {course.reviews}
                            </span>
                          </div>
                          <h2 className='text-xl leading-6 font-normal text-black dark:text-white'>
                            {course.title}
                          </h2>
                        </div>

                        <div className='flex flex-wrap items-center gap-x-6 gap-y-1 text-xs leading-4 font-medium text-[#757575]'>
                          <span className='flex items-center gap-1'>
                            <User className='size-3.5 shrink-0' strokeWidth={1.2} />
                            {course.instructor}
                          </span>
                          <span className='flex items-center gap-1'>
                            <Clock className='size-3.5 shrink-0' strokeWidth={1.2} />
                            {course.duration}
                          </span>
                          <span className='flex items-center gap-1'>
                            <Users className='size-3.5 shrink-0' strokeWidth={1.2} />
                            {course.learners}
                          </span>
                        </div>
                      </div>

                      <div className='flex shrink-0 items-center gap-4 sm:gap-6'>
                        <div className='flex flex-col items-end gap-2'>
                          <div className='flex items-center gap-1'>
                            <span className='font-numeric text-xs leading-[11.6px] tracking-[-0.36px] text-[#1E1E1E] opacity-50 dark:text-white'>
                              {course.oldPrice}
                            </span>
                            <span className='inline-flex h-4 items-center rounded-[10px] border border-white bg-[#F65355] px-1.5 text-[10px] leading-[15px] font-bold text-white'>
                              {course.discount}
                            </span>
                          </div>
                          <span className='font-numeric text-2xl leading-[23.2px] tracking-[-0.72px] text-[#1E1E1E] dark:text-white'>
                            {course.price}
                          </span>
                        </div>

                        <button
                          type='button'
                          aria-label={`Remove ${course.title} from cart`}
                          onClick={() => handleRemoveCourse(course)}
                          className='flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#EFEFEF] text-black transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                        >
                          <Trash className='size-4' strokeWidth={1.2} />
                        </button>
                      </div>
                    </div>

                    {index < cartCourses.length - 1 && (
                      <div className='h-px w-full bg-[#EFEFEF] dark:bg-white/[0.06]' />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Method card */}
            <section className='flex flex-col rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
              <div className='flex flex-wrap items-center justify-between gap-4 px-6 py-2 sm:h-16 sm:flex-nowrap'>
                <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                  Payment Method
                </h2>

                <div
                  role='tablist'
                  aria-label='Payment method'
                  className='flex items-center rounded-full border border-[#EFEFEF] bg-[#F5F5F5] p-1 dark:border-white/[0.08] dark:bg-[#141414]'
                >
                  <button
                    type='button'
                    role='tab'
                    aria-selected={method === 'cart'}
                    onClick={() => setMethod('cart')}
                    className={cn(
                      'flex h-8 cursor-pointer items-center justify-center gap-1 rounded-[105px] px-8 py-2 text-xs leading-4 font-medium transition-colors',
                      method === 'cart'
                        ? 'bg-[#1F1F1F] text-white'
                        : 'text-[#CACACA] hover:text-[#757575]'
                    )}
                  >
                    <CreditCard className='size-3.5 shrink-0' strokeWidth={1.2} />
                    Cart
                  </button>
                  <button
                    type='button'
                    role='tab'
                    aria-selected={method === 'crypto'}
                    onClick={() => setMethod('crypto')}
                    className={cn(
                      'flex h-8 cursor-pointer items-center justify-center gap-1 rounded-[105px] px-8 py-2 text-xs leading-4 font-medium transition-colors',
                      method === 'crypto'
                        ? 'bg-[#1F1F1F] text-white'
                        : 'text-[#CACACA] hover:text-[#757575]'
                    )}
                  >
                    <Wallet className='size-3.5 shrink-0' strokeWidth={1.2} />
                    Crypto
                  </button>
                </div>
              </div>

              {method === 'crypto' ? (
                <>
                  <div className='flex flex-col gap-2 p-6'>
                    <p className='text-xs leading-4 font-medium text-[#757575]'>
                      Select a Cryptocurrency
                    </p>
                    <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4'>
                      {DEFAULT_CRYPTOCURRENCIES.map((crypto) => (
                        <button
                          key={crypto.id}
                          type='button'
                          onClick={() => setActiveModal('crypto-qr')}
                          className='flex h-[60px] cursor-pointer items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-3 text-left transition-colors hover:bg-[#F3F3F3] dark:bg-[#141414] dark:hover:bg-white/[0.06]'
                        >
                          <img
                            src={crypto.icon}
                            alt=''
                            width={24}
                            height={24}
                            className='size-6 shrink-0 rounded-full'
                          />
                          <span className='flex min-w-0 flex-1 flex-col'>
                            <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                              {crypto.name}
                            </span>
                            <span className='truncate text-xs leading-4 text-[#767676]'>
                              {crypto.ticker}
                            </span>
                          </span>
                          <ChevronRight
                            className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
                            strokeWidth={1}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className='flex flex-col gap-2 px-6 pb-6'>
                    <p className='text-xs leading-4 font-medium text-[#757575]'>
                      Or Pay with
                    </p>
                    <div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
                      {DEFAULT_WALLETS.map((wallet) => (
                        <button
                          key={wallet.id}
                          type='button'
                          onClick={() => setActiveModal('crypto-qr')}
                          className='flex h-12 cursor-pointer items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-3 text-left transition-colors hover:bg-[#F3F3F3] dark:bg-[#141414] dark:hover:bg-white/[0.06]'
                        >
                          <img
                            src={wallet.icon}
                            alt=''
                            width={24}
                            height={24}
                            className='size-6 shrink-0 rounded-full object-cover'
                          />
                          <span className='flex min-w-0 flex-1 flex-col'>
                            <span className='truncate text-sm leading-5 text-[#1F1F1F] dark:text-white'>
                              {wallet.name}
                            </span>
                            {wallet.subtitle && (
                              <span className='truncate text-xs leading-4 text-[#767676]'>
                                {wallet.subtitle}
                              </span>
                            )}
                          </span>
                          <ChevronRight
                            className='size-6 shrink-0 text-[#1F1F1F] dark:text-white'
                            strokeWidth={1}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className='flex flex-col gap-4 p-6'>
                  <div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
                    {DEFAULT_SAVED_CARDS.map((card) => (
                      <SavedCardTile
                        key={card.id}
                        card={card}
                        selected={selectedCardId === card.id}
                        onSelect={() => setSelectedCardId(card.id)}
                      />
                    ))}
                  </div>
                  <button
                    type='button'
                    onClick={() => setActiveModal('add-card')}
                    className='flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#CACACA] text-sm leading-5 font-medium text-[#1F1F1F] transition-colors hover:bg-[#FAFAFA] dark:border-white/20 dark:text-white dark:hover:bg-white/[0.04]'
                  >
                    <Plus className='size-4 shrink-0' strokeWidth={1.5} />
                    Add card
                  </button>
                </div>
              )}
            </section>
          </div>

          {/* Right column */}
          <div className='flex min-w-0 flex-col gap-2'>
            {/* Discount card */}
            <section className='flex flex-col rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
              <div className='flex h-16 items-center justify-between gap-7 px-6 py-2'>
                <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                  Discount
                </h2>
                <span className='text-xs leading-4 font-medium text-[#757575]'>
                  {cartCourses.length} Courses
                </span>
              </div>
              <div className='flex flex-col gap-3 px-6 pb-6'>
                <div className='flex h-[52px] w-full items-center gap-4 rounded-xl border border-[#EFEFEF] bg-white px-4 py-4 dark:border-white/[0.08] dark:bg-transparent'>
                  <input
                    value={discountCode}
                    onChange={(event) => setDiscountCode(event.target.value)}
                    placeholder='Discount Code'
                    aria-label='Discount Code'
                    className='h-full min-w-0 flex-1 bg-transparent text-sm leading-6 font-medium text-[#1E1E1E] outline-none placeholder:text-[#CACACA] dark:text-white'
                  />
                  <button
                    type='button'
                    className='shrink-0 cursor-pointer text-xs leading-4 font-medium text-[#1E1E1E] dark:text-white'
                  >
                    Apply
                  </button>
                </div>
              </div>
            </section>

            {/* Billing Summary card */}
            <section className='flex flex-col rounded-[32px] bg-white p-1 dark:bg-[#0A0A0A]'>
              <div className='flex h-16 items-center justify-between gap-7 px-6 py-2'>
                <h2 className='text-2xl leading-8 font-normal text-black dark:text-white'>
                  Billing Summary
                </h2>
                <span className='text-xs leading-4 font-medium text-[#757575]'>
                  {cartCourses.length} Courses
                </span>
              </div>

              <div className='px-6'>
                <div className='flex flex-col gap-3 rounded-[28px] bg-[#FAFAFA] px-3 py-4 dark:bg-[#141414]'>
                  <BillingRow label='Subtotal' value={totals.subtotal} />
                  <BillingRow label='VAT (9%)' value={totals.vat} />
                  <BillingRow label='Discount' value={totals.discount} />
                  <BillingRow
                    label='Discount Code'
                    value={totals.discountCode}
                    small
                  />
                </div>
              </div>

              <div className='flex flex-col items-center gap-3 px-6 py-5'>
                <div className='flex w-full items-center gap-2 pt-4'>
                  <span className='flex-1 text-xs leading-4 font-medium text-[#757575]'>
                    Total
                  </span>
                  <span className='font-numeric text-[32px] leading-[30.9px] tracking-[-0.96px] text-[#1E1E1E] dark:text-white'>
                    {totals.total}
                  </span>
                </div>

                <div className='flex w-full items-center gap-1'>
                  <button
                    type='button'
                    onClick={onExploreMoreClick}
                    className='flex h-12 w-[158px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EFEFEF] px-3 py-4 text-xs leading-4 font-medium whitespace-nowrap text-[#1E1E1E] transition-colors hover:bg-[#FAFAFA] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.04]'
                  >
                    Explore More
                  </button>
                  <button
                    type='button'
                    onClick={handleProceed}
                    className='flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 rounded-full bg-[#95FF00] px-3 py-4 text-xs leading-4 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
                  >
                    Proceed to checkout
                    <ArrowRight className='size-3.5 shrink-0' strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </section>

            {/* Checkout help */}
            <div className='flex h-10 items-center justify-between gap-2 px-5 py-3'>
              <span className='text-xs leading-4 font-medium text-black dark:text-white'>
                Need help with checkout?
              </span>
              <button
                type='button'
                className='flex cursor-pointer items-center justify-end gap-0 text-xs leading-4 font-medium text-black dark:text-white'
              >
                Terms of Service
                <ChevronRight className='size-4 shrink-0' strokeWidth={1.2} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AddCardModal
        open={activeModal === 'add-card'}
        onClose={() => setActiveModal(null)}
        onSubmit={handleSubmitCard}
      />

      <CryptoPaymentModal
        open={activeModal === 'crypto-qr'}
        onClose={() => setActiveModal(null)}
        total={`${totals.subtotal}  USD`}
        amountDue={`${totals.subtotal}  USDT`}
        onOpenWallet={onOpenWallet}
      />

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

function BillingRow({
  label,
  value,
  small = false,
}: {
  label: string
  value: string
  small?: boolean
}) {
  return (
    <div className='flex items-center gap-6 px-3'>
      <span className='w-[174px] flex-1 text-xs leading-4 font-medium text-[#757575]'>
        {label}
      </span>
      <span
        className={cn(
          'w-[174px] flex-1 text-right font-medium text-[#757575]',
          small ? 'text-xs leading-4' : 'text-sm leading-5'
        )}
      >
        {value}
      </span>
    </div>
  )
}

function SavedCardTile({
  card,
  selected,
  onSelect,
}: {
  card: SavedCard
  selected: boolean
  onSelect: () => void
}) {
  return (
    <div
      role='button'
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onSelect()
      }}
      className={cn(
        'relative h-[200px] cursor-pointer overflow-hidden rounded-[18px] bg-[#306BDD] text-white',
        selected && 'ring-2 ring-[#1F1F1F] ring-offset-2'
      )}
    >
      {/* Isometric line pattern panel on the right */}
      <div
        aria-hidden='true'
        className='absolute top-0 right-0 h-full w-[122px]'
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 23px, rgba(255,255,255,0.45) 23px 24px), repeating-linear-gradient(60deg, transparent 0 23px, rgba(255,255,255,0.45) 23px 24px), repeating-linear-gradient(120deg, transparent 0 23px, rgba(255,255,255,0.45) 23px 24px)',
        }}
      />

      <div className='relative flex h-full flex-col justify-between p-6'>
        <div className='flex items-start justify-between'>
          {card.brand === 'mastercard' ? (
            <span className='flex items-center'>
              <span className='size-6 rounded-full bg-[#EB001B]' />
              <span className='-ml-2.5 size-6 rounded-full bg-[#F79E1B] opacity-90' />
            </span>
          ) : (
            <span className='font-numeric text-xl leading-none tracking-[0.5px] text-[#172B85] italic [font-weight:700]'>
              VISA
            </span>
          )}
        </div>

        <p className='font-numeric text-base leading-6 tracking-[0.96px] whitespace-pre-line [font-weight:700]'>
          {card.number}
        </p>

        <span className='font-numeric text-xs leading-[11.6px] tracking-[0.48px] [font-weight:700]'>
          {card.expiry}
        </span>
      </div>

      <button
        type='button'
        aria-label='Card options'
        onClick={(event) => event.stopPropagation()}
        className='absolute top-3.5 right-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#E8E8E8] text-[#1F1F1F]'
      >
        <MoreVertical className='size-4' strokeWidth={1.8} />
      </button>
    </div>
  )
}

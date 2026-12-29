'use client'

import { useEffect, type ReactNode } from 'react'

export interface PaymentModalShellProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

/**
 * Shared 578px payment modal chrome ("Add New Card" + Paypal badge) used by the
 * add-card and crypto payment modals (Figma frames 6:76830 / 6:76371).
 */
export default function PaymentModalShell({
  open,
  onClose,
  children,
}: PaymentModalShellProps) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label='Add New Card'
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 dark:bg-black/60'
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='flex max-h-[calc(100vh-32px)] w-full max-w-[578px] flex-col overflow-y-auto rounded-[24px] bg-white p-1 text-black dark:bg-[#0A0A0A] dark:text-white'
      >
        <div className='flex h-16 shrink-0 items-center gap-4 px-6 py-2'>
          <h2 className='flex-1 text-2xl leading-8 font-normal text-black dark:text-white'>
            Add New Card
          </h2>
          <div className='flex shrink-0 items-center gap-2'>
            <span className='text-xs leading-4 font-medium text-black dark:text-white'>
              Paypal
            </span>
            <img
              src='/images/figma/pay-paypal.png'
              alt='PayPal'
              width={28}
              height={28}
              className='size-7 shrink-0 object-contain'
            />
          </div>
        </div>

        <div className='h-px w-full shrink-0 bg-[#EFEFEF] dark:bg-white/[0.08]' />

        <div className='flex flex-col items-center gap-8 px-6 py-10 sm:px-[90px] sm:py-16'>
          <div className='flex w-full max-w-[390px] flex-col items-center gap-8'>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp'
import { ChevronRight } from 'lucide-react'

interface VerifyOTPStepProps {
  code: string
  onCodeChange: (value: string) => void
  onComplete?: (code: string) => void
  onResend: () => void
  onEditEmail?: () => void
  secondsLeft: number
  error?: string | null
  disabled?: boolean
}

const OTP_LENGTH = 6

const VerifyOTPStep = ({
  code,
  onCodeChange,
  onComplete,
  onResend,
  onEditEmail,
  secondsLeft,
  error,
  disabled = false,
}: VerifyOTPStepProps) => {
  const lastSubmittedCodeRef = useRef<string | null>(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  // Clear guard when the code is edited away from the last submitted 6-digit code
  useEffect(() => {
    if (code.length < OTP_LENGTH || code !== lastSubmittedCodeRef.current) {
      if (code.length < OTP_LENGTH) {
        lastSubmittedCodeRef.current = null
      }
    }
  }, [code])

  // Auto-submit immediately when the 6th digit is entered
  useEffect(() => {
    if (disabled) return
    if (code.length !== OTP_LENGTH) return
    if (lastSubmittedCodeRef.current === code) return

    lastSubmittedCodeRef.current = code

    if (onCompleteRef.current) {
      onCompleteRef.current(code)
      return
    }

    // Fallback: submit the parent form if no explicit onComplete callback is passed
    const activeSlot = document.activeElement as HTMLElement | null
    const form = activeSlot?.closest('form') ?? document.querySelector('form')
    if (form instanceof HTMLFormElement) {
      form.requestSubmit()
    }
  }, [code, disabled])

  const mins = Math.floor(Math.max(secondsLeft, 0) / 60)
  const secs = Math.max(secondsLeft, 0) % 60
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

  const slotClass = error
    ? 'font-[family-name:var(--font-neue-machina)] h-14 w-11 sm:w-12 rounded-2xl border border-red-500 bg-white/95 dark:bg-[#111111] text-lg font-normal text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums transition max-md:h-[92px] max-md:w-[42px] max-md:rounded-full! max-md:border-[#EC2D30] max-md:text-[32px] max-md:text-[#EC2D30]'
    : 'font-[family-name:var(--font-neue-machina)] h-14 w-11 sm:w-12 rounded-2xl border border-[#E5E5E5] dark:border-white/[0.08] bg-white/95 dark:bg-[#111111] text-lg font-normal text-[#1e1e1e] dark:text-[#E0E0E0] tabular-nums focus:border-[#8CF000] transition max-md:h-[92px] max-md:w-[42px] max-md:rounded-full! max-md:text-[32px]'

  return (
    <div
      style={{ fontFamily: "var(--font-lato), 'Lato', sans-serif" }}
      className='flex flex-col w-full gap-4 font-[family-name:var(--font-lato)] text-[#1e1e1e] dark:text-[#E0E0E0] max-md:gap-[60px]'
    >
      <div className='flex flex-col items-center gap-2.5 max-md:gap-3.5'>
        <InputOTP
          maxLength={OTP_LENGTH}
          value={code}
          onChange={(val) => onCodeChange(val.replace(/\D/g, '').slice(0, OTP_LENGTH))}
          disabled={disabled}
          autoFocus
          containerClassName='w-full justify-center'
        >
          <InputOTPGroup className='gap-2 max-md:w-full max-md:justify-between max-md:gap-0'>
            <InputOTPSlot index={0} className={slotClass} />
            <InputOTPSlot index={1} className={slotClass} />
            <InputOTPSlot index={2} className={slotClass} />
            <InputOTPSlot index={3} className={slotClass} />
            <InputOTPSlot index={4} className={slotClass} />
            <InputOTPSlot index={5} className={slotClass} />
          </InputOTPGroup>
        </InputOTP>

        <div className='flex w-full items-center justify-between pt-0.5'>
          <div className='min-h-4'>
            {error ? (
              <span className='text-xs text-red-500 max-md:block max-md:max-w-[115px] max-md:text-[13px] max-md:leading-5 max-md:text-[#EC2D30]'>
                {error}
              </span>
            ) : (
              <span
                style={{
                  fontFamily:
                    "var(--font-neue-machina), var(--font-lato), sans-serif",
                }}
                className='font-[family-name:var(--font-neue-machina)] text-xs text-[#1e1e1e]/65 dark:text-[#E0E0E0]/65 tabular-nums'
              >
                {formattedTime}
              </span>
            )}
          </div>

          <button
            type='button'
            onClick={onResend}
            disabled={disabled || secondsLeft > 0}
            className='inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] dark:border-white/[0.08] bg-white/90 dark:bg-[#111111] px-3 py-1 text-xs font-medium text-[#1e1e1e] dark:text-[#E0E0E0] transition hover:bg-white dark:hover:bg-[#181818] disabled:opacity-50 cursor-pointer max-md:h-7 max-md:border-[#EFEFEF] max-md:bg-white max-md:px-3 max-md:text-xs'
          >
            <span>Resend code</span>
            <ChevronRight className='h-3.5 w-3.5' />
          </button>
        </div>
      </div>

      <div className='flex w-full items-center justify-between pt-2 text-xs max-md:pt-0 max-md:text-sm max-md:leading-5'>
        <span className='text-[#1e1e1e]/65 dark:text-[#E0E0E0]/65'>
          Wrong email?
        </span>
        <button
          type='button'
          onClick={onEditEmail}
          disabled={disabled}
          className='inline-flex items-center gap-0.5 font-medium text-[#1e1e1e] dark:text-[#E0E0E0] hover:underline disabled:opacity-50 cursor-pointer'
        >
          <span>Edit Email</span>
          <ChevronRight className='h-3.5 w-3.5' />
        </button>
      </div>
    </div>
  )
}

export default VerifyOTPStep

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp'
import { ChevronRight } from 'lucide-react'

interface VerifyOTPStepProps {
  code: string
  onCodeChange: (value: string) => void
  onResend: () => void
  onEditEmail?: () => void
  secondsLeft: number
  error?: string | null
  disabled?: boolean
}

const VerifyOTPStep = ({
  code,
  onCodeChange,
  onResend,
  onEditEmail,
  secondsLeft,
  error,
  disabled = false,
}: VerifyOTPStepProps) => {
  const mins = Math.floor(Math.max(secondsLeft, 0) / 60)
  const secs = Math.max(secondsLeft, 0) % 60
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

  const slotClass = error
    ? 'h-14 w-12 sm:w-13 rounded-2xl border border-red-500 bg-white/90 text-lg font-medium text-foreground first:rounded-2xl last:rounded-2xl'
    : 'h-14 w-12 sm:w-13 rounded-2xl border border-border/80 bg-white/90 text-lg font-medium text-foreground first:rounded-2xl last:rounded-2xl'

  return (
    <div className='flex flex-col w-full gap-4'>
      <div className='flex flex-col items-center gap-2'>
        <InputOTP
          maxLength={6}
          value={code}
          onChange={onCodeChange}
          disabled={disabled}
        >
          <InputOTPGroup className='gap-2'>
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
              <span className='text-xs text-red-500'>{error}</span>
            ) : (
              <span className='text-xs text-muted-foreground tabular-nums'>
                {formattedTime}
              </span>
            )}
          </div>

          <button
            type='button'
            onClick={onResend}
            disabled={disabled || secondsLeft > 0}
            className='inline-flex items-center gap-1 rounded-full border border-border/70 bg-white/80 px-3 py-1 text-xs font-medium text-foreground transition hover:bg-white disabled:opacity-50'
          >
            <span>Resend code</span>
            <ChevronRight className='h-3.5 w-3.5' />
          </button>
        </div>
      </div>

      <div className='flex w-full items-center justify-between pt-2 text-xs'>
        <span className='text-muted-foreground'>Wrong email?</span>
        <button
          type='button'
          onClick={onEditEmail}
          disabled={disabled}
          className='inline-flex items-center gap-0.5 font-medium text-foreground hover:underline disabled:opacity-50'
        >
          <span>Edit Email</span>
          <ChevronRight className='h-3.5 w-3.5' />
        </button>
      </div>
    </div>
  )
}

export default VerifyOTPStep
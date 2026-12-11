import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react"

interface VerifyOTPStepProps {
  code: string
  onCodeChange: (value: string) => void
  onResend: () => void
  secondsLeft: number
  disabled?: boolean
}

const VerifyOTPStep = ({
  code,
  onCodeChange,
  onResend,
  secondsLeft,
  disabled = false,
}: VerifyOTPStepProps) => {
  const formattedTime = `00:${String(Math.max(secondsLeft, 0)).padStart(2, '0')}`

  return (
    <div className="flex flex-col gap-4x items-center justify-center">
      <InputOTP
        maxLength={6}
        value={code}
        onChange={onCodeChange}
        disabled={disabled}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <div className="flex w-full items-center justify-between">
        <span className="text-xs">{formattedTime}</span>
        <Button
          type="button"
          variant='outline'
          size='sm'
          className='rounded-full'
          onClick={onResend}
          disabled={disabled || secondsLeft > 0}
        >
          Resend Code
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}

export default VerifyOTPStep
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface LoginFooterProps {
  formId?: string
  buttonText: string
  disabled?: boolean
}

const LoginFooter = ({
  formId = 'login-step-form',
  buttonText,
  disabled = false,
}: LoginFooterProps) => {
  return (
    <div className='w-full flex flex-col items-center gap-3'>
      <Button
        type='submit'
        form={formId}
        disabled={disabled}
        className='w-full h-12 rounded-full text-sm font-medium max-md:h-9 max-md:gap-1.5'
      >
        {buttonText}
        <ArrowRight className='size-4 stroke-[2] md:hidden' />
      </Button>
    </div>
  )
}

export default LoginFooter
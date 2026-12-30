import React from 'react'
import { Label } from '../ui/label'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group'
import { Mail } from 'lucide-react'
import { FormFieldIcon } from '../ui/form-field'

interface EnterEmailStepProps {
  email: string
  onEmailChange: (value: string) => void
  disabled?: boolean
}

const EnterEmailStep = ({
  email,
  onEmailChange,
  disabled = false,
}: EnterEmailStepProps) => {
  return (
    <div className='flex flex-col gap-2 w-full'>
      <Label
        htmlFor='email'
        className='text-xs font-medium text-foreground max-md:pl-6'
      >
        Email Address
      </Label>
      <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3 max-md:h-[52px] max-md:rounded-[24px] max-md:border-[#EFEFEF] max-md:bg-white max-md:pr-4 max-md:pl-3'>
        <InputGroupAddon className='mr-2'>
          <FormFieldIcon icon={Mail} />
        </InputGroupAddon>
        <InputGroupInput
          id='email'
          type='email'
          placeholder='e.g. hussein@example.com'
          value={email}
          disabled={disabled}
          onChange={(e) => onEmailChange(e.target.value)}
          className='max-md:text-sm max-md:placeholder:text-[#CACACA]'
        />
      </InputGroup>
      <button
        type='button'
        className='hidden h-12 w-full items-center justify-center gap-2 rounded-full border border-[#EFEFEF] bg-white text-sm text-[#1e1e1e] transition-colors hover:bg-[#FAFAFA] max-md:mt-2 max-md:flex'
      >
        <img
          src='/icons/google-icon.svg'
          alt=''
          width={20}
          height={20}
          className='size-5 shrink-0'
        />
        <span>Continue with Google</span>
      </button>
    </div>
  )
}

export default EnterEmailStep
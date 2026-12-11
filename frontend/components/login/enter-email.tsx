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
      <Label htmlFor='email' className='text-xs font-medium text-foreground'>
        Email Address
      </Label>
      <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3'>
        <InputGroupAddon className='mr-2'>
          <FormFieldIcon icon={Mail} />
        </InputGroupAddon>
        <InputGroupInput
          id='email'
          type='email'
          placeholder='e.g. moein@neutroncl.com'
          value={email}
          disabled={disabled}
          onChange={(e) => onEmailChange(e.target.value)}
        />
      </InputGroup>
    </div>
  )
}

export default EnterEmailStep
import { Label } from '../ui/label'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group'
import { User } from 'lucide-react'
import { FormFieldIcon } from '../ui/form-field'

interface CompleteRegistrationStepProps {
  firstName: string
  onFirstNameChange: (value: string) => void
  lastName: string
  onLastNameChange: (value: string) => void
  disabled?: boolean
}

const CompleteRegistrationStep = ({
  firstName,
  onFirstNameChange,
  lastName,
  onLastNameChange,
  disabled = false,
}: CompleteRegistrationStepProps) => {
  return (
    <div className='flex flex-col gap-4 w-full'>
      <div className='flex flex-col gap-2'>
        <Label htmlFor='first-name' className='text-xs font-medium text-foreground'>
          First Name
        </Label>
        <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3'>
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id='first-name'
            placeholder='e.g. Hossein'
            value={firstName}
            disabled={disabled}
            onChange={(e) => onFirstNameChange(e.target.value)}
          />
        </InputGroup>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='last-name' className='text-xs font-medium text-foreground'>
          Last Name
        </Label>
        <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3'>
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id='last-name'
            placeholder='e.g. Valizadeh'
            value={lastName}
            disabled={disabled}
            onChange={(e) => onLastNameChange(e.target.value)}
          />
        </InputGroup>
      </div>
    </div>
  )
}

export default CompleteRegistrationStep
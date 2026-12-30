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
        <Label htmlFor='first-name' className='text-xs font-medium text-foreground max-md:pl-6'>
          First Name
        </Label>
        <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3 max-md:h-[52px] max-md:rounded-[24px] max-md:border-[#EFEFEF] max-md:bg-white max-md:pr-4 max-md:pl-3'>
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id='first-name'
            placeholder='e.g. Hossein'
            value={firstName}
            disabled={disabled}
            onChange={(e) => onFirstNameChange(e.target.value)}
            className='max-md:text-sm max-md:placeholder:text-[#CACACA]'
          />
        </InputGroup>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='last-name' className='text-xs font-medium text-foreground max-md:pl-6'>
          Last Name
        </Label>
        <InputGroup className='h-12 rounded-full bg-white/90 border border-border/70 px-3 max-md:h-[52px] max-md:rounded-[24px] max-md:border-[#EFEFEF] max-md:bg-white max-md:pr-4 max-md:pl-3'>
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id='last-name'
            placeholder='e.g. Valizadeh'
            value={lastName}
            disabled={disabled}
            onChange={(e) => onLastNameChange(e.target.value)}
            className='max-md:text-sm max-md:placeholder:text-[#CACACA]'
          />
        </InputGroup>
      </div>
    </div>
  )
}

export default CompleteRegistrationStep
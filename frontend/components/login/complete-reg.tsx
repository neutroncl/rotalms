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
    <div className='flex flex-col gap-4x w-full'>
      <div className='flex flex-col gap-2x'>
        <Label htmlFor="first-name">First Name</Label>
        <InputGroup className="py-6x rounded-full">
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id="first-name"
            placeholder="e.g. hussen"
            value={firstName}
            disabled={disabled}
            onChange={(e) => onFirstNameChange(e.target.value)}
          />
        </InputGroup>
      </div>
      <div className='flex flex-col gap-2x'>
        <Label htmlFor="last-name">Last Name</Label>
        <InputGroup className="py-6x rounded-full">
          <InputGroupAddon className='mr-2'>
            <FormFieldIcon icon={User} />
          </InputGroupAddon>
          <InputGroupInput
            id="last-name"
            placeholder="e.g. Valizadeh"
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
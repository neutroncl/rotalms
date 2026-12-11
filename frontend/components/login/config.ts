import type { ComponentType } from 'react'
import EnterEmailStep from './enter-email'
import VerifyOTPStep from './verify-otp'
import CompleteRegistrationStep from './complete-reg'
import type { LOGIN_STEPS } from '@/types/auth'

export interface LoginStepProps {
  email: string
  onEmailChange: (value: string) => void
  code: string
  onCodeChange: (value: string) => void
  firstName: string
  onFirstNameChange: (value: string) => void
  lastName: string
  onLastNameChange: (value: string) => void
  secondsLeft: number
  onResend: () => void
  disabled?: boolean
}

export interface LoginStepConfigItem {
  header: {
    title: string
    desc: string
  }
  button: {
    text: string
  }
  component: ComponentType<LoginStepProps>
}

export const LOGIN_STEP_CONFIG: Record<LOGIN_STEPS, LoginStepConfigItem> = {
  email: {
    header: {
      title: '...',
      desc: '...',
    },
    button: { text: 'Send Code' },
    component: EnterEmailStep,
  },
  otp: {
    header: {
      title: '...',
      desc: '...',
    },
    button: { text: 'Verify Code' },
    component: VerifyOTPStep,
  },
  reg: {
    header: {
      title: '...',
      desc: '...',
    },
    button: { text: 'Complete Profile' },
    component: CompleteRegistrationStep,
  },
}
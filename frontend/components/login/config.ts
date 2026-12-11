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
  onEditEmail?: () => void
  error?: string | null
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

export function maskEmail(email: string): string {
  const trimmed = email.trim()
  const [local, domain] = trimmed.split('@')
  if (!local || !domain) return trimmed || 'h***n@example.com'
  const first = local[0] ?? 'h'
  const last = local.length > 1 ? local[local.length - 1] : 'n'
  return `${first}***${last}@${domain}`
}

export const LOGIN_STEP_CONFIG: Record<LOGIN_STEPS, LoginStepConfigItem> = {
  email: {
    header: {
      title: 'Welcome To ROTA',
      desc: 'Enter your email to receive a one-time verification code.',
    },
    button: { text: 'Send Code' },
    component: EnterEmailStep,
  },
  otp: {
    header: {
      title: 'Check your Inbox',
      desc: "We've sent a 6-digit code to",
    },
    button: { text: 'Verify & Login' },
    component: VerifyOTPStep,
  },
  reg: {
    header: {
      title: 'Welcome To ROTA',
      desc: 'Enter your email to receive a one-time verification code.',
    },
    button: { text: 'Register' },
    component: CompleteRegistrationStep,
  },
}
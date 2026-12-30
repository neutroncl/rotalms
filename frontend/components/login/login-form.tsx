'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

import pageBg from '@/public/images/login/gradient-bg.png'
import contentBg from '@/public/images/login/content-bg.png'
import logo from '@/public/images/logo-dark.png'

import LoginHeader from '@/components/login/header'
import LoginFooter from '@/components/login/footer'

import { LOGIN_STEP_CONFIG, maskEmail } from '@/components/login/config'
import { LOGIN_STEPS } from '@/types/auth'
import { AUTH_ENDPOINTS } from '@/lib/api/endpoints/auth'
import { extractSessionUser, isAdminUser } from '@/lib/auth/user'

type JsonRecord = Record<string, unknown>

function asRecord(value: unknown): JsonRecord | null {
    return typeof value === 'object' && value !== null ? (value as JsonRecord) : null
}

function asNonEmptyString(value: unknown): string | null {
    return typeof value === 'string' && value.length > 0 ? value : null
}

function isAdminPayload(payload: JsonRecord): boolean {
    return isAdminUser(extractSessionUser(payload))
}

function isProfileComplete(payload: JsonRecord): boolean {
    const userObj = asRecord(payload.user)
    const dataObj = asRecord(payload.data)
    const dataUserObj = asRecord(dataObj?.user)

    if (typeof payload.profile_complete === 'boolean') return payload.profile_complete
    if (typeof userObj?.profile_complete === 'boolean') return userObj.profile_complete
    if (typeof dataObj?.profile_complete === 'boolean') return dataObj.profile_complete
    if (typeof dataUserObj?.profile_complete === 'boolean') {
        return dataUserObj.profile_complete
    }
    return true
}

async function callAuthEndpoint<T>(
    endpoint: { method: string; path: string },
    payload?: JsonRecord
): Promise<T> {
    // Auth goes through the same-origin proxy: it keeps JWTs in httpOnly
    // cookies and never exposes them to client-side JavaScript.
    const res = await fetch(`/api/backend${endpoint.path}`, {
        method: endpoint.method,
        headers: payload ? { 'Content-Type': 'application/json' } : undefined,
        body: payload ? JSON.stringify(payload) : undefined,
        credentials: 'same-origin',
        cache: 'no-store',
    })

    const rawData: unknown = await res.json().catch(() => ({}))
    const data = asRecord(rawData) ?? {}
    const errorData = asRecord(data.data)

    if (!res.ok) {
        const msg =
            asNonEmptyString(errorData?.detail) ||
            asNonEmptyString(data.detail) ||
            asNonEmptyString(errorData?.message) ||
            asNonEmptyString(data.message) ||
            asNonEmptyString(data.client_msg) ||
            `Request failed (${res.status})`
        throw new Error(msg)
    }

    return rawData as T
}

const LoginForm = () => {
    const [currentStep, setCurrentStep] = useState<LOGIN_STEPS>('email')
    const [email, setEmail] = useState('')
    const [code, setCode] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [secondsLeft, setSecondsLeft] = useState(59)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const submittingRef = useRef(false)

    useEffect(() => {
        if (currentStep !== 'otp' || secondsLeft <= 0) return
        const timer = setInterval(() => {
            setSecondsLeft((prev) => prev - 1)
        }, 1000)
        return () => clearInterval(timer)
    }, [currentStep, secondsLeft])

    const handleRequestOtp = async () => {
        setError(null)
        const cleanEmail = email.trim()
        if (!cleanEmail) {
            setError('Please enter your email address.')
            return
        }

        setLoading(true)
        try {
            await callAuthEndpoint(AUTH_ENDPOINTS.REQUEST_OTP, { email: cleanEmail })
            setEmail(cleanEmail)
            setCode('')
            setSecondsLeft(59)
            setCurrentStep('otp')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to send code.')
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        setError(null)
        if (code.length < 6) {
            setError('The entered code is incorrect.')
            return
        }

        setLoading(true)
        try {
            const data = await callAuthEndpoint<JsonRecord>(
                AUTH_ENDPOINTS.VERIFY_OTP,
                { email, code }
            )

            if (!isProfileComplete(data)) {
                setCurrentStep('reg')
            } else {
                window.location.replace(isAdminPayload(data) ? '/admin' : '/')
            }
        } catch (err) {
            setError(
                err instanceof Error && err.message
                    ? err.message
                    : 'The entered code is incorrect.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handleCompleteRegistration = async () => {
        setError(null)
        const cleanFirst = firstName.trim()
        const cleanLast = lastName.trim()

        if (!cleanFirst || !cleanLast) {
            setError('Please enter both your first name and last name.')
            return
        }

        setLoading(true)
        try {
            const data = await callAuthEndpoint<JsonRecord>(
                AUTH_ENDPOINTS.UPDATE_PROFILE_PARTIAL,
                {
                    first_name: cleanFirst,
                    last_name: cleanLast,
                }
            )

            window.location.replace(isAdminPayload(data) ? '/admin' : '/')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to complete profile.')
        } finally {
            setLoading(false)
        }
    }

    const handleEditEmail = () => {
        setError(null)
        setCode('')
        setCurrentStep('email')
    }

    const runCurrentStep = async () => {
        if (loading || submittingRef.current) return
        submittingRef.current = true
        try {
            switch (currentStep) {
                case 'email':
                    await handleRequestOtp()
                    break
                case 'otp':
                    await handleVerifyOtp()
                    break
                case 'reg':
                    await handleCompleteRegistration()
                    break
                default:
                    setCurrentStep('email')
            }
        } finally {
            submittingRef.current = false
        }
    }

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        void runCurrentStep()
    }

    const { header, button, component: StepComponent } = LOGIN_STEP_CONFIG[currentStep]

    return (
        <div
            className='h-full min-h-screen w-full flex items-center justify-center bg-cover bg-center'
            style={{ backgroundImage: `url(${pageBg.src})` }}
        >
            <form
                id='login-step-form'
                onSubmit={handleFormSubmit}
                className='flex flex-col h-[35rem] w-xl rounded-4xl items-center gap-10x p-10x bg-cover bg-center'
                style={{ backgroundImage: `url(${contentBg.src})` }}
            >
                <div className='flex flex-col items-center gap-6'>
                    <Image src={logo} alt='Logo' />
                    <LoginHeader
                        title={header.title}
                        desc={header.desc}
                        maskedEmail={currentStep === 'otp' ? maskEmail(email) : undefined}
                    />
                </div>

                <div className='flex-1 w-full flex flex-col items-center justify-center gap-2'>
                    <StepComponent
                        email={email}
                        onEmailChange={setEmail}
                        code={code}
                        onCodeChange={setCode}
                        firstName={firstName}
                        onFirstNameChange={setFirstName}
                        lastName={lastName}
                        onLastNameChange={setLastName}
                        secondsLeft={secondsLeft}
                        onResend={handleRequestOtp}
                        onEditEmail={handleEditEmail}
                        error={error}
                        disabled={loading}
                    />
                    {error ? (
                        <p className='text-sm text-red-500 text-center'>{error}</p>
                    ) : null}
                </div>

                <LoginFooter
                    formId='login-step-form'
                    disabled={loading}
                    buttonText={loading ? 'Please wait...' : button.text}
                />
            </form>
        </div>
    )
}

export default LoginForm

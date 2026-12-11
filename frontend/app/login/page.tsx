'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'

import pageBg from '@/public/login/gradient-bg.png'
import contentBg from '@/public/login/content-bg.png'
import logo from '@/public/logo-dark.png'

import LoginHeader from '@/components/login/header'
import LoginFooter from '@/components/login/footer'

import { LOGIN_STEP_CONFIG } from '@/components/login/config'
import { LOGIN_STEPS } from '@/types/auth'
import { AUTH_ENDPOINTS } from '@/lib/api/endpoints/auth'

function getApiBaseUrl(): string {
    const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim()
    if (!raw) {
        throw new Error('NEXT_PUBLIC_API_BASE_URL is not defined in .env')
    }
    return raw.replace(/\/+$/, '')
}

function getStoredAccessToken(): string | null {
    if (typeof window === 'undefined') return null
    return (
        localStorage.getItem('access_token') ||
        localStorage.getItem('access') ||
        localStorage.getItem('token')
    )
}

function saveJwtTokens(payload: Record<string, any>) {
    if (typeof window === 'undefined') return
    const access =
        payload.access ??
        payload.access_token ??
        payload.tokens?.access ??
        payload.data?.access
    const refresh =
        payload.refresh ??
        payload.refresh_token ??
        payload.tokens?.refresh ??
        payload.data?.refresh

    if (typeof access === 'string' && access) {
        localStorage.setItem('access_token', access)
    }
    if (typeof refresh === 'string' && refresh) {
        localStorage.setItem('refresh_token', refresh)
    }
}

function isProfileComplete(payload: Record<string, any>): boolean {
    if (typeof payload.profile_complete === 'boolean') return payload.profile_complete
    if (typeof payload.user?.profile_complete === 'boolean') return payload.user.profile_complete
    if (typeof payload.data?.profile_complete === 'boolean') return payload.data.profile_complete
    if (typeof payload.data?.user?.profile_complete === 'boolean') {
        return payload.data.user.profile_complete
    }
    return true
}

async function callAuthEndpoint<T>(
    endpoint: { method: string; path: string; requiresAuth?: boolean },
    payload?: Record<string, unknown>
): Promise<T> {
    const baseUrl = getApiBaseUrl()
    const url = `${baseUrl}${endpoint.path}`

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    }

    if (endpoint.requiresAuth) {
        const token = getStoredAccessToken()
        if (token) {
            headers.Authorization = `Bearer ${token}`
        }
    }

    const res = await fetch(url, {
        method: endpoint.method,
        headers,
        body: payload ? JSON.stringify(payload) : undefined,
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
        const msg =
            (data as { detail?: string; message?: string })?.detail ||
            (data as { detail?: string; message?: string })?.message ||
            `Request failed (${res.status})`
        throw new Error(msg)
    }

    return data as T
}

const Login = () => {
    const [currentStep, setCurrentStep] = useState<LOGIN_STEPS>('email')
    const [email, setEmail] = useState('')
    const [code, setCode] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [secondsLeft, setSecondsLeft] = useState(59)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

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
            setError('Please enter the 6-digit verification code.')
            return
        }

        setLoading(true)
        try {
            const data = await callAuthEndpoint<Record<string, any>>(
                AUTH_ENDPOINTS.VERIFY_OTP,
                { email, code }
            )

            saveJwtTokens(data)

            if (!isProfileComplete(data)) {
                setCurrentStep('reg')
            } else {
                window.location.href = '/'
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Invalid verification code.')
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
            const data = await callAuthEndpoint<Record<string, any>>(
                AUTH_ENDPOINTS.UPDATE_PROFILE_PARTIAL,
                {
                    first_name: cleanFirst,
                    last_name: cleanLast,
                }
            )

            saveJwtTokens(data)
            window.location.href = '/'
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to complete profile.')
        } finally {
            setLoading(false)
        }
    }

    const setStep = () => {
        if (loading) return
        switch (currentStep) {
            case 'email':
                void handleRequestOtp()
                break
            case 'otp':
                void handleVerifyOtp()
                break
            case 'reg':
                void handleCompleteRegistration()
                break
            default:
                setCurrentStep('email')
        }
    }

    const { header, button, component: StepComponent } = LOGIN_STEP_CONFIG[currentStep]
    const DynamicStepComponent = StepComponent as React.ComponentType<Record<string, unknown>>

    return (
        <div
            className='h-full min-h-screen w-full flex items-center justify-center bg-cover bg-center'
            style={{ backgroundImage: `url(${pageBg.src})` }}
        >
            <div
                className='flex flex-col h-[35rem] w-xl rounded-4xl items-center gap-10x p-10x bg-cover bg-center'
                style={{ backgroundImage: `url(${contentBg.src})` }}
            >
                <div className='flex flex-col items-center gap-10x'>
                    <Image src={logo} alt='Logo' />
                    <LoginHeader title={header.title} desc={header.desc} />
                </div>

                <div className='flex-1 w-full flex flex-col items-center justify-center gap-2'>
                    <DynamicStepComponent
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
                        disabled={loading}
                    />
                    {error && <p className='text-sm text-red-500 text-center'>{error}</p>}
                </div>

                <LoginFooter
                    onClick={setStep}
                    buttonText={loading ? 'Please wait...' : button.text}
                />
            </div>
        </div>
    )
}

export default Login
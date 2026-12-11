import React from 'react'

interface LoginHeaderProps {
  title: string
  desc: string
  maskedEmail?: string
}

const LoginHeader = ({
  title,
  desc,
  maskedEmail,
}: LoginHeaderProps) => {
  return (
    <div className='flex flex-col items-center text-center gap-1'>
      <h1 className='text-2xl font-semibold tracking-tight text-foreground'>{title}</h1>
      <p className='text-xs sm:text-sm text-muted-foreground'>
        {desc}{' '}
        {maskedEmail ? (
          <strong className='font-semibold text-foreground'>
            **{maskedEmail}**
          </strong>
        ) : null}
      </p>
    </div>
  )
}

export default LoginHeader
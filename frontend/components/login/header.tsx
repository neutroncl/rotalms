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
    <div className='flex flex-col items-center text-center gap-1 max-md:gap-0'>
      <h1 className='text-2xl font-semibold tracking-tight text-foreground max-md:leading-8 max-md:tracking-normal'>
        {title}
      </h1>
      <p className='text-xs sm:text-sm text-muted-foreground max-md:leading-5'>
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
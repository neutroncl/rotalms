'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'

import { cn } from '@/lib/utils'

import PaymentModalShell from './payment-modal-shell'

export interface NewCardDetails {
  nameOnCard: string
  cardNumber: string
  expiryDate: string
  cvv: string
  saveCard: boolean
}

export interface AddCardModalProps {
  open: boolean
  onClose: () => void
  onSubmit?: (details: NewCardDetails) => void
  defaultSaveCard?: boolean
}

interface FieldProps {
  label: string
  placeholder: string
  name: keyof Pick<NewCardDetails, 'nameOnCard' | 'cardNumber' | 'expiryDate' | 'cvv'>
  value: string
  onChange: (value: string) => void
  inputClassName?: string
}

function CardField({
  label,
  placeholder,
  name,
  value,
  onChange,
  inputClassName,
}: FieldProps) {
  return (
    <div className='flex w-full flex-col items-center gap-1.5'>
      <div className='flex h-5 w-full items-center px-1.5'>
        <label
          htmlFor={`add-card-${name}`}
          className='text-xs leading-5 font-medium text-[#003049] dark:text-[#9CC9EA]'
        >
          {label}
        </label>
      </div>
      <div className='flex h-[52px] w-full items-center rounded-xl border border-[#EFEFEF] bg-white px-4 dark:border-white/[0.08] dark:bg-[#141414]'>
        <input
          id={`add-card-${name}`}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete='off'
          className={cn(
            'h-full w-full min-w-0 bg-transparent text-sm leading-6 font-medium text-[#2A2A2A] outline-none placeholder:text-[#CACACA] dark:text-white dark:placeholder:text-[#6B6B6B]',
            inputClassName
          )}
        />
      </div>
    </div>
  )
}

/**
 * "Add New Card" modal from Figma frame 6:76830 (578x786).
 */
export default function AddCardModal({
  open,
  onClose,
  onSubmit,
  defaultSaveCard = true,
}: AddCardModalProps) {
  const [nameOnCard, setNameOnCard] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [saveCard, setSaveCard] = useState(defaultSaveCard)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.({ nameOnCard, cardNumber, expiryDate, cvv, saveCard })
  }

  return (
    <PaymentModalShell open={open} onClose={onClose}>
      <form onSubmit={handleSubmit} className='flex w-full flex-col gap-8'>
        <div className='flex w-full flex-col gap-4'>
        {/* Card preview */}
        <div className='relative h-[200px] w-full overflow-hidden rounded-[18px] bg-[#111111]'>
          <img
            src='/icons/card-pattern.svg'
            alt=''
            width={156}
            height={200}
            className='pointer-events-none absolute top-0 right-0 h-[200px] w-[156px] select-none'
          />

          <img
            src='/icons/paypal-card-icon.svg'
            alt='PayPal'
            width={19}
            height={22}
            className='absolute top-6 left-[35px] h-[22px] w-[19px]'
          />

          <p className='font-numeric absolute top-[81px] left-[30px] text-base leading-6 tracking-[0.96px] whitespace-pre-line text-white [font-weight:700]'>
            {'6037 9975\n9598 3090'}
          </p>

          <div className='absolute top-[164px] left-6 flex items-center gap-1'>
            <span className='font-numeric text-xs leading-[11.6px] text-white opacity-80'>
              Exp
            </span>
            <span className='font-numeric text-xs leading-[11.6px] tracking-[0.48px] text-white [font-weight:700]'>
              09/24
            </span>
          </div>
        </div>

        <CardField
          label='Name on Card'
          placeholder='Ex: John Doe'
          name='nameOnCard'
          value={nameOnCard}
          onChange={setNameOnCard}
        />

        <CardField
          label='Card number'
          placeholder='0000 0000 0000 0000'
          name='cardNumber'
          value={cardNumber}
          onChange={setCardNumber}
        />

        <div className='flex w-full gap-4'>
          <CardField
            label='Expiry Date'
            placeholder='MM/YY'
            name='expiryDate'
            value={expiryDate}
            onChange={setExpiryDate}
            inputClassName='text-base leading-8 font-normal placeholder:text-[#2A2A2A] dark:placeholder:text-white/80'
          />
          <CardField
            label='CVV'
            placeholder='127'
            name='cvv'
            value={cvv}
            onChange={setCvv}
          />
        </div>
        </div>

        <div className='flex w-full flex-col gap-4'>
          <div className='flex h-5 w-full items-center px-6'>
            <button
              type='button'
              role='checkbox'
              aria-checked={saveCard}
              onClick={() => setSaveCard((current) => !current)}
              className='flex shrink-0 cursor-pointer items-center gap-2 text-left'
            >
              <span
                className={cn(
                  'flex size-5 items-center justify-center rounded-full transition-colors',
                  saveCard
                    ? 'bg-[#95FF00] text-black'
                    : 'border border-[#EFEFEF] bg-white text-transparent dark:border-white/20 dark:bg-transparent'
                )}
              >
                <Check className='size-3' strokeWidth={1.5} />
              </span>
              <span className='text-xs leading-5 font-medium text-[#003049] dark:text-[#9CC9EA]'>
                Save card for future payments
              </span>
            </button>
          </div>

          <button
            type='submit'
            className='flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#95FF00] px-3 py-2 text-sm leading-5 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
          >
            add
            <ArrowRight className='size-4 shrink-0' strokeWidth={1.5} />
          </button>
        </div>
      </form>
    </PaymentModalShell>
  )
}

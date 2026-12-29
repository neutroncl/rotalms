'use client'

import { useState } from 'react'
import { ArrowRight, Check, Copy } from 'lucide-react'

import PaymentModalShell from './payment-modal-shell'

export interface CryptoPaymentModalProps {
  open: boolean
  onClose: () => void
  total?: string
  amountDue?: string
  address?: string
  qrSrc?: string
  instructions?: string
  onOpenWallet?: () => void
}

const DEFAULT_INSTRUCTIONS =
  'Complete payment within 25 minutes.\nSend the precise amount shown to avoid errors.\nUse BSC (BEP20) only. Wrong network = Lost funds.\nCourse activates after 1 network confirmation.'

/**
 * Crypto payment QR modal from Figma frame 6:76371 (578x882).
 */
export default function CryptoPaymentModal({
  open,
  onClose,
  total = '$345.00  USD',
  amountDue = '$345.00  USDT',
  address = '0x7121a89224e93f5c7d439ca0a703c84249d081b4',
  qrSrc = '/images/figma/crypto-qr.png',
  instructions = DEFAULT_INSTRUCTIONS,
  onOpenWallet,
}: CryptoPaymentModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <PaymentModalShell open={open} onClose={onClose}>
      <div className='flex w-full flex-col gap-2'>
        <div className='flex items-center gap-8'>
          <span className='flex-1 text-xs leading-4 font-medium text-[#757575]'>
            Total
          </span>
          <span className='text-sm leading-5 font-normal text-[#1F1F1F] dark:text-white'>
            {total}
          </span>
        </div>
        <div className='flex items-center gap-8'>
          <span className='flex-1 text-xs leading-4 font-medium text-[#757575]'>
            Amount&nbsp;&nbsp;Due
          </span>
          <span className='text-sm leading-5 font-normal text-[#1F1F1F] dark:text-white'>
            {amountDue}
          </span>
        </div>
      </div>

      <div className='flex w-full flex-col gap-2 rounded-[16px] border border-[#EFEFEF] p-6 dark:border-white/[0.08]'>
        <img
          src={qrSrc}
          alt='Crypto payment QR code'
          width={342}
          height={342}
          className='aspect-square w-full rounded-[2px]'
        />

        <div className='flex h-16 w-full items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-3 dark:bg-[#141414]'>
          <span className='min-w-0 flex-1 text-sm leading-5 font-normal break-all text-[#1F1F1F] dark:text-white'>
            {address}
          </span>
          <button
            type='button'
            onClick={handleCopy}
            aria-label='Copy wallet address'
            className='flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#007AFF] transition-colors hover:bg-[#EEF4FF]'
          >
            {copied ? (
              <Check className='size-4' strokeWidth={1.2} />
            ) : (
              <Copy className='size-4' strokeWidth={1.2} />
            )}
          </button>
        </div>

        <p className='text-xs leading-4 font-medium whitespace-pre-line text-[#757575] dark:text-[#9A9A9A]'>
          {instructions}
        </p>
      </div>

      <button
        type='button'
        onClick={onOpenWallet}
        className='flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#95FF00] px-3 py-2 text-sm leading-5 font-medium text-[#1F1F1F] transition-opacity hover:opacity-90'
      >
        Open in Wallet
        <ArrowRight className='size-4 shrink-0' strokeWidth={1.5} />
      </button>
    </PaymentModalShell>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

import { SupportTicketsTable } from '@/components/support-tickets/admin/datatable/table'
import { listDetailedTickets } from '@/lib/api/tickets'
import { Button } from '@/components/ui/button'
import TicketTopBar from '@/components/support-tickets/tickets-top-bar'
import { SupportTicket } from '@/types/support-ticket'

function errorMessage(err: unknown) {
  return err instanceof Error && err.message
    ? err.message
    : 'Unable to load tickets right now.'
}

const AdminSupportTicketsPage = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const data = await listDetailedTickets()
        if (cancelled) return
        setTickets(data)
        setLoadError(null)
      } catch (err) {
        if (!cancelled) setLoadError(errorMessage(err))
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [])

  const handleRetry = async () => {
    setIsLoading(true)
    try {
      const data = await listDetailedTickets()
      setTickets(data)
      setLoadError(null)
    } catch (err) {
      setLoadError(errorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='h-full w-full flex flex-col gap-4'>
      <div id='section-heading' className='flex items-center justify-between'>
        <TicketTopBar isAdmin />
      </div>

      <div id='content'>
        {isLoading ? (
          <div className='flex h-48 items-center justify-center gap-2 text-sm text-muted-foreground'>
            <Loader2 className='size-4 animate-spin' />
            Loading tickets...
          </div>
        ) : loadError ? (
          <div role='alert' className='flex flex-col items-center justify-center gap-3 rounded-2xl bg-neutral-50 p-8x text-center text-sm text-destructive'>
            <span>{loadError}</span>
            <Button variant='outline' size='sm' className='rounded-full' onClick={() => void handleRetry()}>
              Try again
            </Button>
          </div>
        ) : (
          <SupportTicketsTable data={tickets} />
        )}
      </div>
    </div>
  )
}

export default AdminSupportTicketsPage

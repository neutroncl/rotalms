'use client'

import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

import CreateTicketDialog from '@/components/support-tickets/user/create-ticket-dialog'
import { Button } from '@/components/ui/button'

import { listAllCourses } from '@/lib/api/courses'
import { createTicket, listDetailedTickets } from '@/lib/api/tickets'
import TicketTopBar from '@/components/support-tickets/tickets-top-bar'
import { UserSupportTicketsTable } from '@/components/support-tickets/user/datatable/table'
import { SupportTicket } from '@/types/support-ticket'

function errorMessage(err: unknown) {
    return err instanceof Error && err.message
        ? err.message
        : 'Unable to load your tickets right now.'
}

const UserSupportPage = () => {
    const [isCreateTicketOpen, setIsCreateTicketOpen] = useState(false)
    const [tickets, setTickets] = useState<SupportTicket[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [courses, setCourses] = useState<{ id: string; name: string }[]>([])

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

        listAllCourses()
            .then((items) => {
                if (cancelled) return
                setCourses(
                    items.map((course) => ({
                        id: course.slug,
                        name: course.title ?? course.slug,
                    }))
                )
            })
            .catch(() => {
                // Related-course picker is optional; keep it empty on failure.
            })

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

    const handleCreateTicket = async (values: {
        subject: string
        category: string
        priority: 'low' | 'medium' | 'high'
        description: string
    }) => {
        await createTicket({
            category: values.category,
            subject: values.subject,
            issue_description: values.description,
            priority: values.priority,
        })
        const data = await listDetailedTickets()
        setTickets(data)
    }

    return (
        <>
            <section className='flex w-full flex-col gap-4 rounded-[28px] border border-[#EFEFEF] bg-white p-4 sm:p-6 dark:border-white/[0.04] dark:bg-[#0A0A0A]'>
                <TicketTopBar onClick={() => setIsCreateTicketOpen(true)} />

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
                    <UserSupportTicketsTable data={tickets} />
                )}
            </section>

            <CreateTicketDialog
                open={isCreateTicketOpen}
                onOpenChange={setIsCreateTicketOpen}
                courses={courses}
                onSubmit={handleCreateTicket}
            />
        </>
    )
}

export default UserSupportPage

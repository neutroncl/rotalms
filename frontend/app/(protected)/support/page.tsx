'use client'

import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

import CreateTicketDialog from '@/components/support-tickets/user/create-ticket-dialog'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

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
            <div className='flex w-full gap-4 h-full'>

                <div id='text-section' className='w-1/3 flex flex-col gap-4 justify-between' >

                    {/* <span className='text-xs'>How can we help?</span> */}
                    <div className='max-w-[20rem] flex flex-col leading-0'>
                        <span className='text-3xl'>Have a question? </span>
                        <span className='text-3xl text-muted-foreground'>We’ve probably answered it here. If not, our support team is just a </span>
                        <span className='text-3xl'>ticket away.</span>

                    </div>

                    <Button className='rounded-full w-fit' onClick={() => setIsCreateTicketOpen(true)}>
                        Create Support Ticket
                        <ArrowRight />
                    </Button>
                </div>

                <div id='table-section' className='w-2/3 flex flex-col gap-4 p-4 rounded-2xl border'>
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

                </div>
            </div>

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

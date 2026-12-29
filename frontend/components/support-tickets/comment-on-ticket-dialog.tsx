"use client"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import {
  addTicketComment,
  getTicket,
  mapTicketDetail,
} from "@/lib/api/tickets"
import { SupportTicket } from "@/types/support-ticket"
import SupportTicketHeader from "./support-ticket-header"
import SupportTicketContent from "./support-ticket-content"
import SupportTicketCommentBox from "./support-ticket-comment-box"


interface CommentOnTicketDialogProps {
  ticket: SupportTicket
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Called after a comment was posted successfully. */
  onCommentCreated?: () => void
}

const CommentOnTicketDialog = ({ ticket, open, onOpenChange, onCommentCreated }: CommentOnTicketDialogProps) => {
  const [detail, setDetail] = useState<SupportTicket | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    let cancelled = false

    const load = async () => {
      try {
        const data = await getTicket(ticket.id)
        if (cancelled) return
        setDetail(mapTicketDetail(data))
        setError(null)
      } catch (err) {
        if (cancelled) return
        setError(
          err instanceof Error && err.message
            ? err.message
            : "Unable to load this ticket right now."
        )
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [open, ticket.id])

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setDetail(null)
      setError(null)
    }
    onOpenChange(nextOpen)
  }

  const activeTicket = detail ?? ticket
  const isLoading = open && !detail && !error

  const handleAddComment = async (text: string) => {
    await addTicketComment(ticket.id, text)
    const data = await getTicket(ticket.id)
    setDetail(mapTicketDetail(data))
    onCommentCreated?.()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent size="3xl">
        <DialogHeader className="mb-8x">
          <SupportTicketHeader ticket={activeTicket} />
          {/* <Separator className="mt-2" /> */}
        </DialogHeader>

        {isLoading ? (
          <div className="flex h-100 items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Loading conversation...
          </div>
        ) : error && !detail ? (
          <div role="alert" className="flex h-100 items-center justify-center text-sm text-destructive">
            {error}
          </div>
        ) : (
          <SupportTicketContent ticket={activeTicket} />
        )}
        <SupportTicketCommentBox ticket={activeTicket} onSubmit={handleAddComment} />
      </DialogContent>
    </Dialog>
  )
}

export default CommentOnTicketDialog

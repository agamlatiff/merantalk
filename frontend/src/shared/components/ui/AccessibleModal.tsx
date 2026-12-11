import type { ReactNode } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Dialog, DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export interface AccessibleModalProps {
  isOpen: boolean
  onClose: () => void
  ariaLabel: string
  children: ReactNode
  backdropClassName?: string
  disableClose?: boolean
}

/**
 * Shared accessible modal portal backed by Radix Dialog (`shadcn/ui`) for focus trapping,
 * focus restoration, Escape-to-close, backdrop dismiss, and document scroll lock.
 */
export const AccessibleModal = ({
  isOpen,
  onClose,
  ariaLabel,
  children,
  backdropClassName = 'bg-slate-900/40 backdrop-blur-xs',
  disableClose = false,
}: AccessibleModalProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !disableClose) {
          onClose()
        }
      }}
    >
      <DialogPortal>
        <DialogOverlay className={backdropClassName} />
        <DialogPrimitive.Content
          aria-label={ariaLabel}
          aria-describedby={undefined}
          onEscapeKeyDown={(e) => {
            if (disableClose) e.preventDefault()
          }}
          onPointerDownOutside={(e) => {
            if (disableClose) e.preventDefault()
          }}
          onInteractOutside={(e) => {
            if (disableClose) e.preventDefault()
          }}
          className={cn(
            'fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex justify-center pointer-events-none focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95'
          )}
        >
          <DialogTitle className="sr-only">{ariaLabel}</DialogTitle>
          <div className="pointer-events-auto w-full flex justify-center">{children}</div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}

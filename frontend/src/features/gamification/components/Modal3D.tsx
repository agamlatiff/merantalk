import type { ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export interface Modal3DProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const MAX_WIDTH_CLASSES = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
} as const

/**
 * Modal3D — Tactile Clean Light Mode modal dialog powered by shadcn/ui Dialog (Radix).
 * Preserves rounded-3xl geometry, 2px border, focus trapping, scroll locking, and ESC support.
 */
export const Modal3D = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'md',
  className = '',
}: Modal3DProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent
        aria-describedby={subtitle ? undefined : undefined}
        className={cn(MAX_WIDTH_CLASSES[maxWidth], className)}
      >
        {(title || subtitle) ? (
          <DialogHeader className="mb-2 pr-8">
            <DialogTitle className={!title ? 'sr-only' : undefined}>
              {title || 'Dialog'}
            </DialogTitle>
            {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
          </DialogHeader>
        ) : (
          <DialogTitle className="sr-only">Dialog</DialogTitle>
        )}

        <div className="text-slate-700 text-sm leading-relaxed">{children}</div>

        {footer && (
          <DialogFooter className="mt-4 pt-4 border-t border-slate-100">{footer}</DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

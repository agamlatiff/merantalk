import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'

export interface AccessibleModalProps {
  isOpen: boolean
  onClose: () => void
  ariaLabel: string
  children: ReactNode
  backdropClassName?: string
  disableClose?: boolean
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Shared accessible modal portal with ARIA semantics, focus management/trap,
 * Escape-to-close, backdrop dismiss, and document scroll lock.
 */
export const AccessibleModal = ({
  isOpen,
  onClose,
  ariaLabel,
  children,
  backdropClassName = 'bg-slate-900/40 backdrop-blur-xs',
  disableClose = false,
}: AccessibleModalProps) => {
  const dialogRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousFocused =
      typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null

    const focusTimer = window.requestAnimationFrame(() => {
      const container = dialogRef.current
      if (!container) return
      if (!container.contains(document.activeElement)) {
        const firstFocusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
        if (firstFocusable) {
          firstFocusable.focus()
        } else {
          container.focus()
        }
      }
    })

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !disableClose) {
        onClose()
        return
      }
      if (e.key === 'Tab') {
        const container = dialogRef.current
        if (!container) return
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement)
        if (focusables.length === 0) {
          e.preventDefault()
          container.focus()
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (!container.contains(document.activeElement) || document.activeElement === first) {
            e.preventDefault()
            last.focus()
          }
        } else if (!container.contains(document.activeElement) || document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocused?.focus?.()
    }
  }, [isOpen, onClose, disableClose])

  if (!isOpen || typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className={`fixed inset-0 z-50 w-screen h-screen flex items-center justify-center p-3 sm:p-4 animate-fadeIn focus:outline-none ${backdropClassName}`}
    >
      <div
        className="absolute inset-0"
        onClick={() => {
          if (!disableClose) onClose()
        }}
      />
      <div className="relative z-10 w-full flex justify-center pointer-events-none">
        <div className="pointer-events-auto w-full flex justify-center">{children}</div>
      </div>
    </div>,
    document.body
  )
}

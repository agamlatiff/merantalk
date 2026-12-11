import type { ComponentProps } from 'react'
import { Toaster as Sonner } from 'sonner'

type ToasterProps = ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    theme="light"
    position="top-center"
    richColors
    closeButton
    toastOptions={{
      classNames: {
        toast:
          'font-sans rounded-2xl border-2 border-slate-200/90 bg-white text-slate-900 shadow-xl',
        title: 'font-brand font-black text-xs sm:text-sm',
        description: 'text-xs text-slate-600 font-medium',
        actionButton: 'font-brand font-black text-xs bg-blue-600 text-white rounded-xl',
        cancelButton: 'font-brand font-bold text-xs bg-slate-100 text-slate-700 rounded-xl',
      },
    }}
    {...props}
  />
)

export { Toaster }

import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const Skeleton = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    data-slot="skeleton"
    aria-hidden="true"
    className={cn('skeleton-shimmer rounded-md bg-slate-200/80', className)}
    {...props}
  />
)

export { Skeleton }

import type { ComponentProps } from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

type ProgressProps = ComponentProps<typeof ProgressPrimitive.Root> & {
  indicatorClassName?: string
}

const Progress = ({
  className,
  value,
  indicatorClassName,
  ...props
}: ProgressProps) => {
  const clamped = Math.max(0, Math.min(100, Number(value ?? 0)))
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={clamped}
      className={cn(
        'relative h-2.5 w-full overflow-hidden rounded-full border border-slate-200/70 bg-slate-100',
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          'h-full w-full flex-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-transform duration-300',
          indicatorClassName
        )}
        style={{ transform: `translateX(-${100 - clamped}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }

import type { HTMLAttributes } from 'react'
import { Skeleton as ShadcnSkeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'rect' | 'pill' | 'circle'
  tone?: 'default' | 'soft' | 'blue' | 'amber' | 'emerald' | 'rose'
}

const VARIANT_CLASSES: Record<NonNullable<SkeletonProps['variant']>, string> = {
  rect: 'rounded-2xl',
  pill: 'rounded-full',
  circle: 'rounded-full',
}

const TONE_CLASSES: Record<NonNullable<SkeletonProps['tone']>, string> = {
  default: 'bg-slate-200/80',
  soft: 'bg-slate-100/90',
  blue: 'bg-blue-100/80',
  amber: 'bg-amber-100/80',
  emerald: 'bg-emerald-100/75',
  rose: 'bg-rose-100/75',
}

/**
 * Tactile shimmer skeleton placeholder aligned with Merantalk's surface palette.
 */
export const Skeleton = ({
  variant = 'rect',
  tone = 'default',
  className = '',
  ...props
}: SkeletonProps) => (
  <ShadcnSkeleton
    className={cn(TONE_CLASSES[tone], VARIANT_CLASSES[variant], className)}
    {...props}
  />
)

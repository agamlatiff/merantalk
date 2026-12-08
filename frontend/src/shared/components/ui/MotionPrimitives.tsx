import { useEffect, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

export interface SlidingNumberProps {
  /** Target numeric value to display and animate toward. */
  value: number
  /** Starting value used on mount when `animateOnMount` is true (defaults to 0). */
  initialValue?: number
  /** Whether to animate from `initialValue` to `value` on mount. Defaults to true. */
  animateOnMount?: boolean
  /** Optional prefix rendered before the formatted number (e.g. "+"). */
  prefix?: string
  /** Optional suffix rendered after the formatted number (e.g. "%", " XP"). */
  suffix?: string
  /** Format integers with locale grouping separators via `toLocaleString()`. */
  formatLocale?: boolean
  /** Custom formatter applied to the rounded integer value. */
  formatValue?: (rounded: number) => string
  /** Spring physics stiffness (defaults to 150). */
  stiffness?: number
  /** Spring physics damping (defaults to 24). */
  damping?: number
  /** Optional CSS classes for the outer span. */
  className?: string
}

function formatInteger(
  num: number,
  formatLocale: boolean,
  formatValue?: (rounded: number) => string
): string {
  if (formatValue) return formatValue(num)
  return formatLocale ? num.toLocaleString() : String(num)
}

/**
 * Animated spring integer counter powered by `motion/react`.
 * Falls back immediately to a static span when `useReducedMotion()` is enabled.
 */
export const SlidingNumber = ({
  value,
  initialValue,
  animateOnMount = true,
  prefix = '',
  suffix = '',
  formatLocale = false,
  formatValue,
  stiffness = 150,
  damping = 24,
  className = '',
}: SlidingNumberProps) => {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const safeValue = Number.isFinite(value) ? Math.round(value) : 0
  const startValue = animateOnMount
    ? initialValue !== undefined && Number.isFinite(initialValue)
      ? Math.round(initialValue)
      : 0
    : safeValue

  const spring = useSpring(shouldReduceMotion ? safeValue : startValue, {
    stiffness,
    damping,
    mass: 0.8,
  })

  const display = useTransform(spring, (latest) => {
    const rounded = Math.round(latest)
    return `${prefix}${formatInteger(rounded, formatLocale, formatValue)}${suffix}`
  })

  useEffect(() => {
    if (shouldReduceMotion) {
      spring.jump(safeValue)
      return
    }
    spring.set(safeValue)
  }, [safeValue, shouldReduceMotion, spring])

  const staticText = `${prefix}${formatInteger(safeValue, formatLocale, formatValue)}${suffix}`
  const mergedClassName = `tabular-nums ${className}`.trim()

  if (shouldReduceMotion) {
    return <span className={mergedClassName}>{staticText}</span>
  }

  return (
    <motion.span aria-label={staticText} className={mergedClassName}>
      {display}
    </motion.span>
  )
}

export interface TransitionPanelProps {
  /** Active panel index driving exit/enter transitions. */
  activeIndex: number
  /** Either a single active node or an ordered list of tab panels indexed by `activeIndex`. */
  children: ReactNode
  /** Optional CSS classes applied to the animated panel container. */
  className?: string
  /** Transition duration in seconds (defaults to 0.18). */
  duration?: number
  /** Vertical entry offset in pixels (defaults to 6). */
  yOffset?: number
}

function resolveActivePanelChild(children: ReactNode, activeIndex: number): ReactNode {
  if (Array.isArray(children)) {
    const panels: ReactNode[] = children
    return panels[activeIndex] ?? null
  }
  return children
}

/**
 * Smooth vertical fade/slide transition wrapper for tabbed views.
 * Respects `useReducedMotion()` by rendering without animation when reduced motion is preferred.
 */
export const TransitionPanel = ({
  activeIndex,
  children,
  className = '',
  duration = 0.18,
  yOffset = 6,
}: TransitionPanelProps) => {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const activeContent = resolveActivePanelChild(children, activeIndex)

  if (shouldReduceMotion) {
    return <div className={className}>{activeContent}</div>
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -Math.max(2, Math.round(yOffset / 2)) }}
        transition={{ duration, ease: 'easeOut' }}
        className={className}
      >
        {activeContent}
      </motion.div>
    </AnimatePresence>
  )
}

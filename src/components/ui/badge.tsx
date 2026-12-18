import type { HTMLAttributes } from 'react'

export type BadgeTone = 'accent' | 'herb' | 'warning' | 'neutral'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

const BASE_CLASSES =
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold leading-none'

const TONE_CLASSES: Record<BadgeTone, string> = {
  accent: 'bg-accent text-white',
  herb: 'bg-herb-soft text-herb',
  warning: 'bg-warning-soft text-warning',
  neutral: 'border border-line bg-surface text-ink-muted',
}

export function Badge({
  tone = 'neutral',
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`${BASE_CLASSES} ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...props}
    />
  )
}

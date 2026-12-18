import type { HTMLAttributes } from 'react'

export function Chip({
  className = '',
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] leading-none font-medium text-ink-muted ${className}`.trim()}
      {...props}
    />
  )
}

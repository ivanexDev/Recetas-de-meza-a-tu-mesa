import type { HTMLAttributes } from 'react'

export function Skeleton({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={`bg-line/65 motion-safe:animate-pulse ${className}`.trim()}
      {...props}
    />
  )
}

import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold leading-none transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white shadow-[0_12px_26px_-14px_rgba(216,27,91,0.85)] hover:bg-accent-hover',
  secondary:
    'border border-line bg-surface text-ink hover:border-ink/20 hover:bg-surface-muted/70',
  ghost: 'text-ink-muted hover:bg-surface-muted hover:text-ink',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-11 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px] sm:h-[52px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <button type={type} className={classes} {...props} />
}

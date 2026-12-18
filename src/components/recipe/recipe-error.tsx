import type { RefObject } from 'react'
import { CircleAlert, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface RecipeErrorProps {
  message: string
  onRetry: () => void
  onAdjustIngredients: () => void
  containerRef?: RefObject<HTMLDivElement | null>
}

export function RecipeError({
  message,
  onRetry,
  onAdjustIngredients,
  containerRef,
}: RecipeErrorProps) {
  return (
    <div
      ref={containerRef}
      role="alert"
      tabIndex={-1}
      className="mx-auto max-w-2xl rounded-hero border border-line/80 bg-surface p-6 text-center shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-10"
    >
      <span
        aria-hidden="true"
        className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent"
      >
        <CircleAlert className="size-6" strokeWidth={2.2} />
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
        No hemos podido preparar tus recetas
      </h2>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted sm:text-base">
        {message}
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button type="button" onClick={onRetry}>
          <RotateCcw aria-hidden="true" className="size-4" />
          Reintentar
        </Button>
        <Button type="button" variant="secondary" onClick={onAdjustIngredients}>
          <SlidersHorizontal aria-hidden="true" className="size-4" />
          Ajustar ingredientes
        </Button>
      </div>
    </div>
  )
}

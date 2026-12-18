'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, CircleAlert, Copy, Plus } from 'lucide-react'
import { copyTextToClipboard } from '@/lib/clipboard'
import { formatIngredientLine, getRecipeMatch } from '@/lib/recipe'
import type { Recipe } from '@/types/recipe'

type CopyStatus = 'idle' | 'copied' | 'error'

const COPY_FEEDBACK_MS = 2400

interface IngredientListProps {
  recipe: Recipe
  headingId: string
}

export function IngredientList({ recipe, headingId }: IngredientListProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const match = getRecipeMatch(recipe)

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current)
    }
  }, [])

  const handleCopyMissing = async () => {
    if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current)

    const text = recipe.missingIngredients.map(formatIngredientLine).join('\n')
    const copied = await copyTextToClipboard(text)

    setCopyStatus(copied ? 'copied' : 'error')
    resetTimeoutRef.current = setTimeout(() => {
      setCopyStatus('idle')
      resetTimeoutRef.current = null
    }, COPY_FEEDBACK_MS)
  }

  return (
    <section aria-labelledby={headingId}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4
          id={headingId}
          className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink"
        >
          Ingredientes
        </h4>
        <span className="text-xs font-medium text-ink-muted">
          {match.have} de {match.total} disponibles
        </span>
      </div>

      <ul className="mt-3 divide-y divide-line/70">
        {recipe.haveIngredients.map((ingredient) => (
          <li
            key={`${ingredient.quantity}-${ingredient.name}`}
            className="flex items-start gap-3 py-2.5"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-herb-soft text-herb"
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            <p className="text-[15px] leading-relaxed text-ink/80 sm:text-base">
              <span className="font-semibold text-ink">
                {ingredient.quantity}
              </span>{' '}
              {ingredient.name}
            </p>
          </li>
        ))}
      </ul>

      {match.missing > 0 && (
        <div className="mt-4 rounded-card border border-warning/20 bg-warning-soft/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-warning">
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              {match.missing === 1
                ? 'Te falta 1 ingrediente'
                : `Te faltan ${match.missing} ingredientes`}
            </p>
            <button
              type="button"
              onClick={handleCopyMissing}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-warning/25 bg-white/85 px-4 text-[13px] font-semibold text-warning transition duration-200 hover:bg-white focus-visible:outline-offset-2 focus-visible:outline-warning active:scale-[0.98] motion-reduce:transform-none"
            >
              {copyStatus === 'copied' ? (
                <Check
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={2.5}
                />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
              {copyStatus === 'copied' ? 'Copiado' : 'Copiar faltantes'}
            </button>
          </div>

          <ul className="mt-2.5 space-y-2">
            {recipe.missingIngredients.map((ingredient) => (
              <li
                key={`${ingredient.quantity}-${ingredient.name}`}
                className="flex items-start gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning"
                >
                  <Plus className="size-3.5" strokeWidth={2.6} />
                </span>
                <p className="text-[15px] leading-relaxed text-ink/85 sm:text-base">
                  <span className="font-semibold text-ink">
                    {ingredient.quantity}
                  </span>{' '}
                  {ingredient.name}
                </p>
              </li>
            ))}
          </ul>

          {copyStatus === 'error' && (
            <p role="alert" className="mt-3 text-xs font-medium text-warning">
              No se han podido copiar. Selecciona la lista y cópiala
              manualmente.
            </p>
          )}

          <p role="status" aria-live="polite" className="sr-only">
            {copyStatus === 'copied'
              ? 'Ingredientes que faltan copiados al portapapeles.'
              : ''}
          </p>
        </div>
      )}
    </section>
  )
}

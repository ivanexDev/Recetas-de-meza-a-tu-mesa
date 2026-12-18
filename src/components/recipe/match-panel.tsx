import { CircleAlert, CircleCheck } from 'lucide-react'
import { cleanIngredientName, formatList, getRecipeMatch } from '@/lib/recipe'
import type { Recipe } from '@/types/recipe'

interface MatchPanelProps {
  recipe: Recipe
  headingId: string
}

export function MatchPanel({ recipe, headingId }: MatchPanelProps) {
  const match = getRecipeMatch(recipe)
  const missingNames = recipe.missingIngredients.map((ingredient) =>
    cleanIngredientName(ingredient.name),
  )

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-card border border-herb/15 bg-herb-soft/60 p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h4
          id={headingId}
          className="text-xs font-semibold tracking-[0.16em] text-herb uppercase"
        >
          Coincidencia
        </h4>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-herb">
          <CircleCheck aria-hidden="true" className="size-3.5" />
          {match.have} de {match.total}
        </span>
      </div>

      <p className="mt-3 flex items-baseline gap-2.5">
        <span className="shrink-0 font-display text-5xl leading-none font-semibold tracking-[-0.03em] whitespace-nowrap text-ink">
          {match.percent} %
        </span>
        <span className="max-w-[10rem] min-w-0 text-sm leading-snug font-medium text-ink/70">
          de los ingredientes de la receta
        </span>
      </p>

      <div
        role="progressbar"
        aria-label={`Coincidencia de ingredientes: ${match.percent} %`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={match.percent}
        className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/80"
      >
        <div
          className="h-full rounded-full bg-herb transition-[width] duration-500"
          style={{ width: `${match.percent}%` }}
        />
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ink/80">
        {match.missing > 0 ? (
          <>
            <CircleAlert
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-warning"
            />
            <span>
              Tienes {match.have} de {match.total} ingredientes. Te falta{' '}
              <strong className="font-semibold text-ink">
                {formatList(missingNames)}
              </strong>
              .
            </span>
          </>
        ) : (
          <>
            <CircleCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-herb"
            />
            <span>Lo tienes todo: puedes cocinarla sin comprar nada.</span>
          </>
        )}
      </p>
    </section>
  )
}

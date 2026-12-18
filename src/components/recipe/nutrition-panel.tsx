import type { RecipeNutrition } from '@/types/recipe'

interface NutritionPanelProps {
  nutrition: RecipeNutrition
  headingId: string
}

export function NutritionPanel({ nutrition, headingId }: NutritionPanelProps) {
  const macros = [
    { id: 'protein', label: 'Proteínas', value: nutrition.protein },
    { id: 'carbs', label: 'Carbohidratos', value: nutrition.carbs },
    { id: 'fat', label: 'Grasas', value: nutrition.fat },
    { id: 'fiber', label: 'Fibra', value: nutrition.fiber },
  ]

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-card border border-line/80 bg-surface-muted/50 p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h4
          id={headingId}
          className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase"
        >
          Información nutricional
        </h4>
        <span className="text-[11px] font-medium whitespace-nowrap text-ink-muted">
          Por porción
        </span>
      </div>

      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-4xl leading-none font-semibold tracking-[-0.03em] text-ink">
          {nutrition.calories}
        </span>
        <span className="text-sm font-semibold text-ink-muted">kcal</span>
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-4 sm:grid-cols-4">
        {macros.map((macro) => (
          <div key={macro.id}>
            <dt className="text-xs leading-none text-ink-muted">
              {macro.label}
            </dt>
            <dd className="mt-1.5 text-[15px] font-semibold text-ink tabular-nums">
              {macro.value} g
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

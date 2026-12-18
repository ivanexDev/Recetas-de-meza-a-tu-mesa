interface RecipeStepsProps {
  steps: string[]
  headingId: string
}

export function RecipeSteps({ steps, headingId }: RecipeStepsProps) {
  return (
    <section aria-labelledby={headingId}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4
          id={headingId}
          className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink"
        >
          Preparación
        </h4>
        <span className="text-xs font-medium text-ink-muted">
          {steps.length} pasos
        </span>
      </div>

      <ol className="mt-4 space-y-4 sm:space-y-5">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-sm font-bold text-accent"
            >
              {index + 1}
            </span>
            <p className="pt-0.5 text-[15px] leading-relaxed text-ink/85 sm:text-base">
              {step}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

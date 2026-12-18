import { Skeleton } from '@/components/ui/skeleton'

const HEADER_CHIPS = [
  { id: 'pollo', width: 'w-16' },
  { id: 'arroz', width: 'w-20' },
  { id: 'tomate', width: 'w-14' },
  { id: 'cebolla', width: 'w-24' },
  { id: 'ajo', width: 'w-16' },
]
const META_CELLS = [
  { id: 'time', border: 'border-b border-line lg:border-b-0' },
  {
    id: 'servings',
    border: 'border-b border-l border-line lg:border-b-0',
  },
  { id: 'difficulty', border: 'lg:border-l lg:border-line' },
  { id: 'missing', border: 'border-l border-line' },
]
const INGREDIENT_ROWS = ['a', 'b', 'c', 'd', 'e', 'f']
const STEP_ROWS = ['a', 'b', 'c', 'd']
const SIDEBAR_PANELS = ['h-48', 'h-[10.5rem]', 'h-32']
const ALTERNATIVE_CARDS = ['a', 'b']
const ALTERNATIVE_META = ['w-16', 'w-20', 'w-24']

export function RecipeSkeleton() {
  return (
    <div aria-hidden="true" className="motion-safe:animate-recipe-enter">
      {/* Cabecera de resultados */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-2xl space-y-3">
          <Skeleton className="h-3.5 w-24 rounded-full" />
          <Skeleton className="h-9 w-72 max-w-full rounded-control sm:h-10 sm:w-96" />
          <Skeleton className="h-4 w-80 max-w-full rounded-full" />
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
          <div className="flex flex-wrap gap-2">
            {HEADER_CHIPS.map((chip) => (
              <Skeleton
                key={chip.id}
                className={`h-7 rounded-full ${chip.width}`}
              />
            ))}
          </div>
          <Skeleton className="h-11 w-44 rounded-full" />
        </div>
      </div>

      {/* Receta destacada */}
      <div className="mt-6 overflow-hidden rounded-hero border border-line/70 bg-surface shadow-soft sm:mt-8">
        <Skeleton className="aspect-[4/3] w-full rounded-none sm:aspect-[16/9] lg:aspect-[21/9]" />

        <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
          {META_CELLS.map((cell) => (
            <div
              key={cell.id}
              className={`flex items-center gap-3 p-4 sm:p-5 lg:p-6 ${cell.border}`}
            >
              <Skeleton className="hidden size-10 shrink-0 rounded-full sm:block" />
              <div className="w-full space-y-2">
                <Skeleton className="h-3 w-16 rounded-full" />
                <Skeleton className="h-5 w-24 rounded-md" />
                <Skeleton className="h-3 w-28 max-w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-9 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <div className="space-y-9 lg:col-span-7">
            <div className="space-y-2.5">
              <Skeleton className="h-4 w-full rounded-full" />
              <Skeleton className="h-4 w-11/12 rounded-full" />
              <Skeleton className="h-4 w-3/5 rounded-full" />
            </div>

            <div>
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-7 w-40 rounded-md" />
                <Skeleton className="h-3 w-28 rounded-full" />
              </div>
              <div className="mt-4 space-y-0.5">
                {INGREDIENT_ROWS.map((row, index) => (
                  <div
                    key={row}
                    className="flex items-center gap-3 border-b border-line/60 py-3 last:border-b-0"
                  >
                    <Skeleton className="size-5 shrink-0 rounded-full" />
                    <Skeleton
                      className={`h-4 max-w-full rounded-full ${
                        index % 2 === 0 ? 'w-48' : 'w-56'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-card border border-line/70 bg-surface-muted/50 p-4">
                <Skeleton className="h-4 w-36 rounded-full" />
                <Skeleton className="mt-4 h-4 w-44 max-w-full rounded-full" />
              </div>
            </div>

            <div>
              <Skeleton className="h-7 w-36 rounded-md" />
              <div className="mt-5 space-y-5">
                {STEP_ROWS.map((row, index) => (
                  <div key={row} className="flex gap-4">
                    <Skeleton className="size-8 shrink-0 rounded-full" />
                    <div className="flex-1 space-y-2 pt-1">
                      <Skeleton className="h-4 w-full rounded-full" />
                      <Skeleton
                        className={`h-4 rounded-full ${
                          index === STEP_ROWS.length - 1 ? 'w-1/3' : 'w-2/3'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            {SIDEBAR_PANELS.map((height) => (
              <Skeleton key={height} className={`rounded-card ${height}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Alternativas */}
      <div className="mt-10 sm:mt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <Skeleton className="h-8 w-64 max-w-full rounded-md" />
          <Skeleton className="h-4 w-56 max-w-full rounded-full" />
        </div>
        <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
          {ALTERNATIVE_CARDS.map((card) => (
            <div
              key={card}
              className="overflow-hidden rounded-card border border-line/70 bg-surface shadow-soft"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="space-y-3 p-5 sm:p-6">
                <Skeleton className="h-7 w-3/4 rounded-md" />
                <Skeleton className="h-4 w-full rounded-full" />
                <Skeleton className="h-4 w-5/6 rounded-full" />
                <div className="flex gap-4 pt-2">
                  {ALTERNATIVE_META.map((width) => (
                    <Skeleton
                      key={width}
                      className={`h-4 rounded-full ${width}`}
                    />
                  ))}
                </div>
                <Skeleton className="mt-2 h-9 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

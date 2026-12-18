import type { LucideIcon } from 'lucide-react'
import {
  ChefHat,
  CircleAlert,
  CircleCheck,
  Clock3,
  UsersRound,
} from 'lucide-react'
import { cleanIngredientName, formatList, getRecipeMatch } from '@/lib/recipe'
import type { Recipe } from '@/types/recipe'

interface MetaItem {
  id: string
  label: string
  value: string
  hint: string
  icon: LucideIcon
  iconTone: string
}

const META_CELL_BORDERS = [
  'border-b border-line lg:border-b-0',
  'border-b border-l border-line lg:border-b-0',
  'lg:border-l lg:border-line',
  'border-l border-line',
]

interface RecipeMetaBarProps {
  recipe: Recipe
}

export function RecipeMetaBar({ recipe }: RecipeMetaBarProps) {
  const match = getRecipeMatch(recipe)
  const missingCount = match.missing
  const missingNames = recipe.missingIngredients.map((ingredient) =>
    cleanIngredientName(ingredient.name),
  )
  const missingHint =
    missingCount > 0
      ? `${formatList(missingNames.slice(0, 2))}${missingCount > 2 ? ` y ${missingCount - 2} más` : ''}`
      : 'Lo tienes todo para cocinar'

  const items: MetaItem[] = [
    {
      id: 'time',
      label: 'Tiempo total',
      value: `${recipe.totalMinutes} min`,
      hint: `${recipe.prepMinutes} min prep · ${recipe.cookMinutes} min cocción`,
      icon: Clock3,
      iconTone: 'bg-accent-soft text-accent',
    },
    {
      id: 'servings',
      label: 'Porciones',
      value: `${recipe.servings}`,
      hint: recipe.servings === 1 ? 'porción' : 'porciones',
      icon: UsersRound,
      iconTone: 'bg-herb-soft text-herb',
    },
    {
      id: 'difficulty',
      label: 'Dificultad',
      value: recipe.difficulty,
      hint:
        recipe.difficulty === 'Fácil'
          ? 'Apta para principiantes'
          : 'Con algo de práctica',
      icon: ChefHat,
      iconTone: 'bg-surface-muted text-ink-muted',
    },
    missingCount > 0
      ? {
          id: 'missing',
          label: 'Te falta',
          value:
            missingCount === 1
              ? '1 ingrediente'
              : `${missingCount} ingredientes`,
          hint: missingHint,
          icon: CircleAlert,
          iconTone: 'bg-warning-soft text-warning',
        }
      : {
          id: 'missing',
          label: 'Te falta',
          value: 'Nada',
          hint: missingHint,
          icon: CircleCheck,
          iconTone: 'bg-herb-soft text-herb',
        },
  ]

  return (
    <dl className="grid grid-cols-2 border-b border-line bg-surface lg:grid-cols-4">
      {items.map((item, index) => {
        const Icon = item.icon

        return (
          <div
            key={item.id}
            className={`flex items-start gap-3 p-4 sm:p-5 lg:p-6 ${META_CELL_BORDERS[index]}`}
          >
            <span
              aria-hidden="true"
              className={`hidden size-10 shrink-0 items-center justify-center rounded-full sm:flex ${item.iconTone}`}
            >
              <Icon className="size-[18px]" />
            </span>
            <div className="min-w-0">
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-xl leading-tight font-semibold tracking-[-0.01em] text-ink">
                {item.value}
              </dd>
              <dd className="mt-0.5 text-xs leading-snug text-ink-muted">
                {item.hint}
              </dd>
            </div>
          </div>
        )
      })}
    </dl>
  )
}

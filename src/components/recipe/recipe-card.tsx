import { useId } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  Clock3,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import { getRecipeMatch } from '@/lib/recipe'
import type { Recipe } from '@/types/recipe'

interface RecipeCardProps {
  recipe: Recipe
  onSelect: (recipeId: string) => void
}

export function RecipeCard({ recipe, onSelect }: RecipeCardProps) {
  const titleId = useId()
  const match = getRecipeMatch(recipe)

  return (
    <article
      aria-labelledby={titleId}
      className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line/80 bg-surface shadow-soft transition duration-300 ease-out focus-within:-translate-y-1 focus-within:border-accent/25 focus-within:shadow-card hover:-translate-y-1 hover:border-accent/25 hover:shadow-card motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
        <Image
          src={recipe.image}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 544px, (min-width: 768px) calc(50vw - 3rem), calc(100vw - 2.5rem)"
          className="object-cover transition duration-500 ease-out group-focus-within:scale-[1.04] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/45 via-transparent to-transparent"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs leading-none font-semibold text-ink shadow-soft backdrop-blur-sm">
          <Sparkles
            aria-hidden="true"
            className="size-3.5 text-accent"
            strokeWidth={2.2}
          />
          {match.percent} % de coincidencia
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h4
          id={titleId}
          className="font-display text-[1.45rem] leading-[1.15] font-semibold tracking-[-0.015em] text-ink sm:text-2xl"
        >
          {recipe.title}
        </h4>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          {recipe.summary}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-semibold text-ink-muted">
          <li className="inline-flex items-center gap-1.5">
            <Clock3
              aria-hidden="true"
              className="size-4 text-ink-muted/80"
              strokeWidth={2.2}
            />
            {recipe.totalMinutes} min
          </li>
          <li className="inline-flex items-center gap-1.5">
            <UsersRound
              aria-hidden="true"
              className="size-4 text-ink-muted/80"
              strokeWidth={2.2}
            />
            {recipe.servings} porciones
          </li>
          {match.missing > 0 ? (
            <li className="inline-flex items-center gap-1.5 text-warning">
              <CircleAlert
                aria-hidden="true"
                className="size-4"
                strokeWidth={2.2}
              />
              {match.missing === 1
                ? 'Falta 1 ingrediente'
                : `Faltan ${match.missing} ingredientes`}
            </li>
          ) : (
            <li className="inline-flex items-center gap-1.5 text-herb">
              <CircleCheck
                aria-hidden="true"
                className="size-4"
                strokeWidth={2.2}
              />
              Lo tienes todo
            </li>
          )}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-line/70 pt-4">
            <span className="text-sm font-semibold text-accent">
              Ver como principal
            </span>
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent transition duration-300 group-focus-within:bg-accent group-focus-within:text-white group-hover:bg-accent group-hover:text-white"
            >
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
                strokeWidth={2.2}
              />
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(recipe.id)}
        aria-pressed={false}
        aria-label={`Ver ${recipe.title} como receta principal`}
        className="absolute inset-0 z-10 rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      />
    </article>
  )
}

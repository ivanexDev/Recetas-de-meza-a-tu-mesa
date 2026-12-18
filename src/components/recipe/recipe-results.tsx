import type { RefObject } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { FeaturedRecipe } from '@/components/recipe/featured-recipe'
import { RecipeCard } from '@/components/recipe/recipe-card'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import type { Recipe, RecipeResponse } from '@/types/recipe'

const MAX_VISIBLE_INGREDIENTS = 8

interface RecipeResultsProps {
  response: RecipeResponse
  selectedRecipe: Recipe
  alternatives: Recipe[]
  onSelectRecipe: (recipeId: string) => void
  onAdjustIngredients: () => void
  headingRef: RefObject<HTMLHeadingElement | null>
  featuredTitleRef: RefObject<HTMLHeadingElement | null>
}

export function RecipeResults({
  response,
  selectedRecipe,
  alternatives,
  onSelectRecipe,
  onAdjustIngredients,
  headingRef,
  featuredTitleRef,
}: RecipeResultsProps) {
  const visibleIngredients = response.inputIngredients.slice(
    0,
    MAX_VISIBLE_INGREDIENTS,
  )
  const hiddenCount =
    response.inputIngredients.length - visibleIngredients.length

  return (
    <div className="motion-safe:animate-recipe-enter">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Tus recetas
          </p>
          <h2
            id="results-heading"
            ref={headingRef}
            tabIndex={-1}
            className="mt-2 scroll-mt-28 font-display text-section font-semibold text-balance text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Recetas para tus ingredientes
          </h2>
          <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Hemos preparado tres ideas con lo que tienes. Esta es nuestra
            recomendación principal; debajo encontrarás dos alternativas.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
          <ul
            aria-label="Ingredientes que has incluido"
            className="flex flex-wrap gap-2"
          >
            {visibleIngredients.map((ingredient) => (
              <li key={ingredient}>
                <Chip>{ingredient}</Chip>
              </li>
            ))}
            {hiddenCount > 0 && (
              <li>
                <Chip className="border-accent/25 bg-accent-soft text-accent">
                  +{hiddenCount} más
                </Chip>
              </li>
            )}
          </ul>
          <Button
            variant="secondary"
            size="sm"
            onClick={onAdjustIngredients}
            aria-controls="ingredients"
          >
            <SlidersHorizontal aria-hidden="true" className="size-4" />
            Ajustar ingredientes
          </Button>
        </div>
      </div>

      <div className="mt-6 sm:mt-8">
        <FeaturedRecipe recipe={selectedRecipe} titleRef={featuredTitleRef} />
      </div>

      {alternatives.length > 0 && (
        <section
          aria-labelledby="alternatives-heading"
          className="mt-10 sm:mt-14"
        >
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <h3
              id="alternatives-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.75rem]"
            >
              Otras opciones para hoy
            </h3>
            <p className="text-sm text-ink-muted">
              Selecciona una alternativa para verla como receta principal.
            </p>
          </div>

          <ul className="mt-5 grid list-none gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
            {alternatives.map((recipe) => (
              <li key={recipe.id} className="h-full">
                <RecipeCard recipe={recipe} onSelect={onSelectRecipe} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

import { useId, type RefObject } from 'react'
import { Lightbulb } from 'lucide-react'
import { IngredientList } from '@/components/recipe/ingredient-list'
import { MatchPanel } from '@/components/recipe/match-panel'
import { NutritionPanel } from '@/components/recipe/nutrition-panel'
import { RecipeHero } from '@/components/recipe/recipe-hero'
import { RecipeMetaBar } from '@/components/recipe/recipe-meta-bar'
import { RecipeSteps } from '@/components/recipe/recipe-steps'
import type { Recipe } from '@/types/recipe'

interface FeaturedRecipeProps {
  recipe: Recipe
  titleRef?: RefObject<HTMLHeadingElement | null>
}

export function FeaturedRecipe({ recipe, titleRef }: FeaturedRecipeProps) {
  const id = useId()
  const titleId = `${id}-title`
  const ingredientsId = `${id}-ingredients`
  const stepsId = `${id}-steps`
  const matchId = `${id}-match`
  const nutritionId = `${id}-nutrition`
  const tipId = `${id}-tip`

  return (
    <article
      aria-labelledby={titleId}
      className="overflow-hidden rounded-hero border border-line/80 bg-surface shadow-card"
    >
      <RecipeHero recipe={recipe} titleId={titleId} titleRef={titleRef} />
      <RecipeMetaBar recipe={recipe} />

      <div className="grid gap-9 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        <div className="space-y-9 lg:col-span-7">
          <p className="text-[17px] leading-relaxed text-ink/80 sm:text-lg">
            {recipe.summary}
          </p>

          <IngredientList
            key={recipe.id}
            recipe={recipe}
            headingId={ingredientsId}
          />

          <RecipeSteps steps={recipe.steps} headingId={stepsId} />
        </div>

        <aside
          aria-label="Detalles de la receta"
          className="space-y-5 lg:col-span-5"
        >
          <MatchPanel recipe={recipe} headingId={matchId} />
          <NutritionPanel
            nutrition={recipe.nutrition}
            headingId={nutritionId}
          />

          <section
            aria-labelledby={tipId}
            className="rounded-card border border-accent/15 bg-accent-soft/60 p-5 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-accent shadow-soft"
              >
                <Lightbulb className="size-[18px]" />
              </span>
              <div>
                <h4
                  id={tipId}
                  className="font-display text-xl leading-none font-semibold text-ink"
                >
                  Consejo de cocina
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                  {recipe.tip}
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </article>
  )
}

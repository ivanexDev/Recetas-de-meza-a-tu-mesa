import type { Ref } from 'react'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { getRecipeMatch } from '@/lib/recipe'
import type { Recipe } from '@/types/recipe'

interface RecipeHeroProps {
  recipe: Recipe
  titleId: string
  titleRef?: Ref<HTMLHeadingElement>
}

export function RecipeHero({ recipe, titleId, titleRef }: RecipeHeroProps) {
  const match = getRecipeMatch(recipe)

  return (
    <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-surface-muted sm:aspect-[16/9] lg:aspect-[21/9]">
      <Image
        src={recipe.image}
        alt={recipe.imageAlt}
        fill
        preload
        placeholder="blur"
        sizes="(min-width: 1280px) 1104px, (min-width: 1024px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
        className="object-cover object-[50%_44%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/40 to-ink/10"
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-6 lg:p-8">
        <Badge className="bg-white/92 text-ink shadow-soft backdrop-blur-sm">
          <Sparkles
            aria-hidden="true"
            className="size-3.5 text-accent"
            strokeWidth={2.2}
          />
          <span className="sm:hidden">Destacada</span>
          <span className="hidden sm:inline">Receta destacada</span>
        </Badge>
        <Badge
          tone="accent"
          className="shadow-[0_12px_26px_-14px_rgba(31,27,24,0.65)]"
        >
          {match.percent} %
          <span className="hidden sm:inline">de coincidencia</span>
          <span className="sr-only sm:hidden"> de coincidencia</span>
        </Badge>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
        <h3
          id={titleId}
          ref={titleRef}
          tabIndex={-1}
          className="max-w-3xl scroll-mt-28 font-display text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.025em] text-balance text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-4xl lg:text-[3.25rem]"
        >
          {recipe.title}
        </h3>
      </div>
    </div>
  )
}

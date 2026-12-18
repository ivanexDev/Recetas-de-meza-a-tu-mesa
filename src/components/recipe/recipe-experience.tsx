'use client'

import { useCallback, useEffect, useRef } from 'react'
import { Sparkles } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { IngredientComposer } from '@/components/recipe/ingredient-composer'
import { RecipeError } from '@/components/recipe/recipe-error'
import { RecipeResults } from '@/components/recipe/recipe-results'
import { RecipeSkeleton } from '@/components/recipe/recipe-skeleton'
import { useRecipeGenerator } from '@/hooks/use-recipe-generator'

export function RecipeExperience() {
  const {
    status,
    response,
    selectedRecipe,
    alternatives,
    error,
    generate,
    retry,
    selectRecipe,
  } = useRecipeGenerator()

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null)
  const featuredTitleRef = useRef<HTMLHeadingElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)
  const shouldFocusFeaturedRef = useRef(false)

  const isLoading = status === 'loading'

  // Al terminar la generación, llevamos el foco al título de resultados.
  useEffect(() => {
    if (status !== 'success') return
    resultsHeadingRef.current?.focus()
  }, [status])

  // Si falla, el bloque de error recibe el foco para que se anuncie y se lea.
  useEffect(() => {
    if (status !== 'error') return
    errorRef.current?.focus()
  }, [status])

  // Al elegir una alternativa, el foco pasa al título de la nueva destacada.
  useEffect(() => {
    if (status !== 'success' || !shouldFocusFeaturedRef.current) return
    shouldFocusFeaturedRef.current = false
    featuredTitleRef.current?.focus()
  }, [status, selectedRecipe?.id])

  const handleSelectRecipe = useCallback(
    (recipeId: string) => {
      shouldFocusFeaturedRef.current = true
      selectRecipe(recipeId)
    },
    [selectRecipe],
  )

  const handleAdjustIngredients = useCallback(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    const end = textarea.value.length
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    textarea.focus({ preventScroll: true })
    textarea.setSelectionRange(end, end)
    textarea.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [])

  const statusMessage = isLoading
    ? 'Generando recetas con tus ingredientes…'
    : status === 'success' && response
      ? `Listo: hemos preparado ${response.recipes.length} recetas.`
      : ''

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {statusMessage}
      </div>

      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-28 right-[-8rem] size-[22rem] rounded-full bg-accent-soft/80 blur-3xl sm:size-[30rem]" />
          <div className="absolute top-44 left-[-9rem] size-[20rem] rounded-full bg-herb-soft/90 blur-3xl sm:size-[28rem]" />
        </div>

        <Container>
          <div className="mx-auto max-w-[760px]">
            <div className="text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-muted shadow-soft backdrop-blur-sm">
                <Sparkles
                  aria-hidden="true"
                  className="size-3.5 text-accent"
                  strokeWidth={2.2}
                />
                Tu asistente de cocina con IA
              </p>
              <h1
                id="hero-title"
                className="mt-5 font-display text-display font-semibold text-balance text-ink sm:mt-6"
              >
                Dinos qué tienes y te decimos{' '}
                <em className="text-accent italic">qué cocinar</em>.
              </h1>
              <p className="mx-auto mt-5 max-w-[36rem] text-lead text-ink-muted sm:mt-6">
                Escribe los ingredientes que hay en tu cocina y te propondremos
                tres recetas: una recomendación principal y dos alternativas,
                aprovechando lo que ya tienes.
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              <IngredientComposer
                textareaRef={textareaRef}
                isLoading={isLoading}
                onGenerate={generate}
              />
            </div>
          </div>
        </Container>
      </section>

      {status !== 'idle' && (
        <section
          aria-label="Recetas generadas"
          aria-busy={isLoading}
          className="pb-4 sm:pb-6"
        >
          <Container>
            {isLoading && <RecipeSkeleton />}
            {status === 'error' && error && (
              <RecipeError
                message={error}
                onRetry={retry}
                onAdjustIngredients={handleAdjustIngredients}
                containerRef={errorRef}
              />
            )}
            {status === 'success' && response && selectedRecipe && (
              <RecipeResults
                response={response}
                selectedRecipe={selectedRecipe}
                alternatives={alternatives}
                onSelectRecipe={handleSelectRecipe}
                onAdjustIngredients={handleAdjustIngredients}
                headingRef={resultsHeadingRef}
                featuredTitleRef={featuredTitleRef}
              />
            )}
          </Container>
        </section>
      )}
    </>
  )
}

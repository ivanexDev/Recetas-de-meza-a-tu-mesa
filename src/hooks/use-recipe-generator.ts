'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { getMockResponse } from '@/data/mock-recipes'
import { parseIngredients } from '@/lib/recipe'
import type { GenerationStatus, Recipe, RecipeResponse } from '@/types/recipe'

const GENERATION_DELAY_MS = 1500

export interface UseRecipeGeneratorResult {
  status: GenerationStatus
  response: RecipeResponse | null
  selectedRecipe: Recipe | null
  alternatives: Recipe[]
  generate: (rawInput: string) => void
  selectRecipe: (recipeId: string) => void
}

export function useRecipeGenerator(): UseRecipeGeneratorResult {
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [response, setResponse] = useState<RecipeResponse | null>(null)
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const generate = useCallback((rawInput: string) => {
    const inputIngredients = parseIngredients(rawInput)

    if (inputIngredients.length === 0) return

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    setStatus('loading')
    setResponse(null)
    setSelectedRecipeId(null)

    timeoutRef.current = setTimeout(() => {
      const nextResponse = getMockResponse(inputIngredients)

      setResponse(nextResponse)
      setSelectedRecipeId(nextResponse.recipes[0]?.id ?? null)
      setStatus('success')
      timeoutRef.current = null
    }, GENERATION_DELAY_MS)
  }, [])

  const selectRecipe = useCallback((recipeId: string) => {
    setSelectedRecipeId(recipeId)
  }, [])

  const selectedRecipe =
    response && selectedRecipeId
      ? (response.recipes.find((recipe) => recipe.id === selectedRecipeId) ??
        null)
      : null

  const alternatives =
    response && selectedRecipeId
      ? response.recipes.filter((recipe) => recipe.id !== selectedRecipeId)
      : []

  return {
    status,
    response,
    selectedRecipe,
    alternatives,
    generate,
    selectRecipe,
  }
}

'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { parseIngredients } from '@/lib/recipe'
import type { GenerationStatus, Recipe, RecipeResponse } from '@/types/recipe'

const DEFAULT_ERROR_MESSAGE =
  'No hemos podido generar las recetas. Inténtalo de nuevo.'

export interface UseRecipeGeneratorResult {
  status: GenerationStatus
  response: RecipeResponse | null
  selectedRecipe: Recipe | null
  alternatives: Recipe[]
  error: string | null
  generate: (rawInput: string) => void
  retry: () => void
  selectRecipe: (recipeId: string) => void
}

function getErrorMessage(data: unknown): string {
  if (data && typeof data === 'object' && 'error' in data) {
    const message = (data as { error?: unknown }).error
    if (typeof message === 'string' && message.trim().length > 0) return message
  }
  return DEFAULT_ERROR_MESSAGE
}

function isRecipeResponse(value: unknown): value is RecipeResponse {
  if (!value || typeof value !== 'object') return false

  const candidate = value as {
    inputIngredients?: unknown
    recipes?: unknown
  }

  return (
    Array.isArray(candidate.inputIngredients) &&
    candidate.inputIngredients.every((item) => typeof item === 'string') &&
    Array.isArray(candidate.recipes) &&
    candidate.recipes.length > 0 &&
    candidate.recipes.every(
      (recipe) =>
        !!recipe &&
        typeof recipe === 'object' &&
        typeof (recipe as { id?: unknown }).id === 'string' &&
        typeof (recipe as { image?: unknown }).image === 'string',
    )
  )
}

export function useRecipeGenerator(): UseRecipeGeneratorResult {
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [response, setResponse] = useState<RecipeResponse | null>(null)
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const abortRef = useRef<AbortController | null>(null)
  const lastRawInputRef = useRef<string | null>(null)

  useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  const generate = useCallback((rawInput: string) => {
    const inputIngredients = parseIngredients(rawInput)

    if (inputIngredients.length === 0) return

    lastRawInputRef.current = rawInput
    abortRef.current?.abort()

    const controller = new AbortController()
    abortRef.current = controller

    setStatus('loading')
    setError(null)
    setResponse(null)
    setSelectedRecipeId(null)

    void (async () => {
      try {
        const res = await fetch('/api/recipes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ingredients: inputIngredients }),
          signal: controller.signal,
        })

        const data: unknown = await res.json().catch(() => null)

        if (!res.ok) throw new Error(getErrorMessage(data))
        if (!isRecipeResponse(data)) throw new Error(DEFAULT_ERROR_MESSAGE)

        setResponse(data)
        setSelectedRecipeId(data.recipes[0]?.id ?? null)
        setStatus('success')
      } catch (err) {
        if (controller.signal.aborted) return

        setError(
          err instanceof Error && err.message
            ? err.message
            : DEFAULT_ERROR_MESSAGE,
        )
        setStatus('error')
      }
    })()
  }, [])

  const retry = useCallback(() => {
    const lastRawInput = lastRawInputRef.current
    if (lastRawInput !== null) generate(lastRawInput)
  }, [generate])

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
    error,
    generate,
    retry,
    selectRecipe,
  }
}

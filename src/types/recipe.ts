import type { StaticImageData } from 'next/image'

export type GenerationStatus = 'idle' | 'loading' | 'success'

export type RecipeDifficulty = 'Fácil' | 'Media'

export interface RecipeIngredient {
  quantity: string
  name: string
}

export interface RecipeNutrition {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
}

export interface Recipe {
  id: string
  title: string
  summary: string
  image: StaticImageData
  imageAlt: string
  servings: number
  totalMinutes: number
  prepMinutes: number
  cookMinutes: number
  difficulty: RecipeDifficulty
  haveIngredients: RecipeIngredient[]
  missingIngredients: RecipeIngredient[]
  steps: string[]
  nutrition: RecipeNutrition
  tip: string
}

export interface RecipeResponse {
  inputIngredients: string[]
  recipes: Recipe[]
}

export interface RecipeMatch {
  have: number
  missing: number
  total: number
  percent: number
}

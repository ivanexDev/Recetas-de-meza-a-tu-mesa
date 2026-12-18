import { z } from 'zod'

export const ingredientSchema = z.object({
  quantity: z.string().min(1).max(40),
  name: z.string().min(1).max(80),
})

export const recipeDraftSchema = z.object({
  title: z.string().min(3).max(90),
  summary: z.string().min(20).max(320),
  imageAlt: z.string().min(10).max(160),
  imagePrompt: z.string().min(20).max(500),
  servings: z.number().int().min(1).max(12),
  totalMinutes: z.number().int().min(5).max(240),
  prepMinutes: z.number().int().min(0).max(240),
  cookMinutes: z.number().int().min(0).max(240),
  difficulty: z.enum(['Fácil', 'Media']),
  haveIngredients: z.array(ingredientSchema).min(1).max(15),
  missingIngredients: z.array(ingredientSchema).max(8),
  steps: z.array(z.string().min(10).max(400)).min(2).max(12),
  nutrition: z.object({
    calories: z.number().int().min(50).max(2000),
    protein: z.number().int().min(0).max(200),
    carbs: z.number().int().min(0).max(300),
    fat: z.number().int().min(0).max(200),
    fiber: z.number().int().min(0).max(80),
  }),
  tip: z.string().min(10).max(300),
})

export const recipeDraftsSchema = z.object({
  recipes: z.array(recipeDraftSchema).length(3),
})

export type RecipeDraft = z.infer<typeof recipeDraftSchema>
export type RecipeDrafts = z.infer<typeof recipeDraftsSchema>

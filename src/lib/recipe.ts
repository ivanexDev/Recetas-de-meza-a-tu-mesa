import type { Recipe, RecipeIngredient, RecipeMatch } from '@/types/recipe'

/**
 * Convierte el texto del usuario en una lista limpia de ingredientes.
 * Acepta comas, punto y coma y saltos de línea como separadores.
 */
export function parseIngredients(rawInput: string): string[] {
  const seen = new Set<string>()
  const ingredients: string[] = []

  for (const part of rawInput.split(/[,\n;]+/)) {
    const ingredient = part.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es')

    if (!ingredient) continue

    const key = ingredient.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

    if (seen.has(key)) continue

    seen.add(key)
    ingredients.push(ingredient)
  }

  return ingredients
}

export function getRecipeMatch(recipe: Recipe): RecipeMatch {
  const have = recipe.haveIngredients.length
  const missing = recipe.missingIngredients.length
  const total = have + missing

  return {
    have,
    missing,
    total,
    percent: total === 0 ? 0 : Math.round((have / total) * 100),
  }
}

export function cleanIngredientName(name: string): string {
  return name.replace(/^(de|del)\s+/i, '')
}

export function formatList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? ''

  return `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`
}

export function formatIngredientLine(ingredient: RecipeIngredient): string {
  return `${ingredient.quantity} ${ingredient.name}`.trim()
}

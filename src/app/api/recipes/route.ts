import { FALLBACK_IMAGES } from '@/data/mock-recipes'
import { AiError, generateRecipeDrafts } from '@/lib/ai/gemini'
import { generateRecipeImage } from '@/lib/images/cloudflare'
import { checkRateLimit, getClientKey } from '@/lib/rate-limit'
import { parseIngredients } from '@/lib/recipe'
import type { Recipe, RecipeResponse } from '@/types/recipe'

// Las imágenes se generan en paralelo después del texto; 120 s da margen de
// sobra en Vercel Hobby (el máximo permitido es 300 s).
export const maxDuration = 120

const MAX_INGREDIENTS = 20
const MAX_INGREDIENT_LENGTH = 60

const INVALID_INPUT_MESSAGE = `Envía entre 1 y ${MAX_INGREDIENTS} ingredientes, cada uno de menos de ${MAX_INGREDIENT_LENGTH} caracteres.`

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'El cuerpo de la petición debe ser JSON válido.' },
      { status: 400 },
    )
  }

  const raw =
    body && typeof body === 'object'
      ? (body as { ingredients?: unknown }).ingredients
      : undefined

  if (
    !Array.isArray(raw) ||
    raw.length === 0 ||
    raw.length > MAX_INGREDIENTS ||
    raw.some(
      (item) =>
        typeof item !== 'string' ||
        item.trim().length === 0 ||
        item.length > MAX_INGREDIENT_LENGTH,
    )
  ) {
    return Response.json({ error: INVALID_INPUT_MESSAGE }, { status: 400 })
  }

  const ingredients = parseIngredients((raw as string[]).join(', '))
  if (ingredients.length === 0) {
    return Response.json(
      { error: 'No hemos encontrado ingredientes válidos.' },
      { status: 400 },
    )
  }

  const rateLimit = checkRateLimit(getClientKey(request))
  if (!rateLimit.allowed) {
    return Response.json(
      { error: 'Demasiadas generaciones seguidas. Espera un momento.' },
      {
        status: 429,
        headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) },
      },
    )
  }

  try {
    const drafts = await generateRecipeDrafts(ingredients)

    const recipes: Recipe[] = await Promise.all(
      drafts.map(async ({ imagePrompt, ...draft }, index) => {
        const fallback = FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]
        let image: string = fallback

        try {
          image = await generateRecipeImage(imagePrompt)
        } catch (error) {
          console.warn('[api/recipes] imagen IA fallida; uso foto local', error)
        }

        return { ...draft, id: crypto.randomUUID(), image }
      }),
    )

    const response: RecipeResponse = { inputIngredients: ingredients, recipes }
    return Response.json(response)
  } catch (error) {
    if (error instanceof AiError) {
      console.error('[api/recipes]', error.code, error.message, error.cause)

      if (error.code === 'timeout') {
        return Response.json(
          { error: 'La IA ha tardado demasiado. Inténtalo de nuevo.' },
          { status: 504 },
        )
      }

      if (error.code === 'quota') {
        return Response.json(
          {
            error:
              'El servicio de IA está saturado ahora mismo. Inténtalo de nuevo en unos minutos.',
          },
          { status: 429 },
        )
      }

      if (error.code === 'unavailable') {
        return Response.json(
          {
            error:
              'El servicio de IA está temporalmente no disponible. Inténtalo de nuevo en unos segundos.',
          },
          { status: 503 },
        )
      }

      if (error.code === 'config') {
        return Response.json(
          { error: 'El servicio de IA no está configurado.' },
          { status: 500 },
        )
      }

      return Response.json(
        {
          error:
            'No hemos podido generar las recetas. Inténtalo de nuevo en unos minutos.',
        },
        { status: 502 },
      )
    }

    console.error('[api/recipes] error inesperado', error)
    return Response.json(
      { error: 'Error inesperado al generar las recetas.' },
      { status: 500 },
    )
  }
}

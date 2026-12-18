import 'server-only'
import { ApiError, GoogleGenAI } from '@google/genai'
import { z } from 'zod'
import { buildRecipePrompt } from '@/lib/ai/prompt'
import { recipeDraftsSchema, type RecipeDraft } from '@/lib/ai/schema'

const REQUEST_TIMEOUT_MS = 45_000
const DEFAULT_TEXT_MODEL = 'gemini-helium'
const DEFAULT_THINKING_LEVEL = 'low'

export type AiErrorCode =
  | 'config'
  | 'timeout'
  | 'quota'
  | 'unavailable'
  | 'provider'
  | 'invalid_response'

export class AiError extends Error {
  constructor(
    readonly code: AiErrorCode,
    message: string,
    options?: { cause?: unknown },
  ) {
    super(message, options)
    this.name = 'AiError'
  }
}

/**
 * Gemini no necesita `$schema` ni `additionalProperties`, y su subconjunto de
 * JSON Schema puede rechazar palabras clave que no soporta.
 */
function toGeminiJsonSchema(schema: z.ZodType): Record<string, unknown> {
  const jsonSchema = z.toJSONSchema(schema) as Record<string, unknown>
  stripUnsupportedKeywords(jsonSchema)
  return jsonSchema
}

function stripUnsupportedKeywords(node: unknown): void {
  if (Array.isArray(node)) {
    for (const item of node) stripUnsupportedKeywords(item)
    return
  }

  if (!node || typeof node !== 'object') return

  const record = node as Record<string, unknown>
  delete record.$schema
  delete record.additionalProperties

  for (const value of Object.values(record)) stripUnsupportedKeywords(value)
}

const recipeJsonSchema = toGeminiJsonSchema(recipeDraftsSchema)

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined

  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new AiError('timeout', `Tiempo agotado (${ms} ms)`)),
      ms,
    )
  })

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

function getErrorStatus(error: unknown): number | undefined {
  if (error instanceof ApiError) return error.status
  if (!error || typeof error !== 'object') return undefined

  const candidate = error as { status?: unknown; statusCode?: unknown }
  if (typeof candidate.status === 'number') return candidate.status
  if (typeof candidate.statusCode === 'number') return candidate.statusCode
  return undefined
}

export async function generateRecipeDrafts(
  inputIngredients: string[],
): Promise<RecipeDraft[]> {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    throw new AiError('config', 'Falta GEMINI_API_KEY')
  }

  const ai = new GoogleGenAI({ apiKey })

  try {
    const interaction = await withTimeout(
      ai.interactions.create(
        {
          model: process.env.GEMINI_TEXT_MODEL || DEFAULT_TEXT_MODEL,
          input: buildRecipePrompt(inputIngredients),
          generation_config: {
            thinking_level: DEFAULT_THINKING_LEVEL,
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: recipeJsonSchema,
          },
        },
        { timeout_ms: REQUEST_TIMEOUT_MS + 5_000 },
      ),
      REQUEST_TIMEOUT_MS,
    )

    const text = interaction.output_text
    if (!text) {
      throw new AiError('invalid_response', 'El modelo no devolvió texto')
    }

    let json: unknown
    try {
      json = JSON.parse(text)
    } catch (error) {
      throw new AiError('invalid_response', 'La respuesta no es JSON válido', {
        cause: error,
      })
    }

    const parsed = recipeDraftsSchema.safeParse(json)
    if (!parsed.success) {
      throw new AiError(
        'invalid_response',
        'La respuesta no cumple el esquema',
        { cause: parsed.error },
      )
    }

    return parsed.data.recipes
  } catch (error) {
    if (error instanceof AiError) throw error

    const status = getErrorStatus(error)
    if (status === 429) {
      throw new AiError('quota', 'Cuota de Gemini agotada o límite alcanzado', {
        cause: error,
      })
    }

    if (status === 503) {
      throw new AiError(
        'unavailable',
        'Servicio de Gemini temporalmente saturado',
        { cause: error },
      )
    }

    throw new AiError('provider', 'Fallo llamando a Gemini', { cause: error })
  }
}

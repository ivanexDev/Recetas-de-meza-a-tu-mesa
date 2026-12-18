import 'server-only'

const REQUEST_TIMEOUT_MS = 45_000
const MAX_PROMPT_LENGTH = 2048
const DEFAULT_IMAGE_MODEL = '@cf/black-forest-labs/flux-1-schnell'
const STYLE_SUFFIX =
  'Professional food photography, natural warm window light, shallow depth of field, appetizing, 45-degree angle, no text, no people, no hands.'

interface CloudflareImageResponse {
  success?: boolean
  result?: { image?: string }
  errors?: Array<{ message?: string }>
}

export class ImageGenerationError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = 'ImageGenerationError'
  }
}

/**
 * Genera una imagen con FLUX.1 schnell (Cloudflare Workers AI) y la devuelve
 * como data URL JPEG lista para usar en un `<Image src={...}>`.
 */
export async function generateRecipeImage(
  imagePrompt: string,
): Promise<string> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_API_TOKEN

  if (!accountId || !apiToken) {
    throw new ImageGenerationError(
      'Faltan CLOUDFLARE_ACCOUNT_ID o CLOUDFLARE_API_TOKEN',
    )
  }

  const model = process.env.CLOUDFLARE_IMAGE_MODEL || DEFAULT_IMAGE_MODEL
  const prompt = `${imagePrompt.trim()} ${STYLE_SUFFIX}`.slice(
    0,
    MAX_PROMPT_LENGTH,
  )

  let res: Response
  try {
    res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, steps: 4 }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        cache: 'no-store',
      },
    )
  } catch (error) {
    throw new ImageGenerationError('No se pudo contactar con Cloudflare', {
      cause: error,
    })
  }

  const data = (await res
    .json()
    .catch(() => null)) as CloudflareImageResponse | null
  const image = data?.result?.image

  if (
    !res.ok ||
    !data?.success ||
    typeof image !== 'string' ||
    image.length === 0
  ) {
    throw new ImageGenerationError(
      `Cloudflare no devolvió una imagen (HTTP ${res.status})`,
      { cause: data?.errors },
    )
  }

  return `data:image/jpeg;base64,${image}`
}

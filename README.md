# Recetas de Meza a tu mesa

Aplicación de una sola página que convierte los ingredientes que tienes en casa en tres ideas de receta: una recomendación principal y dos alternativas seleccionables. Las recetas las genera **Gemini** y las imágenes **Cloudflare Workers AI (FLUX.1 schnell)**; toda la interfaz está en español.

> Las recetas son sugerencias generadas con IA: revisa alérgenos y cocina los alimentos por completo. Las imágenes son sintéticas y pueden no reproducir exactamente el plato.

## Puesta en marcha

Requiere Node.js 20.9 o superior (desarrollado con Node 24).

```bash
npm install
cp .env.example .env.local   # rellena las claves (ver abajo)
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Variables de entorno

Todas son **solo de servidor** (nunca lleven el prefijo `NEXT_PUBLIC_`) y se leen en la ruta `POST /api/recipes` y en `src/lib/ai` / `src/lib/images`:

| Variable                 | Obligatoria | Descripción                                                                                |
| ------------------------ | ----------- | ------------------------------------------------------------------------------------------ |
| `GEMINI_API_KEY`         | Sí          | API key de Google AI Studio. El texto usa el free tier; no hace falta activar facturación. |
| `GEMINI_TEXT_MODEL`      | No          | Por defecto `gemini-helium` (probado y estable; `gemini-4-hydrogen` dio 503/timeouts).     |
| `CLOUDFLARE_ACCOUNT_ID`  | No\*        | Account ID de Cloudflare. Si falta, las recetas usan las fotos locales de respaldo.        |
| `CLOUDFLARE_API_TOKEN`   | No\*        | Token con permiso **Workers AI: Read**.                                                    |
| `CLOUDFLARE_IMAGE_MODEL` | No          | Por defecto `@cf/black-forest-labs/flux-1-schnell`.                                        |

\* Para generar imágenes con IA son necesarias las dos; si faltan o fallan, la app sigue funcionando con las fotos locales de `public/mock/`.

- **Gemini:** crea la key en [Google AI Studio](https://aistudio.google.com/api-keys). La integración usa la **Interactions API** (`ai.interactions.create` de `@google/genai`) con salida JSON estructurada.
- **Cloudflare:** crea una cuenta gratuita, copia el Account ID y un API Token con permiso _Workers AI: Read_. El plan Free incluye 10.000 neuronas al día (unas 170 imágenes 1024×1024 con FLUX.1 schnell, según los precios publicados); al agotarse, las llamadas fallan y la app usa las fotos locales. No requiere tarjeta.

En Vercel, añade las mismas variables en **Project Settings → Environment Variables** (Production, Preview y Development).

## Cómo funciona

```text
Navegador
  │  POST /api/recipes  { ingredients: ["pollo", "arroz", ...] }
  ▼
src/app/api/recipes/route.ts
  ├─ valida la entrada (1–20 ingredientes de hasta 60 caracteres)
  ├─ aplica un límite de 10 generaciones por IP cada 10 minutos
  ├─ src/lib/ai/gemini.ts         → 3 borradores validados con Zod (incluye imagePrompt e imageAlt)
  ├─ src/lib/images/cloudflare.ts → FLUX.1 schnell por receta, en paralelo → data URL JPEG
  │    └─ si falla una imagen → foto local de public/mock/
  └─ añade id y quita imagePrompt → { inputIngredients, recipes }
  ▼
src/hooks/use-recipe-generator.ts → estados idle / loading / success / error (con reintento)
```

- **Imágenes:** la respuesta lleva `image: "data:image/jpeg;base64,..."`; `next/image` las sirve sin optimizar automáticamente. El JSON completo debe quedar por debajo de 4,5 MB (límite de respuesta de Vercel Hobby). Si en el futuro se quieren URLs estables, habría que subir las imágenes a un almacenamiento (Vercel Blob, Cloudflare R2) y añadir `images.remotePatterns` en `next.config.ts`.
- **Errores:** la ruta responde JSON `{ "error": "..." }` con códigos 400 (entrada inválida), 429 (límite propio o cuota del proveedor), 500 (configuración), 502 (fallo del proveedor) y 504 (timeout). La UI muestra un bloque de error accesible con «Reintentar» y «Ajustar ingredientes».
- **Fallback de fotos:** `public/mock/*.jpg` son las fotos locales que se usan cuando Cloudflare no está configurado o falla.
- **Límite de peticiones:** `src/lib/rate-limit.ts` usa un `Map` en memoria por instancia (primera barrera en serverless, no un límite global). Para un límite estricto, sustituirlo por Redis (por ejemplo Upstash).

### Scripts

| Script                 | Descripción                                 |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo de Next.js           |
| `npm run build`        | Compilación de producción                   |
| `npm run start`        | Sirve la compilación de producción          |
| `npm run lint`         | ESLint (flat config con reglas de Next.js)  |
| `npm run lint:fix`     | ESLint con corrección automática            |
| `npm run typecheck`    | Comprobación de tipos con TypeScript        |
| `npm run format`       | Formatea con Prettier                       |
| `npm run format:check` | Comprueba el formato sin modificar archivos |

## Funcionalidad

- **Entrada limpia:** la página inicial solo muestra la cabecera, la propuesta y el formulario, con el textarea precargado con `pollo, arroz, tomate, ajo, cebolla, aceite de oliva`. No hay resultados ni esqueletos hasta que se genera.
- **Generación real:** pulsa `Intro` o «Generar recetas» para ver esqueletos mientras Gemini prepara las recetas y Cloudflare las imágenes. `Mayús + Intro` inserta un salto de línea. Las listas vacías muestran un error de validación.
- **Parser de ingredientes:** separa por comas, punto y coma o saltos de línea, limpia espacios, pasa a minúsculas y elimina duplicados.
- **Receta destacada:** imagen con título, insignia de coincidencia, barra de datos (tiempo, porciones, dificultad y lo que falta), descripción, ingredientes disponibles y pendientes, pasos, panel de coincidencia, nutrición y consejo.
- **Alternativas seleccionables:** las dos tarjetas inferiores sustituyen a la receta destacada al pulsarlas; la anterior vuelve a la lista de alternativas.
- **Copiar faltantes:** copia al portapapeles los ingredientes pendientes con confirmación visible y accesible, y un método alternativo si la API del portapapeles no está disponible.
- **Ajustar ingredientes:** devuelve el foco al textarea para editar la lista.
- **Estado de error:** si la generación falla, aparece un bloque con `role="alert"` que recibe el foco, con «Reintentar» y «Ajustar ingredientes».
- **Diseño y accesibilidad:** paleta crema con acento frambuesa, verde albahaca y ámbar para lo que falta; tipografías Fraunces e Inter; diseño responsive (360, 768, 1024 y 1280 px); HTML semántico, foco visible, regiones `aria-live`, gestión del foco tras generar o cambiar de receta, objetivos táctiles de 44 px y soporte de `prefers-reduced-motion`.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, React 19, Route Handlers)
- TypeScript en modo estricto
- [Tailwind CSS v4](https://tailwindcss.com/) vía `@tailwindcss/postcss`, sin archivo de configuración: los tokens viven en `@theme` dentro de `src/app/globals.css`
- `next/font` para Fraunces e Inter
- `next/image` para las imágenes locales y las data URL generadas
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Interactions API) y [`zod`](https://zod.dev/) para la salida estructurada
- Cloudflare Workers AI vía REST (`fetch`), sin SDK adicional
- [lucide-react](https://lucide.dev/) para los iconos
- ESLint 10 + `eslint-config-next` + `eslint-config-prettier`
- Prettier con `prettier-plugin-tailwindcss`

## Estructura

```text
public/mock/                 # Fotos locales de respaldo (también visibles en /mock/*.jpg)
src/
├── app/
│   ├── api/recipes/route.ts # POST /api/recipes: valida, llama a Gemini y a Cloudflare
│   ├── globals.css          # Tailwind, tokens de diseño (@theme) y estilos base
│   ├── icon.svg             # Favicon
│   ├── layout.tsx           # Metadatos, fuentes, lang="es" y enlace de salto
│   └── page.tsx             # Server Component: cabecera + experiencia + pie
├── components/
│   ├── layout/              # Container, SiteHeader, SiteFooter
│   ├── recipe/              # Compositor, esqueleto, hero, meta, ingredientes, pasos, paneles, tarjeta, error y resultados
│   └── ui/                  # Button, Badge, Chip, Surface, Skeleton
├── data/mock-recipes.ts     # Ingredientes de ejemplo, recetas de ejemplo y rutas de fotos de respaldo
├── hooks/use-recipe-generator.ts  # fetch a /api/recipes, estados idle → loading → success/error, reintento y cancelación
├── lib/
│   ├── ai/schema.ts         # Esquema Zod de borradores y respuesta de Gemini
│   ├── ai/prompt.ts         # Prompt de recetas para Gemini
│   ├── ai/gemini.ts         # Cliente Gemini (solo servidor): texto estructurado, timeout y errores tipados
│   ├── images/cloudflare.ts # Cliente Cloudflare Workers AI (solo servidor): FLUX.1 schnell → data URL
│   ├── rate-limit.ts        # Límite en memoria por IP (primera barrera)
│   ├── recipe.ts            # Parser de ingredientes y cálculo de coincidencia
│   ├── clipboard.ts, fonts.ts
└── types/recipe.ts          # Tipos compartidos
```

## Tokens de diseño

Definidos en `src/app/globals.css`:

| Grupo       | Tokens                                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Superficies | `canvas`, `surface`, `surface-muted`, `line`                                                         |
| Texto       | `ink`, `ink-muted`                                                                                   |
| Marca       | `accent`, `accent-hover`, `accent-soft`, `herb`, `herb-soft`, `warning`, `warning-soft`              |
| Tipografía  | `display` (clamp 2,5→4,25 rem), `section` (clamp 1,85→2,65 rem), `lead`, familias `display` y `sans` |
| Radios      | `control` (0,875 rem), `card` (1,5 rem), `hero` (2 rem)                                              |
| Sombras     | `soft`, `card`, `composer`                                                                           |
| Layout      | `content` (75 rem de ancho máximo)                                                                   |
| Animación   | `recipe-enter`, además de `animate-pulse` y `animate-spin` con `motion-safe`                         |

## Créditos de las imágenes

Las fotos locales de `public/mock/` son de uso libre según las licencias de sus plataformas y se incluyen como respaldo:

- `public/mock/arroz-caldoso.jpg` — [Pexels](https://www.pexels.com/photo/a-plate-of-chicken-and-rice-with-tomatoes-and-herbs-15058966/)
- `public/mock/pollo-salteado.jpg` — [Unsplash](https://images.unsplash.com/photo-1783196736260-dd788dff4132)
- `public/mock/ensalada-templada.jpg` — [Unsplash](https://images.unsplash.com/photo-1512621776951-a57141f2eefd)

Las imágenes generadas bajo demanda se crean con FLUX.1 schnell en Cloudflare Workers AI y son contenido sintético.

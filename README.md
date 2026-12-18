# Recetas de Meza a tu mesa

Aplicación de una sola página que convierte los ingredientes que tienes en casa en tres ideas de receta: una recomendación principal y dos alternativas seleccionables. Toda la interfaz está en español.

> **Nota:** esta versión es una demo con datos simulados. No hay backend ni modelo de IA real: cualquier lista de ingredientes devuelve las mismas tres recetas después de una espera simulada de 1,5 segundos.

## Puesta en marcha

Requiere Node.js 20.9 o superior (desarrollado con Node 24).

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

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
- **Generación simulada:** pulsa `Intro` o «Generar recetas» para ver esqueletos durante ~1,5 s y después el resultado. `Mayús + Intro` inserta un salto de línea. Las listas vacías muestran un error de validación.
- **Parser de ingredientes:** separa por comas, punto y coma o saltos de línea, limpia espacios, pasa a minúsculas y elimina duplicados.
- **Receta destacada:** imagen con título, insignia de coincidencia, barra de datos (tiempo, porciones, dificultad y lo que falta), descripción, ingredientes disponibles y pendientes, pasos, panel de coincidencia, nutrición y consejo.
- **Alternativas seleccionables:** las dos tarjetas inferiores sustituyen a la receta destacada al pulsarlas; la anterior vuelve a la lista de alternativas.
- **Copiar faltantes:** copia al portapapeles los ingredientes pendientes con confirmación visible y accesible, y un método alternativo si la API del portapapeles no está disponible.
- **Ajustar ingredientes:** devuelve el foco al textarea para editar la lista.
- **Diseño y accesibilidad:** paleta crema con acento frambuesa, verde albahaca y ámbar para lo que falta; tipografías Fraunces e Inter; diseño responsive (360, 768, 1024 y 1280 px); HTML semántico, foco visible, regiones `aria-live`, gestión del foco tras generar o cambiar de receta, objetivos táctiles de 44 px y soporte de `prefers-reduced-motion`.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, React 19, Server Components por defecto)
- TypeScript en modo estricto
- [Tailwind CSS v4](https://tailwindcss.com/) vía `@tailwindcss/postcss`, sin archivo de configuración: los tokens viven en `@theme` dentro de `src/app/globals.css`
- `next/font` para Fraunces e Inter
- `next/image` con importaciones estáticas y desenfoque automático
- [lucide-react](https://lucide.dev/) para los iconos
- ESLint 10 + `eslint-config-next` + `eslint-config-prettier`
- Prettier con `prettier-plugin-tailwindcss`

## Estructura

```text
src/
├── app/
│   ├── globals.css        # Tailwind, tokens de diseño (@theme) y estilos base
│   ├── icon.svg           # Favicon
│   ├── layout.tsx         # Metadatos, fuentes, lang="es" y enlace de salto
│   └── page.tsx           # Server Component: cabecera + experiencia + pie
├── assets/mock/           # Fotos locales de las recetas
├── components/
│   ├── layout/            # Container, SiteHeader, SiteFooter
│   ├── recipe/            # Compositor, esqueleto, hero, meta, ingredientes, pasos, paneles, tarjeta y resultados
│   └── ui/                # Button, Badge, Chip, Surface, Skeleton
├── data/mock-recipes.ts   # Ingredientes de ejemplo y las tres recetas simuladas
├── hooks/use-recipe-generator.ts  # Estado idle → loading → success y receta seleccionada
├── lib/                   # Fuentes, parser/coincidencia y portapapeles
└── types/recipe.ts        # Tipos compartidos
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

## Datos simulados

`src/data/mock-recipes.ts` contiene:

1. **Arroz caldoso de pollo y tomate** — 86 %, 6/7 ingredientes, 4 porciones, 35 min, fácil. Falta perejil fresco.
2. **Pollo salteado con arroz y tomate** — 83 %, 5/6 ingredientes, 2 porciones, 20 min, fácil. Falta salsa de soja.
3. **Ensalada templada de arroz y pollo** — 67 %, 4/6 ingredientes, 2 porciones, 25 min, fácil. Faltan pepino y limón.

El porcentaje de coincidencia se calcula con los ingredientes disponibles sobre el total de la receta.

## Créditos de las imágenes

Las fotos son de uso libre según las licencias de sus plataformas y se incluyen solo como contenido de ejemplo:

- `src/assets/mock/arroz-caldoso.jpg` — [Pexels](https://www.pexels.com/photo/a-plate-of-chicken-and-rice-with-tomatoes-and-herbs-15058966/)
- `src/assets/mock/pollo-salteado.jpg` — [Unsplash](https://images.unsplash.com/photo-1783196736260-dd788dff4132)
- `src/assets/mock/ensalada-templada.jpg` — [Unsplash](https://images.unsplash.com/photo-1512621776951-a57141f2eefd)

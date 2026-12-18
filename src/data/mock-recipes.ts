import type { Recipe, RecipeResponse } from '@/types/recipe'

export const DEMO_INPUT = 'pollo, arroz, tomate, ajo, cebolla, aceite de oliva'

/** Fotos locales que se usan como respaldo si la generación con IA falla. */
export const FALLBACK_IMAGES = [
  '/mock/arroz-caldoso.jpg',
  '/mock/pollo-salteado.jpg',
  '/mock/ensalada-templada.jpg',
] as const

const RECIPES: Recipe[] = [
  {
    id: 'arroz-caldoso-pollo-tomate',
    title: 'Arroz caldoso de pollo y tomate',
    summary:
      'Un arroz caldoso en una sola sartén: el pollo y el tomate sueltan su jugo mientras el arroz absorbe todo el sabor. Listo en 35 minutos y con ingredientes que ya tienes en casa.',
    image: FALLBACK_IMAGES[0],
    imageAlt: 'Arroz cremoso con pollo y tomates servido en un plato hondo',
    servings: 4,
    totalMinutes: 35,
    prepMinutes: 10,
    cookMinutes: 25,
    difficulty: 'Fácil',
    haveIngredients: [
      { quantity: '400 g', name: 'de pollo troceado' },
      { quantity: '1½ tazas', name: 'de arroz bomba o redondo' },
      { quantity: '2', name: 'tomates maduros rallados' },
      { quantity: '3 dientes', name: 'de ajo laminados' },
      { quantity: '1', name: 'cebolla picada' },
      { quantity: '2 cucharadas', name: 'de aceite de oliva' },
    ],
    missingIngredients: [{ quantity: 'Un puñado', name: 'de perejil fresco' }],
    steps: [
      'Calienta el aceite en una sartén amplia y dora el pollo salpimentado durante 4 minutos. Retíralo y reserva.',
      'En la misma sartén, sofríe la cebolla y el ajo 3 minutos. Añade el tomate rallado y cocina 5 minutos hasta que pierda el agua.',
      'Incorpora el arroz, remuévelo un minuto y cubre con 3 tazas de agua caliente. Devuelve el pollo y cocina a fuego medio 18 minutos, removiendo de vez en cuando.',
      'Apaga el fuego, tapa y deja reposar 3 minutos. Prueba de sal y termina con perejil fresco picado si tienes.',
    ],
    nutrition: {
      calories: 520,
      protein: 38,
      carbs: 62,
      fat: 14,
      fiber: 3,
    },
    tip: '¿No tienes perejil? Puedes omitirlo o terminarlo con una pizca de pimentón dulce en el sofrito.',
  },
  {
    id: 'pollo-salteado-arroz-tomate',
    title: 'Pollo salteado con arroz y tomate',
    summary:
      'La opción más rápida: pollo dorado al wok con arroz, tomate y cebolla. Una comida completa en 20 minutos, ideal para cualquier día de la semana.',
    image: FALLBACK_IMAGES[1],
    imageAlt: 'Pollo salteado con arroz, tomate y cebolla servido en un cuenco',
    servings: 2,
    totalMinutes: 20,
    prepMinutes: 8,
    cookMinutes: 12,
    difficulty: 'Fácil',
    haveIngredients: [
      { quantity: '300 g', name: 'de pollo en tiras' },
      { quantity: '1 taza', name: 'de arroz cocido' },
      { quantity: '2', name: 'tomates en gajos' },
      { quantity: '1', name: 'cebolla en juliana' },
      { quantity: '1 cucharada', name: 'de aceite de oliva' },
    ],
    missingIngredients: [
      { quantity: '2 cucharadas', name: 'de salsa de soja' },
    ],
    steps: [
      'Calienta el aceite en un wok o sartén grande a fuego fuerte y saltea el pollo 5 minutos hasta que esté dorado por fuera y hecho por dentro. Retíralo.',
      'En la misma sartén, saltea la cebolla 2 minutos y añade los tomates en gajos. Cocina 3 minutos más sin remover demasiado.',
      'Incorpora el arroz cocido y el pollo, añade la salsa de soja y saltea 2 minutos para que todo se impregne.',
      'Prueba de sal y pimienta y sirve inmediatamente, bien caliente.',
    ],
    nutrition: {
      calories: 445,
      protein: 35,
      carbs: 48,
      fat: 12,
      fiber: 3,
    },
    tip: 'Sin salsa de soja: usa una cucharada de agua con una pizca de sal y unas gotas de limón.',
  },
  {
    id: 'ensalada-templada-arroz-pollo',
    title: 'Ensalada templada de arroz y pollo',
    summary:
      'Ligera, fresca y lista en 25 minutos. El arroz y el pollo todavía templados se mezclan con tomate y un aliño de aceite de oliva.',
    image: FALLBACK_IMAGES[2],
    imageAlt: 'Cuenco de ensalada fresca con tomate, aguacate y verduras',
    servings: 2,
    totalMinutes: 25,
    prepMinutes: 15,
    cookMinutes: 10,
    difficulty: 'Fácil',
    haveIngredients: [
      { quantity: '1 taza', name: 'de arroz cocido' },
      { quantity: '250 g', name: 'de pollo cocido desmenuzado' },
      { quantity: '2', name: 'tomates en cubos' },
      { quantity: '2 cucharadas', name: 'de aceite de oliva' },
    ],
    missingIngredients: [
      { quantity: '1', name: 'pepino pequeño en cubos' },
      { quantity: '1', name: 'limón (su zumo)' },
    ],
    steps: [
      'Cocina el arroz si no lo tienes ya listo y extiéndelo en una bandeja para que se enfríe ligeramente.',
      'Mezcla en un bol grande el arroz templado, el pollo desmenuzado y los tomates en cubos.',
      'Aliña con el aceite de oliva, el zumo de limón, sal y pimienta. Remueve con cuidado.',
      'Añade el pepino en cubos justo antes de servir y termina con hierbas frescas si tienes.',
    ],
    nutrition: {
      calories: 410,
      protein: 32,
      carbs: 46,
      fat: 13,
      fiber: 3,
    },
    tip: 'Si no tienes limón, un chorrito de vinagre suave funciona igual de bien para dar frescura.',
  },
]

export function getMockResponse(inputIngredients: string[]): RecipeResponse {
  return {
    inputIngredients,
    recipes: RECIPES,
  }
}

/**
 * StyleMatch Recommendation Engine
 * Sistema de recomendación basado en múltiples factores:
 * - Colorimetría (40% peso)
 * - Ocasión y contexto (25% peso)
 * - Preferencias de estilo (20% peso)
 * - Clima y temporada (15% peso)
 */

export type ColorimetryType = "primavera" | "verano" | "otoño" | "invierno"

export type StylePreference = "casual" | "elegante" | "deportivo" | "bohemio" | "minimalista" | "clasico"

export type Occasion = "trabajo" | "casual" | "fiesta" | "formal" | "deporte" | "playa"

export type Season = "primavera" | "verano" | "otoño" | "invierno"

export interface UserProfile {
  colorimetry: ColorimetryType
  bodyType?: string
  stylePreferences: StylePreference[]
  favoriteColors: string[]
  occasions: Occasion[]
  budget?: {
    min: number
    max: number
  }
}

export interface ClothingItem {
  id: string
  name: string
  category: "superior" | "inferior" | "calzado" | "accesorio" | "abrigo"
  colors: string[]
  style: StylePreference[]
  occasions: Occasion[]
  season: Season[]
  price: number
  imageUrl: string
  brand?: string
  formalityLevel: number // 1-5, 1=muy casual, 5=muy formal
}

export interface OutfitRecommendation {
  items: ClothingItem[]
  score: number
  reasons: string[]
  occasion: Occasion
  colorimetryMatch: number
  styleMatch: number
  seasonMatch: number
  totalPrice: number
}

// Paletas de colores por tipo de colorimetría
const COLORIMETRY_PALETTES: Record<ColorimetryType, string[]> = {
  primavera: [
    "#FFE5B4",
    "#FFD700",
    "#FF6347",
    "#FF4500",
    "#32CD32",
    "#00CED1",
    "#87CEEB",
    "#DDA0DD",
    "#FFB6C1",
    "#FFFACD",
    "#98FB98",
    "#F0E68C",
  ],
  verano: [
    "#E6E6FA",
    "#B0C4DE",
    "#87CEEB",
    "#4682B4",
    "#DDA0DD",
    "#D8BFD8",
    "#FFB6C1",
    "#C0C0C0",
    "#708090",
    "#FFC0CB",
    "#F0E68C",
    "#FAFAD2",
  ],
  otoño: [
    "#8B4513",
    "#A0522D",
    "#D2691E",
    "#CD853F",
    "#DAA520",
    "#B8860B",
    "#228B22",
    "#2E8B57",
    "#BC8F8F",
    "#CD5C5C",
    "#800000",
    "#8B0000",
  ],
  invierno: [
    "#000000",
    "#FFFFFF",
    "#FF0000",
    "#0000FF",
    "#800080",
    "#FF00FF",
    "#00FFFF",
    "#C0C0C0",
    "#696969",
    "#1C1C1C",
    "#4B0082",
    "#008080",
  ],
}

/**
 * Calcula el match de colorimetría entre el perfil del usuario y una prenda
 */
function calculateColorimetryMatch(userColorimetry: ColorimetryType, itemColors: string[]): number {
  const userPalette = COLORIMETRY_PALETTES[userColorimetry]

  let totalMatch = 0
  let matchingColors = 0

  for (const itemColor of itemColors) {
    // Buscar colores similares en la paleta del usuario
    const match = userPalette.some((paletteColor) => areColorsSimilar(itemColor, paletteColor))

    if (match) {
      matchingColors++
      totalMatch += 1
    }
  }

  // Retorna porcentaje de match (0-100)
  return itemColors.length > 0 ? (matchingColors / itemColors.length) * 100 : 0
}

/**
 * Compara si dos colores son similares usando conversión RGB
 */
function areColorsSimilar(color1: string, color2: string): boolean {
  const rgb1 = hexToRgb(color1)
  const rgb2 = hexToRgb(color2)

  if (!rgb1 || !rgb2) return false

  // Calcula distancia euclidiana en espacio RGB
  const distance = Math.sqrt(Math.pow(rgb1.r - rgb2.r, 2) + Math.pow(rgb1.g - rgb2.g, 2) + Math.pow(rgb1.b - rgb2.b, 2))

  // Si la distancia es menor a 100, consideramos colores similares
  return distance < 100
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : null
}

/**
 * Calcula el match de estilo entre preferencias del usuario y una prenda
 */
function calculateStyleMatch(userStyles: StylePreference[], itemStyles: StylePreference[]): number {
  if (userStyles.length === 0 || itemStyles.length === 0) return 50

  const matchingStyles = itemStyles.filter((style) => userStyles.includes(style)).length

  return (matchingStyles / userStyles.length) * 100
}

/**
 * Calcula el match de temporada según el clima actual
 */
function calculateSeasonMatch(currentSeason: Season, itemSeasons: Season[]): number {
  if (itemSeasons.includes(currentSeason)) return 100

  // Temporadas cercanas tienen match parcial
  const seasonCompatibility: Record<Season, Season[]> = {
    primavera: ["verano"],
    verano: ["primavera"],
    otoño: ["invierno"],
    invierno: ["otoño"],
  }

  const compatibleSeasons = seasonCompatibility[currentSeason]
  const hasCompatible = itemSeasons.some((season) => compatibleSeasons.includes(season))

  return hasCompatible ? 60 : 20
}

/**
 * Verifica si un conjunto de prendas forman un outfit completo
 */
function isCompleteOutfit(items: ClothingItem[]): boolean {
  const categories = new Set(items.map((item) => item.category))

  // Un outfit completo necesita al menos:
  // - 1 prenda superior (o abrigo)
  // - 1 prenda inferior
  // - 1 calzado
  const hasTop = categories.has("superior") || categories.has("abrigo")
  const hasBottom = categories.has("inferior")
  const hasShoes = categories.has("calzado")

  return hasTop && hasBottom && hasShoes
}

/**
 * Verifica compatibilidad de nivel de formalidad entre prendas
 */
function areFormalityLevelsCompatible(items: ClothingItem[]): boolean {
  if (items.length < 2) return true

  const levels = items.map((item) => item.formalityLevel)
  const maxLevel = Math.max(...levels)
  const minLevel = Math.min(...levels)

  // No mezclar prendas con más de 2 niveles de diferencia
  return maxLevel - minLevel <= 2
}

/**
 * Genera combinaciones de outfits desde un inventario de prendas
 */
function generateOutfitCombinations(items: ClothingItem[], maxCombinations = 50): ClothingItem[][] {
  const combinations: ClothingItem[][] = []

  // Agrupar prendas por categoría
  const tops = items.filter((i) => i.category === "superior")
  const bottoms = items.filter((i) => i.category === "inferior")
  const shoes = items.filter((i) => i.category === "calzado")
  const outerwear = items.filter((i) => i.category === "abrigo")
  const accessories = items.filter((i) => i.category === "accesorio")

  // Generar combinaciones básicas (top + bottom + shoes)
  for (const top of tops) {
    for (const bottom of bottoms) {
      for (const shoe of shoes) {
        const baseOutfit = [top, bottom, shoe]

        if (areFormalityLevelsCompatible(baseOutfit)) {
          combinations.push(baseOutfit)

          // Agregar versiones con abrigo
          for (const outer of outerwear) {
            if (areFormalityLevelsCompatible([...baseOutfit, outer])) {
              combinations.push([...baseOutfit, outer])
            }
          }

          // Agregar versiones con accesorios
          for (const acc of accessories.slice(0, 2)) {
            if (areFormalityLevelsCompatible([...baseOutfit, acc])) {
              combinations.push([...baseOutfit, acc])
            }
          }
        }

        if (combinations.length >= maxCombinations) break
      }
      if (combinations.length >= maxCombinations) break
    }
    if (combinations.length >= maxCombinations) break
  }

  return combinations.slice(0, maxCombinations)
}

/**
 * Calcula el score total de un outfit para un usuario específico
 */
function scoreOutfit(
  outfit: ClothingItem[],
  userProfile: UserProfile,
  occasion: Occasion,
  currentSeason: Season,
): {
  score: number
  colorimetryMatch: number
  styleMatch: number
  seasonMatch: number
  reasons: string[]
} {
  const reasons: string[] = []

  // 1. Colorimetría (40% del score)
  const colorimetryScores = outfit.map((item) => calculateColorimetryMatch(userProfile.colorimetry, item.colors))
  const avgColorimetry = colorimetryScores.reduce((a, b) => a + b, 0) / outfit.length
  const colorimetryScore = avgColorimetry * 0.4

  if (avgColorimetry > 80) {
    reasons.push("Colores perfectamente alineados con tu paleta personal")
  } else if (avgColorimetry > 60) {
    reasons.push("Buenos colores para tu tipo de colorimetría")
  }

  // 2. Ocasión y contexto (25% del score)
  const occasionMatches = outfit.filter((item) => item.occasions.includes(occasion)).length
  const occasionScore = (occasionMatches / outfit.length) * 25

  if (occasionScore > 20) {
    reasons.push(`Perfecto para ${occasion}`)
  }

  // 3. Preferencias de estilo (20% del score)
  const styleScores = outfit.map((item) => calculateStyleMatch(userProfile.stylePreferences, item.style))
  const avgStyle = styleScores.reduce((a, b) => a + b, 0) / outfit.length
  const styleScore = avgStyle * 0.2

  if (avgStyle > 70) {
    reasons.push("Se alinea con tu estilo personal")
  }

  // 4. Clima y temporada (15% del score)
  const seasonScores = outfit.map((item) => calculateSeasonMatch(currentSeason, item.season))
  const avgSeason = seasonScores.reduce((a, b) => a + b, 0) / outfit.length
  const seasonScore = avgSeason * 0.15

  if (avgSeason > 80) {
    reasons.push(`Ideal para la temporada de ${currentSeason}`)
  }

  // Bonus: Outfit completo
  if (isCompleteOutfit(outfit)) {
    reasons.push("Outfit completo y balanceado")
  }

  // Bonus: Formalidad compatible
  if (areFormalityLevelsCompatible(outfit)) {
    reasons.push("Nivel de formalidad consistente")
  }

  const totalScore = colorimetryScore + occasionScore + styleScore + seasonScore

  return {
    score: Math.round(totalScore),
    colorimetryMatch: Math.round(avgColorimetry),
    styleMatch: Math.round(avgStyle),
    seasonMatch: Math.round(avgSeason),
    reasons,
  }
}

/**
 * Función principal: Genera recomendaciones de outfits personalizadas
 */
export function generateRecommendations(
  inventory: ClothingItem[],
  userProfile: UserProfile,
  occasion: Occasion,
  currentSeason: Season,
  maxResults = 10,
): OutfitRecommendation[] {
  // Generar combinaciones posibles
  const combinations = generateOutfitCombinations(inventory, 100)

  // Puntuar cada outfit
  const scoredOutfits = combinations.map((outfit) => {
    const scoring = scoreOutfit(outfit, userProfile, occasion, currentSeason)
    const totalPrice = outfit.reduce((sum, item) => sum + item.price, 0)

    return {
      items: outfit,
      score: scoring.score,
      reasons: scoring.reasons,
      occasion,
      colorimetryMatch: scoring.colorimetryMatch,
      styleMatch: scoring.styleMatch,
      seasonMatch: scoring.seasonMatch,
      totalPrice,
    }
  })

  // Filtrar por presupuesto si está definido
  let filteredOutfits = scoredOutfits
  if (userProfile.budget) {
    filteredOutfits = scoredOutfits.filter(
      (outfit) => outfit.totalPrice >= userProfile.budget.min && outfit.totalPrice <= userProfile.budget.max,
    )
  }

  // Ordenar por score descendente y retornar top N
  return filteredOutfits.sort((a, b) => b.score - a.score).slice(0, maxResults)
}

/**
 * Genera recomendación diaria considerando el clima
 */
export function generateDailyRecommendation(
  inventory: ClothingItem[],
  userProfile: UserProfile,
  weather: {
    temp: number
    condition: "soleado" | "nublado" | "lluvioso" | "nevado"
  },
  currentSeason: Season,
): OutfitRecommendation | null {
  // Determinar ocasión basada en el día (asumimos casual para uso diario)
  const occasion: Occasion = "casual"

  // Filtrar prendas apropiadas para el clima
  let filteredInventory = inventory

  if (weather.temp < 15) {
    // Clima frío: incluir abrigos y prendas de temporadas frías
    filteredInventory = inventory.filter(
      (item) => item.season.includes("otoño") || item.season.includes("invierno") || item.category === "abrigo",
    )
  } else if (weather.temp > 25) {
    // Clima cálido: prendas ligeras
    filteredInventory = inventory.filter((item) => item.season.includes("verano") || item.season.includes("primavera"))
  }

  if (weather.condition === "lluvioso") {
    // Priorizar prendas adecuadas para lluvia (esto podría expandirse con atributos específicos)
    filteredInventory = filteredInventory.filter(
      (item) => item.category !== "accesorio" || item.name.toLowerCase().includes("impermeable"),
    )
  }

  // Generar recomendaciones
  const recommendations = generateRecommendations(filteredInventory, userProfile, occasion, currentSeason, 5)

  return recommendations.length > 0 ? recommendations[0] : null
}

/**
 * Sugiere prendas faltantes para completar el guardarropa
 */
export function suggestWardrobeEssentials(
  currentInventory: ClothingItem[],
  userProfile: UserProfile,
): {
  category: string
  description: string
  priority: "alta" | "media" | "baja"
  reason: string
}[] {
  const suggestions: {
    category: string
    description: string
    priority: "alta" | "media" | "baja"
    reason: string
  }[] = []

  const categories = new Set(currentInventory.map((i) => i.category))
  const styles = new Set(currentInventory.flatMap((i) => i.style))

  // Verificar prendas esenciales básicas
  if (!categories.has("superior") || currentInventory.filter((i) => i.category === "superior").length < 3) {
    suggestions.push({
      category: "superior",
      description: "Blusas o camisas básicas",
      priority: "alta",
      reason: "Prendas superiores son la base de cualquier outfit",
    })
  }

  if (!categories.has("inferior") || currentInventory.filter((i) => i.category === "inferior").length < 3) {
    suggestions.push({
      category: "inferior",
      description: "Pantalones o faldas versátiles",
      priority: "alta",
      reason: "Necesitas más opciones de prendas inferiores para variedad",
    })
  }

  if (!categories.has("calzado") || currentInventory.filter((i) => i.category === "calzado").length < 2) {
    suggestions.push({
      category: "calzado",
      description: "Zapatos para diferentes ocasiones",
      priority: "alta",
      reason: "El calzado complementa y define el estilo del outfit",
    })
  }

  if (!categories.has("abrigo")) {
    suggestions.push({
      category: "abrigo",
      description: "Chaqueta o abrigo para clima frío",
      priority: "media",
      reason: "Esencial para temporadas frías y ocasiones formales",
    })
  }

  // Verificar cobertura de estilos preferidos
  for (const preferredStyle of userProfile.stylePreferences) {
    if (!styles.has(preferredStyle)) {
      suggestions.push({
        category: "estilo",
        description: `Prendas de estilo ${preferredStyle}`,
        priority: "media",
        reason: `Alineado con tus preferencias de estilo personal`,
      })
    }
  }

  // Verificar cobertura de ocasiones
  const occasions = new Set(currentInventory.flatMap((i) => i.occasions))
  const importantOccasions: Occasion[] = ["trabajo", "formal", "casual"]

  for (const occasion of importantOccasions) {
    if (!occasions.has(occasion) && userProfile.occasions.includes(occasion)) {
      suggestions.push({
        category: "ocasión",
        description: `Outfit para ${occasion}`,
        priority: occasion === "trabajo" ? "alta" : "media",
        reason: `Necesitas opciones para ${occasion}`,
      })
    }
  }

  return suggestions
}

import { NextResponse } from "next/server"
import {
  generateRecommendations,
  generateDailyRecommendation,
  suggestWardrobeEssentials,
  type UserProfile,
  type Occasion,
  type Season,
} from "@/lib/recommendation-engine"
import { MOCK_INVENTORY } from "@/lib/mock-inventory"

// En producción, esto vendría de la base de datos
// Por ahora usamos datos de ejemplo
const MOCK_USER_PROFILE: UserProfile = {
  colorimetry: "invierno",
  bodyType: "reloj-de-arena",
  stylePreferences: ["elegante", "minimalista", "clasico"],
  favoriteColors: ["#000000", "#FFFFFF", "#FF0000"],
  occasions: ["trabajo", "formal", "casual"],
  budget: {
    min: 1000,
    max: 5000,
  },
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type, occasion, season, weather } = body

    if (type === "daily") {
      // Generar recomendación diaria
      const currentSeason: Season = season || "primavera"
      const weatherData = weather || { temp: 22, condition: "soleado" }

      const recommendation = generateDailyRecommendation(MOCK_INVENTORY, MOCK_USER_PROFILE, weatherData, currentSeason)

      return NextResponse.json({ recommendation })
    }

    if (type === "essentials") {
      // Sugerir prendas esenciales
      const suggestions = suggestWardrobeEssentials(MOCK_INVENTORY, MOCK_USER_PROFILE)

      return NextResponse.json({ suggestions })
    }

    // Generar recomendaciones personalizadas
    const targetOccasion: Occasion = occasion || "casual"
    const currentSeason: Season = season || "primavera"

    const recommendations = generateRecommendations(
      MOCK_INVENTORY,
      MOCK_USER_PROFILE,
      targetOccasion,
      currentSeason,
      10,
    )

    return NextResponse.json({ recommendations })
  } catch (error) {
    console.error("[v0] Error generating recommendations:", error)
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}

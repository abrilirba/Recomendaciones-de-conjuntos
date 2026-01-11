"use server"

import { revalidatePath } from "next/cache"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function saveOnboardingData(
  userId: string,
  data: {
    gender?: string
    age?: string
    skinTone?: string
    hairColor?: string
    eyeColor?: string
    bodyType?: string
    stylePreferences?: string[]
    occasions?: string[]
  },
) {
  const supabase = await getSupabaseServerClient()

  // Update profile with physical characteristics
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      skin_tone: data.skinTone,
      hair_color: data.hairColor,
      eye_color: data.eyeColor,
      body_type: data.bodyType as any,
    })
    .eq("id", userId)

  if (profileError) {
    return { error: profileError.message }
  }

  // Create or update style preferences
  const { error: preferencesError } = await supabase.from("style_preferences").upsert({
    user_id: userId,
    preferred_styles: data.stylePreferences || [],
    occasions: data.occasions || [],
  })

  if (preferencesError) {
    return { error: preferencesError.message }
  }

  // Create colorimetry analysis based on characteristics
  const season = determineColorSeason(data.skinTone, data.hairColor, data.eyeColor)
  const undertone = determineUndertone(data.skinTone)

  const { error: colorimetryError } = await supabase.from("colorimetry_analysis").upsert({
    user_id: userId,
    season,
    undertone,
    color_palette: generateColorPalette(season),
    confidence_score: 0.85,
  })

  if (colorimetryError) {
    return { error: colorimetryError.message }
  }

  revalidatePath("/dashboard")
  return { success: true }
}

function determineColorSeason(
  skinTone?: string,
  hairColor?: string,
  eyeColor?: string,
): "primavera" | "verano" | "otono" | "invierno" {
  // Simple logic for determining season
  if (skinTone?.includes("claro")) {
    return hairColor?.includes("rubio") ? "primavera" : "verano"
  }
  if (skinTone?.includes("oscuro")) {
    return hairColor?.includes("oscuro") ? "invierno" : "otono"
  }
  return "otono" // Default
}

function determineUndertone(skinTone?: string): "calido" | "frio" | "neutro" {
  if (skinTone?.includes("dorado") || skinTone?.includes("amarillo")) return "calido"
  if (skinTone?.includes("rosado") || skinTone?.includes("azul")) return "frio"
  return "neutro"
}

function generateColorPalette(season: string) {
  const palettes = {
    primavera: {
      primary: ["#FFB6C1", "#FFE4B5", "#98FB98", "#87CEEB"],
      neutral: ["#F5F5DC", "#FAEBD7", "#FFF8DC"],
      accent: ["#FF6B6B", "#4ECDC4", "#FFD93D"],
    },
    verano: {
      primary: ["#E6E6FA", "#B0C4DE", "#DDA0DD", "#F0E68C"],
      neutral: ["#F5F5F5", "#E8E8E8", "#D3D3D3"],
      accent: ["#8A9A5B", "#BC8F8F", "#778899"],
    },
    otono: {
      primary: ["#D2691E", "#CD853F", "#8B4513", "#A0522D"],
      neutral: ["#F5DEB3", "#DEB887", "#D2B48C"],
      accent: ["#B8860B", "#DAA520", "#8B0000"],
    },
    invierno: {
      primary: ["#000000", "#FFFFFF", "#FF0000", "#0000FF"],
      neutral: ["#708090", "#2F4F4F", "#696969"],
      accent: ["#DC143C", "#4169E1", "#9400D3"],
    },
  }

  return palettes[season as keyof typeof palettes] || palettes.otono
}

export async function updateColorimetryAnalysis(
  userId: string,
  data: {
    season: "primavera" | "verano" | "otono" | "invierno"
    undertone: "calido" | "frio" | "neutro"
    colorPalette: any
  },
) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("colorimetry_analysis").upsert({
    user_id: userId,
    season: data.season,
    undertone: data.undertone,
    color_palette: data.colorPalette,
    confidence_score: 0.95,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/profile")
  return { success: true }
}

export async function updateStylePreferences(
  userId: string,
  data: {
    preferredStyles?: string[]
    favoriteColors?: string[]
    avoidedColors?: string[]
    preferredFits?: string[]
    occasions?: string[]
    budgetRange?: "economico" | "medio" | "premium" | "lujo"
  },
) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("style_preferences").upsert({
    user_id: userId,
    preferred_styles: data.preferredStyles,
    favorite_colors: data.favoriteColors,
    avoided_colors: data.avoidedColors,
    preferred_fits: data.preferredFits,
    occasions: data.occasions,
    budget_range: data.budgetRange,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/profile")
  return { success: true }
}
